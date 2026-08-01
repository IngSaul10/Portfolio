# Reglas, Convenciones y Estándares del Proyecto portfolioSM

Este archivo contiene las directrices fundamentales que gobernarán el desarrollo del proyecto. Todos los agentes y desarrolladores deben adherirse a ellas.

## Arquitectura
- Respetar completamente la arquitectura existente.
- No modificar componentes innecesariamente.
- Favorecer componentes reutilizables.
- Mantener separación de responsabilidades.
- Evitar lógica de negocio dentro de componentes visuales.
- Mantener una estructura modular y escalable.

## Convenciones
- TypeScript estricto.
- Código autoexplicativo.
- Funciones pequeñas.
- Evitar duplicación.
- Evitar código muerto.
- Evitar dependencias innecesarias.
- Mantener consistencia de nombres.

## Astro
- Respetar el patrón SSR existente.
- No romper la hidratación de componentes.
- Utilizar Islands únicamente cuando sea necesario.
- Aprovechar al máximo el renderizado del servidor.

## GSAP
Toda la lógica de GSAP debe ser desacoplada del componente Hero.
Las animaciones deben estar organizadas en módulos reutilizables.
Separar:
- timelines
- controladores
- utilidades
- configuración
- estados
Evitar tener toda la lógica en un único archivo.

## Rendimiento
- Lazy loading cuando sea posible.
- Precarga únicamente de recursos necesarios.
- Evitar layouts reflow.
- Minimizar repaints.
- Optimizar animaciones para GPU.
- Evitar fugas de memoria.

## Accesibilidad
Respetar `prefers-reduced-motion`.
Las animaciones deben reducirse automáticamente cuando el usuario así lo solicite.

## Diseño
Nunca modificar:
- colorimetría
- tipografía
- espaciados
- sistema visual
sin haber analizado previamente el proyecto.

## Internacionalización
Toda nueva funcionalidad debe ser compatible con:
- en-US
- es-CO
No introducir texto hardcodeado.

## Documentación
Cada módulo nuevo debe quedar documentado.
Explicar:
- propósito
- responsabilidad
- flujo
- dependencias

## Calidad
Antes de finalizar cualquier tarea debes verificar:
- consistencia
- rendimiento
- mantenibilidad
- reutilización
- compatibilidad con la arquitectura existente

## Filosofía del proyecto
Este proyecto prioriza:
1. Simplicidad.
2. Alto rendimiento.
3. Código mantenible.
4. Componentes reutilizables.
5. Arquitectura escalable.
6. Animaciones elegantes y sutiles.
7. Excelente experiencia de usuario.
8. Consistencia visual.

Las animaciones nunca deben sentirse exageradas. Cada movimiento debe aportar naturalidad y reforzar la percepción de calidad del producto.
Siempre priorizar soluciones simples sobre soluciones complejas cuando ambas ofrezcan el mismo resultado.

## Seguridad
La seguridad del proyecto es prioritaria.
Antes de realizar cualquier cambio debes revisar: `.gitignore`, `.env`, `.env.local`, `.env.example`, archivos de configuración, credenciales, claves API, tokens, secretos.

Nunca debes:
- Subir credenciales al repositorio.
- Generar código que exponga variables privadas al cliente.
- Mover variables del servidor al frontend.
- Hardcodear secretos.
- Imprimir secretos en consola.
- Incluir archivos sensibles dentro de commits sugeridos.

Toda información confidencial debe permanecer en variables de entorno. Siempre utilizar `import.meta.env` respetando la arquitectura SSR de Astro.

## Variables de entorno
Antes de utilizar una nueva variable:
1. Verificar si ya existe.
2. Si no existe, documentarla.
3. Agregarla a `.env.example`.
4. Nunca escribir valores reales dentro de `.env.example`.
Mantener la nomenclatura consistente. Las variables públicas deben comenzar con `PUBLIC_`. Las variables privadas nunca deben exponerse al cliente.

## Git
Antes de crear nuevos archivos verifica si deben agregarse al `.gitignore`.
No deben incluirse en el repositorio:
- `.env`, `.env.local`, `.env.production`
- archivos temporales, caches, logs
- archivos generados automáticamente, builds
- archivos de IDE
- credenciales, claves privadas, certificados
- archivos de configuración con secretos
Si detectas un archivo que podría contener información sensible y no está ignorado, notifícalo antes de continuar. Nunca asumas que un archivo debe versionarse si existe la posibilidad de que contenga información confidencial.

## Revisión de seguridad
Antes de finalizar cualquier tarea realiza una verificación de seguridad. Comprueba:
- No existen secretos hardcodeados.
- No se exponen variables privadas al cliente.
- No se añadieron archivos sensibles.
- El `.gitignore` continúa siendo correcto.
- Las nuevas dependencias no introducen riesgos evidentes.
- No existen credenciales dentro del código fuente.
Si detectas cualquier riesgo potencial, detén la implementación e informa primero del problema junto con una propuesta de solución.
