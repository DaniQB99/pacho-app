# Landing scroll showcase

Landing page profesional de Pacho que cambia al deslizar (estilo scroll-world), con capturas reales tipo lukas.jotatech.org y sin cifras de prueba social hasta tener datos reales.

## Specs

- S1: «Quieor que hagas una landing page profesional» / «Para vender la web de la mejor manera posible.» / «queiro que sea una web que vaya cambiando mientras vas deleslizando hacia arriba y hacia abajo. como dice https://github.com/oso95/scroll-world»
- S2: «Probar el efecto de vídeo con scroll»
- S3: «Reales con Maestro en emulador (Recomendado)» / «preparar maquetas o capturas que se vean como las de la web que te di.»
- S4: «Quitarlas hasta tener datos reales (Recomendado)»
- S5: «Valga para qeu los usuarios vean como funciona, que peuden conseguir con ella»

## Tasks

- [x] T1 (S3) capturas reales es/en claro/oscuro, .webp enmarcadas en móvil (hechas con la web de la app a tamaño de móvil y datos inventados, sin Maestro) — ruta: public/screens/ — commit:
- [ ] T2 (S1,S4,S5) landing por secciones con plantilla común estilo lukas (etiqueta, titular de beneficio, texto, una imagen, lados alternos), quitar cifras del hero y mover TechPortal fuera de la portada — ruta: src/ (landing) — commit:
- [ ] T3 (S1,S2) motor de scroll ligero (JS puro, scrub de vídeo/frames, respeta prefers-reduced-motion, fallback a imagen) con huecos para vídeo — ruta: src/ (landing) — commit:
- [ ] T4 (S2) generación de vídeos con scroll-world/Higgsfield — BLOQUEADA por: Monid CLI y Higgsfield CLI no instalados, necesitan cuentas, claves y créditos (~5-27 $) del usuario — ruta: public/ (vídeos) — commit:
- [ ] T5 (S1-S5) verificación (audit, i18n, preview, revisión visual) — ruta: — — commit:

## Log

- L1 (petición original, verbatim): «https://lukas.jotatech.org/es manda a un revisor a investigar esta web, me gusta como esta montada.

Quieor que consigas que la web de pacho luzca mejor, sea mas profesional. Valga para qeu los usuarios vean como funciona, que peuden conseguir con ella, preparar maquetas o capturas que se vean como las de la web que te di. Para vender la web de la mejor manera posible.

Quieor que hagas una landing page profesional, usa skills como https://github.com/oso95/scroll-world o https://github.com/midudev/mcp-higgsfield-landing»
- L2 (respuestas del usuario, verbatim):
  1. Alcance: «queiro que sea una web que vaya cambiando mientras vas deleslizando hacia arriba y hacia abajo. como dice https://github.com/oso95/scroll-world»
  2. Herramientas: «Probar el efecto de vídeo con scroll»
  3. Capturas: «Reales con Maestro en emulador (Recomendado)»
  4. Cifras del hero: «Quitarlas hasta tener datos reales (Recomendado)»
- L3 (hecho observado): lukas usa capturas reales .webp 860×1869 en marco de móvil, una idea por sección, textos cortos; Monid/Higgsfield CLI no están instalados; ffmpeg, python, codex y maestro sí.
- L4 (petición del usuario, verbatim): «Del tema claro y oscuro del movil no cambia nada [Image #1] solo cambia la web de modo claro a oscuro y viceversa. Pero no cambia la interfaz del movil a claro»
- L5 (petición del usuario, verbatim): «revisa en el proyecto de pacho, el css que usa para el modo claro y para el oscuro, y no te inventes nada. Usalo para hacer esta web»
- L6 (petición del usuario, verbatim): «quiero que mejores el footer» (el usuario adjuntó una captura del footer actual a ~1300 px: marca «Pacho» + píldora «v1.0 Showcase», lema y aviso «Pacho no es un banco…» a la izquierda; a la derecha enlaces GitHub App / GitHub Web, Privacidad · Cookies · Términos, «Hecho con dedicación, buen código y alma extremeña ♥» y © 2026; mucho aire vacío, jerarquía floja, todo pequeño y gris).
- L7 (petición del usuario, verbatim): «no puedes poner el icono de pacho aqui?» (la captura marca el logo de la cabecera: cuadrado verde con una «P» junto a «Pacho / FINANZAS A PACHAS»).
