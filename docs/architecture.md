# Arquitectura del Proyecto portfolioSM

Este documento registra las decisiones arquitectónicas importantes, convenciones y la estructura del proyecto `portfolioSM`, de forma que sirva como referencia para mantener y escalar la aplicación.

## 1. Stack Tecnológico Principal

- **Framework:** [Astro](https://astro.build/) (v6.x). Elegido por su enfoque en el rendimiento mediante "Island Architecture" y capacidad para renderizar sitios rápidos minimizando el JavaScript del lado del cliente.
- **Renderizado:** Server-Side Rendering (SSR) activo mediante el adaptador `@astrojs/node` en modo `standalone` (`output: 'server'`). Esto permite procesar variables de entorno de forma segura (como las credenciales de email) sin exponerlas al cliente y generar vistas bajo demanda.
- **Lenguaje:** TypeScript estricto. Aporta tipado fuerte para mejorar la escalabilidad y auto-completado, reduciendo errores en el desarrollo.
- **Estilos:** Se gestiona mediante las capacidades nativas de estilos en Astro (CSS/SCSS dentro del `<style>` de los componentes) apoyado por utilidades globales.
- **Animaciones:** [GSAP](https://gsap.com/). Seleccionado por su alto rendimiento, fluidez y flexibilidad en animaciones complejas (las animaciones deben estar desacopladas y modularizadas).
- **Iconografía:** `astro-icon` junto a colecciones JSON puras de Iconify para incluir íconos de alto rendimiento y fácil gestión.

## 2. Estructura de Directorios

La estructura base del proyecto Astro es:

- `src/`
  - `components/`: Contiene componentes de UI (ej. `Header.astro`, `Experience.astro`). Son en su mayoría "dumb components" enfocados en presentación.
  - `layouts/`: Componentes contenedores de orden superior que dictan la estructura global (ej. `Layout.astro` manejando `<head>` y etiquetas meta).
  - `pages/`: 
    - Entradas de interfaz de usuario (`index.astro`).
    - **API Routes (`api/`)**: Actúan como BFF (Backend For Frontend). Un ejemplo es `api/contact.ts`, que centraliza y oculta el envío de correos, interactuando con EmailJS.
  - `i18n/`: Archivos para internacionalización (i18n). Incluye `ui.ts` con diccionarios de traducciones y hooks personalizados.
- `public/`: Assets estáticos (fuentes, imágenes) que no requieren ser procesados por Astro.
- `.agents/`: Reglas del entorno de desarrollo y AI-coding.
- `docs/`: Documentación del proyecto (arquitectura, guías).

## 3. Decisiones Arquitectónicas Clave

### A. Componentización y Separación de Responsabilidades
Los componentes de Astro (`.astro`) deben ocuparse primordialmente de la vista. Toda lógica compleja o de negocio, especialmente animaciones y estados (como la lógica GSAP de un Hero o un avatar virtual), debe existir en módulos `.ts` separados y solo ser orquestada e inicializada desde la UI.

### B. Animaciones con GSAP
Para mantener la escalabilidad, la lógica de GSAP:
- No debe residir monolíticamente dentro del componente.
- Se divide en: `timelines`, `controladores`, `utilidades`, y `configuración/estados`.
- Debe respetar la preferencia del usuario por menor movimiento (`prefers-reduced-motion: reduce`).

### C. Backend For Frontend (BFF)
Dado que estamos usando Astro en modo SSR, las integraciones con terceros (ej. EmailJS) ocurren mediante llamadas desde los `pages/api/*`.
- **Beneficio:** Oculta tokens (`EMAILJS_PUBLIC_KEY`, etc.) del lado del cliente.
- **Seguridad:** Los secretos viven en un `.env` fuera del repositorio. Solo se acceden mediante `import.meta.env.*`. Las variables públicas se etiquetan con `PUBLIC_`.

### D. Internacionalización (i18n)
La aplicación fue diseñada para soportar Inglés (`en-US`, por defecto) y Español (`es-CO`).
- No hay textos estáticos en la UI.
- Se utiliza un diccionario en `ui.ts` exportado como const y servido al cliente mediante la función helper `useTranslations()`.

## 4. Flujo de Trabajo y Reglas Generales

- **Simplicidad:** Favorecemos la solución más simple posible que ofrezca el mismo resultado.
- **Rendimiento:** Precargar y renderizar todo lo posible desde el servidor. Si necesitamos client-side JavaScript, usar Islands (`client:load`, `client:visible`, etc.) de manera restrictiva.
- **Seguridad:** Verificación exhaustiva continua para no filtrar `secrets` a nivel cliente.
- **Testing y Calidad:** Mantenemos la pureza de la arquitectura asegurándonos de que nuevos módulos reusen lógica y no rompan la estructura visual y de datos existente.

---
_Esta arquitectura está viva y se espera que evolucione conforme el proyecto crezca en escala._
