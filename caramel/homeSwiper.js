// Configuración de Swiper sin flechas de navegación
document.addEventListener('DOMContentLoaded', function() {
    const homeSwiper = new Swiper('.home__content', {
        // Configuración básica
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: 800,
        grabCursor: true,
        
        // Autoplay para compensar falta de flechas
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },
        
        // Paginación (puntos de navegación)
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },

        navigation: false,

        // Efecto de transición
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        
        // Breakpoints responsivos
        breakpoints: {
            768: {
                autoplay: {
                    delay: 3500,
                }
            }
        },
        
        // Eventos para mejor UX
        on: {
            init: function() {
                console.log('Home Swiper inicializado sin flechas');
            }
        }
    });
    
    // Añadir navegación por teclado 
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            homeSwiper.slidePrev();
        } else if (e.key === 'ArrowRight') {
            homeSwiper.slideNext();
        }
    });
});