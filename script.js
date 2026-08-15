// ==========================================================================
// REPRODUCTOR DE MÚSICA (Botón Flotante)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');

    // Forzar un volumen agradable
    bgMusic.volume = 0.5;

    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                // Si la reproducción es exitosa, añadir clase para animación
                musicBtn.classList.add('playing');
            }).catch(error => {
                console.error("Error al reproducir el audio:", error);
            });
        } else {
            bgMusic.pause();
            // Quitar clase de animación
            musicBtn.classList.remove('playing');
        }
    });
});

// ==========================================================================
// CUENTA REGRESIVA
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Obtenemos los elementos del DOM
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    // Obtenemos el contenedor del reloj para leer la fecha objetivo
    const clockContainer = document.querySelector('.countdown-clock');
    
    // Fecha del evento: 28 de Agosto de 2026 a las 18:00:00 (Hora de la misa)
    const targetDateString = clockContainer.getAttribute('data-date');
    const targetDate = new Date(targetDateString).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference > 0) {
            // Cálculos de tiempo
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            // Formatear a dos dígitos (ej. 09 en lugar de 9)
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Si la fecha ya pasó, dejar en ceros
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            clearInterval(countdownInterval);
        }
    }

    // Actualizar cada segundo
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // Llamada inicial para evitar el retraso de 1 segundo al cargar
    updateCountdown();
});