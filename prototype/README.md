# Itinera — Prototipo interactivo (Vue 3 + Vite)

Prototipo estático del seguimiento preventivo de mantenimiento de motocicletas (**Itinera**), listo para desplegar en **Vercel**.

## Despliegue en Vercel

1. Importa este repositorio en Vercel y configura **Root Directory** en `prototype`.
2. Vercel tomará automáticamente la configuración de [vercel.json](vercel.json):
   - **Framework Preset:** `Vite`
   - **Install Command:** `bun install --frozen-lockfile`
   - **Build Command:** `bun run build`
   - **Output Directory:** `dist`
   - **Rewrites SPA:** todas las rutas (`/(.*)`) redirigen a `/index.html` para soportar navegación directa y recargas en Vue Router.

## Rutas útiles para pruebas en línea

- `/` o `/home`: tablero principal (`Mi FT150`) con silueta 2D interactiva (cadena o CVT), planeador de ahorro y semáforo de 5 piezas (`?theme=dark` abre modo oscuro directo).
- `/onboarding`: flujo inicial de 3 pasos para probar la configuración desde cero en celular.
- `/settings/pro`: comparativa Gratis (`$0`) vs. **Itinera Pro** (`$49/mes` o `$449/año`).
- `/settings/help`: soporte en 3 capas (FAQ, formulario por correo y canal privado Pro/comercios).
- `/comercio`: vista demostrativa de validación de código corto (`ITN-482`), prueba por volumen y cartel QR para talleres/refaccionarias en Xalapa.
- En pantallas de escritorio (`>= 480px`), aparece a la izquierda la barra **Simulador del prototipo** para alternar tema claro/oscuro, cambiar entre cadena y banda CVT, restablecer datos o empezar desde cero.
