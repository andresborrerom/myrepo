# Barkademy: elenco foto-realista

Estado al 27 de diciembre de 2026. Esta carpeta guarda el trabajo de la nueva dirección de Barkademy: mascotas reales convertidas en personajes foto-realistas que hablan, en lugar del cómic 2D.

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

## Pendiente

1. Animar tomas con fal.ai. La llave está en el entorno como variable `BARKADEMY` (no `FAL_KEY`) y solo carga en una sesión nueva.
2. Voces con ElevenLabs (`ELEVENLABS_LABS_KEY`) y sincronización de labios.
3. Primer Reel propuesto: África y Asia en el sofá, con Pepe entrando al final.

## Lo aprendido

- El video de referencia (gatos que hablan en un sofá) está generado con IA casi con seguridad, no es metraje real con la boca animada. No hace falta grabar a las mascotas.
- El costo por Reel aún no está medido: hay que generar cada toma, normalmente varias veces.
- Las fotos reales de referencia mejoran mucho el parecido; un recorte de cerca de la cara vale más que una foto de cuerpo entero.
