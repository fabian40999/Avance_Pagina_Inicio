document.addEventListener('DOMContentLoaded', () => {
    console.log("¡Anarquía Sonora ha cargado! Prepárate para el ruido.");

    // Función para un desplazamiento suave (mantiene la funcionalidad útil)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Pequeño efecto "punk" al cargar: un ligero temblor en el logo
    const logoPunk = document.querySelector('.logo-punk');
    if (logoPunk) {
        let shakeCount = 0;
        const maxShakes = 3;
        const originalTransform = logoPunk.style.transform;

        function shakeLogo() {
            if (shakeCount < maxShakes) {
                const randomX = (Math.random() - 0.5) * 8; // entre -4 y 4 px
                const randomY = (Math.random() - 0.5) * 8;
                logoPunk.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomX / 2}deg)`;
                shakeCount++;
                setTimeout(shakeLogo, 100);
            } else {
                logoPunk.style.transform = originalTransform; // Vuelve a la posición original
                shakeCount = 0; // Reinicia para futuras interacciones
            }
        }

        // Ejecutar el temblor al cargar
        setTimeout(shakeLogo, 500); // Un pequeño retraso al inicio

        // Y también al pasar el ratón por encima
        logoPunk.addEventListener('mouseenter', () => {
            shakeCount = 0; // Asegura que el shake comience desde el principio
            shakeLogo();
        });
    }

    // Efecto más dramático para el botón principal
    const primaryPunkBtn = document.querySelector('.btn-primary-punk');
    if (primaryPunkBtn) {
        primaryPunkBtn.addEventListener('click', () => {
            console.log("¡El catálogo va a explotar!");
            // Podemos añadir una clase que active una animación CSS más agresiva
            primaryPunkBtn.classList.add('btn-explode');
            setTimeout(() => {
                primaryPunkBtn.classList.remove('btn-explode');
            }, 500); // Duración de la animación
        });
    }

    // CSS para la animación 'btn-explode' (añadir a styles.css)
    /*
    @keyframes explode {
        0% { transform: scale(1) rotate(0deg); opacity: 1; }
        50% { transform: scale(1.1) rotate(5deg); opacity: 0.8; box-shadow: 0 0 30px var(--color-rojo-neon); }
        100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .btn-explode {
        animation: explode 0.5s ease-in-out;
    }
    */

});