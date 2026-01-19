// banner editorial 
document.addEventListener('DOMContentLoaded', function() {
  const banner = document.querySelector('.editorial-banner');
  const mainImage = document.querySelector('.main-image img');
  
  // Efecto de parallax suave 
  if (banner && mainImage) {
    banner.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = banner.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / 30;
      const y = (e.clientY - top - height / 2) / 30;
      
      mainImage.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
    });
    
    banner.addEventListener('mouseleave', () => {
      mainImage.style.transform = 'scale(1.05) translate(0, 0)';
    });
  }
  
  // Contador animado para estadísticas
  function animateCounter(element, target) {
    if (!element || typeof target !== 'number') return;
    
    const duration = 1500;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target + '+';
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current) + '+';
      }
    }, 16);
  }
  
  // Iniciar animación cuando el banner esté en vista
  if (banner) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statNumbers = document.querySelectorAll('.stat-number');
          
          statNumbers.forEach(stat => {
            const text = stat.textContent.trim();
            if (text.includes('500')) {
              animateCounter(stat, 500);
            } else if (text.includes('100')) {
     
              const duration = 1500;
              const increment = 100 / (duration / 16);
              let current = 0;
              
              const timer = setInterval(() => {
                current += increment;
                if (current >= 100) {
                  stat.textContent = '100%';
                  clearInterval(timer);
                } else {
                  stat.textContent = Math.floor(current) + '%';
                }
              }, 16);
            }
  
          });
          
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.3, 
      rootMargin: '0px 0px -100px 0px' 
    });
    
    observer.observe(banner);
  }
});