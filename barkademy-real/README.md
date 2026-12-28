# Barkademy: elenco foto-realista

Estado al 28 de diciembre de 2026. **En pausa por decisión de Andrés.** Esta carpeta guarda el trabajo de la nueva dirección de Barkademy: mascotas reales convertidas en personajes foto-realistas que hablan, en lugar del cómic 2D.

## Qué hay aquí

- `elenco/`: imagen fija aprobada de cada personaje. Todas las escenas de un personaje deben salir de su imagen fija para que no cambie entre tomas.
- `scripts/`: recetas con las que se generaron (Gemini `gemini-2.5-flash-image`, formato 9:16). Las rutas apuntan a una carpeta temporal de la sesión original; hay que ajustarlas.

## Elenco

| Personaje | Quién es | Estado |
|---|---|---|
| Malostragos | Criollo cobrizo, hocico canoso, orejas hacia afuera | Aprobado (versión B) |
| Soborno | Criollo tricolor, orejas caídas, patas blancas | Buen parecido |
| Molly | Border collie café y blanco | Buen parecido; falta confirmar color |
| Kala | Airedale terrier | Regular: falta pelo más crespo |
| Motita | Schnauzer miniatura sal y pimienta | Regular: las orejas van paradas |
| África | Schnauzer gigante negra, peluda, orejas caídas | Bueno: quitar visos cafés de la barba |
| Asia | Gata negra joven, mechón blanco en el pecho | Muy bueno |
| Husky, Golden, Doberman, Boxer | Perros del parque, de otras personas | Usar con nombres inventados; el boxer salió con pecho blanco que no tiene |
| Pepe | El niño | Aprobado (versión A). **No está en este repositorio** |

## Privacidad

Este repositorio es público. Por eso no se suben fotos reales (salen personas) ni ninguna imagen de Pepe. Para rehacer a Pepe hay que volver a enviar sus fotos y usar `scripts/pepe.mjs`, variante `a`.

## Voces (en inglés)

| Personaje | Voz | Dónde está |
|---|---|---|
| África | Hombre tierno y despistado | `voces/africa.mp3` (muestra; se imita con `fal-ai/chatterbox/text-to-speech`) |
| Asia | Hombre exasperado | `voces/asia.mp3` (igual) |
| Motita | Hombre sarcástico, indignado | `voces/motita.mp3` (igual); elegida por Claude, Andrés aprobó la escena |
| Malostragos | Grave, sabio, perro viejo de la calle | ElevenLabs, voz `uveYYwxEmcASWl2p0jsv` |

ElevenLabs no deja guardar voces nuevas (límite del plan), por eso las otras usan una muestra.

## Método que funcionó

1. Escribir historias propias, de puro diálogo. Las escenas de acción rápida salen deformes; si hay golpe, que ocurra fuera de cámara.
2. Grabar cada frase, verificar que se entienda y montar el audio con sus pausas (`escenas/vet/voces.py`, `mezcla.py`).
3. Una imagen con todos los personajes en el set, más una foto de cada uno.
4. `bytedance/seedance-2.6/flash/reference-to-video` con esas imágenes y el audio (`lanza.py`): genera las bocas ya sincronizadas y los cortes. Unos $0.20 por segundo, en mitades de 13 a 17 segundos.
5. Unir, acercar la cámara al que remata el chiste y poner subtítulos (`s.ass`).
6. Pasar todo por `scripts/auditor.mjs`.

## Escenas hechas

- **Your vet is a criminal** (Motita, África, Malostragos, 29 s): aprobada por Andrés. Mejoras posibles: dientes de África en la última frase, risas grabadas, más gestos.
- **You're all mine** (África y Asia, 11 s): prueba con el método anterior.

Los videos se entregaron en la conversación y no están en este repositorio.

## Pendiente

1. Recargar saldo de fal.ai antes de otra escena (quedaban unos $5, estimado). La llave está en la variable `BARKADEMY`.
2. Decidir si van risas grabadas y si se corrigen los dientes de África.
3. Elegir voces para Soborno, Kala y Molly.

## Lo aprendido

- El video de referencia (gatos que hablan en un sofá) está generado con IA casi con seguridad, no es metraje real con la boca animada. No hace falta grabar a las mascotas.
- Un Reel de 30 segundos cuesta unos $6 si sale al primer intento.
- Las fotos reales de referencia mejoran mucho el parecido; un recorte de cerca de la cara vale más que una foto de cuerpo entero.
