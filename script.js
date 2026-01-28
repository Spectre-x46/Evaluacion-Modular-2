// =================================================================
// ARCHIVO JAVASCRIPT: (INTERACTIVIDAD)
// =================================================================

// Esperamos a que todo el HTML se cargue antes de ejecutar el código
// Esto evita errores si intentamos buscar elementos que aún no existen.
document.addEventListener('DOMContentLoaded', () => {

    /* ===============================================================
       1. MODO OSCURO / LIGHT MODE
    =============================================================== */

    // Buscamos el botón por su ID 'theme-toggle'
    const themeToggle = document.getElementById('theme-toggle');
    // Guardamos una referencia al elemento <body> (toda la página)
    const body = document.body;
    // Buscamos el ícono <i> dentro del botón para cambiarlo (luna <-> sol)
    const icon = themeToggle.querySelector('i');

    // "Escuchamos" el evento click
    themeToggle.addEventListener('click', () => {
        // .toggle() agrega la clase si no está, y la quita si ya está.
        body.classList.toggle('dark-mode');

        // Verificamos si ahora ESTÁ en modo oscuro
        if (body.classList.contains('dark-mode')) {
            // Si es oscuro: Quitamos luna, ponemos sol
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            // Si es claro: Quitamos sol, ponemos luna
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    /* ===============================================================
       2. ANIMACIONES AL HACER SCROLL
       Hacemos que las secciones aparezcan suavemente al bajar
    =============================================================== */

    // Seleccionamos TODOS los elementos que tengan la clase .fade-in-section
    const fadeElements = document.querySelectorAll('.fade-in-section');

    // Configuración del "Observador"
    const observerOptions = {
        root: null,     // null significa que el viewport es la ventana del navegador
        rootMargin: '0px',
        threshold: 0.1  // Se activa cuando el 10% del elemento es visible
    };

    // Creamos el observador (el vigilante)
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento entra en pantalla (isIntersecting es verdadero)
            if (entry.isIntersecting) {
                // Le agregamos la clase .is-visible que tiene el CSS de opacidad 1
                entry.target.classList.add('is-visible');
                // (Opcional) Dejamos de observarlo para ahorrar recursos
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Le decimos al observador que vigile a cada uno de nuestros elementos
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    /* ===============================================================
       3. VALIDACIÓN DEL FORMULARIO DE CONTACTO
       Verificamos que el usuario no envíe campos vacíos
    =============================================================== */

    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess'); // La alerta verde

    // Solo ejecutamos esto si el formulario existe en la página
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {

            // PREVENIMOS EL ENVÍO REAL (porque no tenemos servidor backend aquí)
            event.preventDefault();
            event.stopPropagation(); // Detiene otros eventos

            // .checkValidity() es una función nativa del navegador que revisa los "required" del HTML
            if (contactForm.checkValidity()) {
                // === SI ES VÁLIDO ===

                // Agregamos clases de Bootstrap para mostrar bordes verdes
                contactForm.classList.add('was-validated');

                // SIMULAMOS EL ENVÍO (Efecto visual)
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML; // Guardamos el texto "Enviar Mensaje"

                // Deshabilitamos el botón para que no le den click mil veces
                submitBtn.disabled = true;
                // Cambiamos el texto por un spinner girando
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Enviando...';

                // Usamos setTimeout para esperar 1.5 segundos (simulando carga)
                setTimeout(() => {
                    // Restauramos el botón
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;

                    // Limpiamos el formulario
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');

                    // Mostramos el mensaje de éxito (quitamos la clase d-none que lo oculta)
                    formSuccess.classList.remove('d-none');

                    // Ocultamos el mensaje de éxito después de 4 segundos
                    setTimeout(() => {
                        formSuccess.classList.add('d-none');
                    }, 4000);

                }, 1500); // 1500 milisegundos = 1.5 segundos

            } else {
                // === SI NO ES VÁLIDO ===
                // Bootstrap mostrará los mensajes de error automáticamente gracias a esta clase
                contactForm.classList.add('was-validated');
            }
        });
    }

    /* ===============================================================
       4. EXTRA: EFECTO VISUAL AL HACER CLICK EN TARJETAS
    =============================================================== */
    const interactiveItems = document.querySelectorAll('.click-effect');

    interactiveItems.forEach(item => {
        item.addEventListener('click', () => {
            // Quitamos la clase 'clicked' de todos los demás elementos
            interactiveItems.forEach(i => i.classList.remove('clicked'));
            // Se la ponemos solo al que acabamos de clickear
            item.classList.add('clicked');
        });
    });

});
