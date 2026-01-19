// Configuración Swiper optimizada 
const testimonialSwiper = new Swiper('.swiper-container', {
  // Configuración base
  speed: 600,
  loop: true,
  grabCursor: true,
  centeredSlides: false,
  slidesPerGroup: 1,
  autoplay: {
    delay: 5000,
    disableOnInteraction: true,
    pauseOnMouseEnter: true,
  },
  
  // Prioridad touch/deslizamiento
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: true,
  shortSwipes: true,
  longSwipes: true,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: true,
  allowTouchMove: true,
  threshold: 10,
  
  // Breakpoints responsivos sin scroll horizontal
  breakpoints: {
    // Móviles muy pequeños
    320: {
      slidesPerView: 1,
      spaceBetween: 15,
      centeredSlides: false,
    },
    // Móviles medianos
    480: {
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: false,
    },
    // Tablets
    768: {
      slidesPerView: 1.5,
      spaceBetween: 25,
      centeredSlides: false,
    },
    // Desktop pequeño
    992: {
      slidesPerView: 2,
      spaceBetween: 30,
      centeredSlides: false,
    },
    // Desktop grande
    1200: {
      slidesPerView: 2.5,
      spaceBetween: 35,
      centeredSlides: false,
    }
  },
  
  // Efectos
  effect: 'slide',
  
  // Accesibilidad
  a11y: {
    enabled: true,
    prevSlideMessage: 'Previous testimonial',
    nextSlideMessage: 'Next testimonial',
    firstSlideMessage: 'This is the first testimonial',
    lastSlideMessage: 'This is the last testimonial',
  },
  
  // Eventos
  on: {
    // Asegurar que las slides no se salgan del contenedor
    beforeResize: function() {
      this.params.slidesPerView = Math.min(this.params.slidesPerView, 3);
    },
    
    // Optimizar para touch
    touchStart: function() {
      this.autoplay.stop();
    },
    
    touchEnd: function() {
      this.autoplay.start();
    }
  }
});

// Función para prevenir scroll horizontal
function preventHorizontalScroll() {
  // Asegurar que el contenedor no cause scroll horizontal
  const swiperContainer = document.querySelector('.swiper-container');
  if (swiperContainer) {
    swiperContainer.style.overflowX = 'hidden';
    swiperContainer.style.overflowY = 'visible';
  }
  
  // Verificar y corregir cualquier overflow horizontal
  document.body.style.overflowX = 'hidden';
  document.documentElement.style.overflowX = 'hidden';
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  preventHorizontalScroll();
  
  // Re-evaluar en redimensionamiento
  window.addEventListener('resize', () => {
    setTimeout(preventHorizontalScroll, 100);
  });
  
  // También verificar después de que Swiper cargue
  setTimeout(preventHorizontalScroll, 500);
});

//Deshabilitar scroll horizontal con rueda del mouse
document.addEventListener('wheel', function(e) {
  const swiperContainer = document.querySelector('.swiper-container');
  if (swiperContainer && e.deltaX !== 0) {
    e.preventDefault();
  }
}, { passive: false });