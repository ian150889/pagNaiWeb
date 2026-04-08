# ✨ PagNaiWeb - Portfolio Profesional

Este proyecto es una aplicación web de alto rendimiento y estética premium construida con la versión más reciente de **Angular (v21)** y **GSAP (GreenSock Animation Platform)**. Está diseñada como un portafolio interactivo para **NaiWeb**, enfocándose en una experiencia de usuario inmersiva mediante animaciones de scroll complejas y una arquitectura moderna.

---

## 🚀 Tecnologías Core

- **Framework:** [Angular v21.1.0](https://angular.dev/) (Uso de Standalone Components y Signals).
- **Servidor de Desarrollo/Build:** [Vite](https://vitejs.dev/) integrado mediante el nuevo `@angular/build:application`.
- **Animaciones:** [GSAP v3](https://gsap.com/) con plugins de **ScrollTrigger** para interactividad ligada al desplazamiento.
- **Persistencia de Datos:** Arquitectura orientada a datos mediante archivos **JSON estáticos** para fácil mantenimiento.
- **Renderizado:** **SSR (Server-Side Rendering)** y Prerendering habilitados para SEO óptimo y tiempos de carga instantáneos.
- **Pruebas:** [Vitest](https://vitest.dev/) como motor de testing moderno y rápido.
- **Hosting:** [Firebase Hosting](https://firebase.google.com/) con configuración de limpieza de caché y redirecciones automáticas.

---

## 🏗️ Arquitectura del Sistema

El proyecto sigue una estructura modular y limpia, separando las responsabilidades de lógica, presentación y datos:

```mermaid
graph TD
    User((Usuario))
    subgraph "Nube (Firebase)"
        Hosting[Firebase Hosting]
    end

    subgraph "Aplicación Angular (Frontend)"
        Root[App Root]
        subgraph "Capas de Lógica"
            Core[Core: Servicios y Modelos]
            Shared[Shared: UI & GSAP Engine]
        end
        subgraph "Vistas (Features)"
            Home[Home]
            Portafolio[Portafolio]
            Servicios[Servicios]
            Hobbies[Hobbies]
        end
    end

    subgraph "Recursos y Datos (Public)"
        JSON[(Datos JSON)]
        Assets[Imágenes/Videos]
    end

    User --> Hosting
    Hosting --> Root
    Root --> Home
    Root --> Portafolio
    Root --> Servicios
    Root --> Hobbies

    Portafolio --> Core
    Core --> JSON
    Portafolio --> Shared
    Shared --> GSAP[GSAP ScrollTrigger]
```

### Desglose de Directorios

- `src/app/core/`: Contiene la lógica de negocio "singleton", modelos de datos e interfaces, y servicios que gestionan la carga de información.
- `src/app/features/`: Módulos de página independientes. Cada feature contiene su propio HTML, CSS y lógica de componente (Home, Portafolio, Servicios, etc.).
- `src/app/shared/`: Componentes reutilizables (Header, Footer, Chatbot) y, crucialmente, el **motor de animaciones GSAP** en `gsap.animations.ts`.
- `public/assets/data/`: El "Cerebro" de contenido. Todos los textos, certificados y proyectos se gestionan desde archivos JSON, lo que permite actualizar el portafolio sin tocar el código fuente.

---

## 🎨 Características Destacadas

### 1. Sistema de Animaciones Centralizado

En lugar de dispersar la lógica de GSAP, el proyecto utiliza un helper centralizado en `src/app/shared/animations/gsap.animations.ts`. Esto permite:

- **Timeline Curva Vertical:** Para certificaciones y experiencia personal.
- **Horizontal Pinned Scroll:** Una línea de tiempo que "ancla" la pantalla y se desplaza horizontalmente al hacer scroll vertical.
- **Color Morphing:** Cambio dinámico de fondo basado en la sección activa (Sección Hobbies).

### 2. Optimización SSR & Hydration

La aplicación está configurada para renderizar el HTML inicial en el servidor, permitiendo que los motores de búsqueda indexen todo el contenido dinámico del portafolio.

### 3. Responsive Dinámico

Se implementaron refrescos automáticos de `ScrollTrigger` en eventos de redimensionado y navegación para asegurar que las animaciones se ajusten perfectamente a cualquier tamaño de pantalla.

---

## 🛠️ Comandos de Desarrollo

### Instalar dependencias

```bash
npm install
```

### Servidor de desarrollo

```bash
ng serve
```

Accede a `http://localhost:4200/`. El servidor utiliza **Vite** para una recarga instantánea.

### Construcción para producción

```bash
ng build
```

Genera los archivos optimizados en `dist/pagNaiWeb/browser` y la lógica de servidor en `dist/pagNaiWeb/server`.

### Despliegue en Firebase

```bash
firebase deploy
```

---

## 🗒️ Notas de Mantenimiento

Para añadir nuevo contenido al portafolio:

1. Ve a `public/assets/data/`.
2. Edita `portafolio.json` o `proyectos.json`.
3. Los cambios se verán reflejados automáticamente en la interfaz.

---

Creado con ❤️ por **NaiWeb** utilizando Angular 21.
