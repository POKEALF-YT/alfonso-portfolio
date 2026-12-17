# Estado de sprints

| Check | Estado |
| --- | --- |
| S0-08 · Arquitectura | Completado. El alcance definitivo posterior reemplazó la propuesta inicial. |
| S0-10 y S0-10.1 · Línea base | Completados técnicamente en Windows. Smart App Control había bloqueado el compilador nativo. El usuario lo desactivó temporalmente y canceló WSL. |
| S1 · Migración visual y navegación | Implementado. Portada Long Exposure, siete empresas, cuatro áreas, rutas compartidas y casos existentes conservados. Revisión visual del usuario pendiente. |
| S2 · Contenidos y recursos | Pendiente de autorización. Logotipos oficiales, capturas y contexto de BI, Business Case y video de Orchestrate, y evidencia complementaria de los casos. |
| S3 · Cierre | Pendiente. Validación final, revisión de Git y confirmación de la reactivación de Smart App Control por el usuario o administrador. Cualquier push o despliegue requiere autorización. |
| S4 · Preparación y publicación | Versión final y publicación de ambas capturas aprobadas. La rama de producción verificada es `main`. La publicación y su estado se comprueban en Vercel por el hash del commit. Se conserva el dominio existente. |

## Línea base de dependencias

Astro `7.3.2`, Astro Icon `1.2.0`, Iconify MDI `1.2.3`, Simple Icons `1.2.96` y Vite `8.4.4`. El último audit de S0-10 documentó cero críticas, cero altas y seis moderadas en `astro`, `astro-icon`, `@iconify/tools`, `svgo`, `css-select` y `css-what`. La migración no cambia dependencias.

S4 volvió a ejecutar `npm audit --json` con el mismo resultado. Se verificaron los nueve archivos locales de logotipos, las dos capturas y el MP4 de Orchestrate de 1 220 310 bytes. El usuario confirmó la anonimización y autorizó las cifras visibles de los dashboards. La verificación de producción requiere estado Ready y coincidencia del hash con `main`.
