# 📄 CV Interactivo - Evaluación Final Módulo 2

Este repositorio contiene el desarrollo del **Curriculum Vitae Web Interactivo**, desarrollado como evaluación final para el Módulo 2 del Bootcamp Full Stack Python (Desafío Latam).

El proyecto demuestra la integración profunda de HTML, CSS, Bootstrap y JavaScript para crear una aplicación web responsiva, semántica y funcional.

## 🛠 Stack Tecnológico

*   **HTML5 Semántico**: Estructura robusta utilizando etiquetas semánticas (`<header>`, `<main>`, `<aside>`, `<nav>`, `<section>`) para maximizar la accesibilidad y SEO.
*   **CSS3 & Bootstrap 5**: Utilización del sistema de grillas, componentes reactivos (Navbar, Cards, Alerts) y estilos personalizados (Variables CSS) para un diseño pulido.
*   **JavaScript (ES6+)**: Lógica del lado del cliente para manipulación avanzada del DOM, control de eventos y asincronía simulada.
*   **Git**: Control de versiones para la gestión del código fuente.

## ✨ Funcionalidades Principales

1.  **Modo Oscuro / Claro (Dark Mode)**:
    *   Implementado mediante manipulación del DOM (`classList.toggle`) y variables CSS.
    *   Ajuste dinámico de contraste en componentes (badges, inputs) para asegurar legibilidad en ambos temas.

2.  **Diseño Responsivo (Mobile-First)**:
    *   Adaptabilidad total a dispositivos móviles mediante el Grid System de Bootstrap.
    *   Media Queries personalizadas para ajustar el layout (sidebar) en pantallas menores a 992px.

3.  **Interactividad Avanzada**:
    *   **Validación de Formulario**: Interceptación del evento `submit`, validación visual con Bootstrap y simulación de envío asíncrono con `setTimeout`.
    *   **IntersectionObserver**: Uso de la API moderna del navegador para animar elementos (`fade-in`) al entrar en el viewport.

4.  **Optimización para Impresión (Print Styles)**:
    *   Hoja de estilos dedicada (`@media print`) que formatea el CV a tamaño carta/A4, ocultando elementos UI (botones, navbar) y ajustando colores para impresión.

## 📋 Cumplimiento de la Rúbrica de Evaluación

Este proyecto aborda específicamente los puntos críticos de la evaluación:

*   ✅ **Estructura HTML**: Uso correcto de etiquetas de estructura de cuerpo (`header`, `main`, `footer`, `nav`) para organizar el contenido.
*   ✅ **Responsividad**: Aplicación efectiva de principios de diseño responsivo y Media Queries (@media print, max-width).
*   ✅ **Bootstrap**: Dominio de clases utilitarias (`d-flex`, `text-primary`, `mb-5`), componentes y sistema de columnas.
*   ✅ **Selectores DOM**: Uso eficiente de selectores (`querySelector`, `getElementById`) para manipular textos, valores y clases.
*   ✅ **Eventos**: Implementación correcta de `onClick` (Toggle Tema) y `onSubmit` (Formulario) para mejorar la experiencia de usuario.
*   ✅ **Git**: Gestión efectiva del repositorio local y estructura de archivos.

## 🚀 Instrucciones de Despliegue

1.  Clonar el repositorio.
2.  Abrir el archivo `index.html` en su navegador web de preferencia.
3.  Utilizar el botón de la barra de navegación para alternar entre temas.
4.  Completar el formulario de contacto para probar la validación y simulación de envío.

---
**Autor:** Felipe Droguett
**Curso:** Full Stack Python - Desafío Latam
