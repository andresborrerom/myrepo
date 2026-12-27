// Auditor de tomas de Barkademy: ve y OYE el video y lo compara con el guion.
// Uso: node auditor.mjs <video.mp4> <guion.json> [salida.json]
// guion.json: { "personajes": {nombre: {aspecto, voz}}, "tiempos": [{de, a, que}], "frases": [{quien, texto, hacia_segundo}] }
import { readFile, writeFile } from 'node:fs/promises';

const [video, guionPath, salida] = process.argv.slice(2);
// Opcional: AUDITOR_REFERENCIA=<video.mp4> para comparar contra un video modelo de calidad.
const referencia = process.env.AUDITOR_REFERENCIA;
if (!video || !guionPath) { console.error('Uso: node auditor.mjs <video.mp4> <guion.json> [salida.json]'); process.exit(1); }
const MODEL = process.env.AUDITOR_MODEL || 'gemini-pro-latest';
const guion = JSON.parse(await readFile(guionPath, 'utf8'));

const instrucciones = `Eres el auditor de calidad de Barkademy, una serie de Reels con mascotas foto-realistas que hablan.
Mira y ESCUCHA el video completo. Compáralo con el guion. Sé estricto y concreto: reporta solo lo que realmente ves y oyes.
Si algo no se alcanza a oír o ver, dilo en vez de suponerlo.
Eres exigente: 7 significa 'pasable pero con fallas visibles', 9 significa 'listo para publicar'. Aprueba SOLO si todos los puntajes son 8 o más.
Revisa toma por toma: bocas que no se mueven o se mueven sin sonido, cambios de aspecto del personaje entre tomas (pelo, orejas, tamaño, color), saltos de continuidad entre cortes (posición, fondo, luz), movimientos borrosos o deformes, miradas que no coinciden, ritmo del chiste, silencios muertos, volumen desigual entre tomas.
${referencia ? 'El PRIMER video es el modelo de calidad a igualar (otra serie, otros personajes). El SEGUNDO video es el que auditas. Compara realismo, actuación de voz, sincronía de labios, ritmo y edición contra el modelo.' : ''}

GUION ESPERADO:
${JSON.stringify(guion, null, 1)}

Responde SOLO con JSON válido, en español, con esta forma:
{
 "transcripcion": [{"de": seg, "a": seg, "quien_parece_hablar": "", "texto_oido": "", "idioma": "", "descripcion_voz": "edad, género, tono, actitud"}],
 "otros_sonidos": "",
 "frases": [{"esperada": "", "se_dijo": true, "segundo_real": seg, "segundo_esperado": seg, "voz_coincide_con_personaje": true, "boca_sincronizada": "si|no|no se ve", "nota": ""}],
 "accion": [{"esperado": "", "ocurrio": true, "segundo_real": seg, "nota": ""}],
 "consistencia_visual": [{"personaje": "", "problema": "", "segundo": seg}],
 "imagen": {"iluminacion": "", "encuadre": "", "artefactos": ""},
 "puntajes_1_a_10": {"voces": 0, "tiempos": 0, "sincronizacion_labios": 0, "parecido_personajes": 0, "humor_y_claridad": 0},
 "comparacion_con_modelo": {"en_que_es_peor": [""], "en_que_iguala_o_supera": [""]},
 "fallas_por_toma": [{"toma": 1, "de": seg, "a": seg, "fallas": [""], "gravedad": "alta|media|baja"}],
 "veredicto": "aprobar|repetir",
 "problemas_principales": ["máximo 4, del más grave al menos grave"],
 "mejoras": [{"problema": "", "cambio_concreto_en_el_prompt_o_proceso": ""}]
}`;

const body = {
  contents: [{ parts: [
    ...(referencia ? [{ text: 'VIDEO MODELO (solo para comparar calidad, NO lo audites):' }, { inlineData: { mimeType: 'video/mp4', data: (await readFile(referencia)).toString('base64') } }] : []),
    { text: 'VIDEO A AUDITAR (todos los segundos que reportes cuentan desde el inicio de ESTE video, que empieza en 0):' },
    { inlineData: { mimeType: 'video/mp4', data: (await readFile(video)).toString('base64') } },
    { text: instrucciones },
  ] }],
  generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
};
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
  method: 'POST', headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
if (!r.ok) { console.error('Error', r.status, (await r.text()).slice(0, 300)); process.exit(1); }
const j = await r.json();
const texto = j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
let informe; try { informe = JSON.parse(texto); } catch { console.error('Respuesta no es JSON:\n', texto.slice(0, 500)); process.exit(1); }
if (salida) await writeFile(salida, JSON.stringify(informe, null, 1));
console.log(JSON.stringify(informe, null, 1));
