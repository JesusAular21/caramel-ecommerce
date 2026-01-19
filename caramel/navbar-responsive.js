// Header functionality 
document.addEventListener('DOMContentLoaded', function() {
  const header = document.getElementById('main-header');
  const navbarContainer = document.querySelector('.navbar-container');
  const menuToggle = document.getElementById('menu-toggle');
  const closeMenu = document.getElementById('close-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Crear overlay para fondo
  const overlay = document.createElement('div');
  overlay.className = 'navbar-overlay';
  document.body.appendChild(overlay);
  
  // Toggle mobile menu
  function toggleMobileMenu() {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    navbarContainer.classList.toggle('active');
    overlay.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navbarContainer.classList.contains('active') ? 'hidden' : '';
  }
  
  // Close mobile menu
  function closeMobileMenu() {
    navbarContainer.classList.remove('active');
    overlay.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  
  // Event listeners
  menuToggle.addEventListener('click', toggleMobileMenu);
  closeMenu.addEventListener('click', closeMobileMenu);
  
  // Cerrar menú al hacer clic en overlay
  overlay.addEventListener('click', closeMobileMenu);
  
  // Close menu when clicking on a link (mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        closeMobileMenu();
      }
    });
  });
  
  // Close menu when pressing Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && navbarContainer.classList.contains('active')) {
      closeMobileMenu();
    }
  });
  
  // Header scroll effect
  function handleScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
      header.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.1)';
    } else {
      header.classList.remove('scrolled');
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initialize
  
  // Update cart count - actualiza ambos carritos
  function updateCartCount(count) {
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(span => {
      span.textContent = count;
      const parent = span.closest('a');
      if (parent) {
        parent.setAttribute('aria-label', `Shopping cart (${count} items)`);
      }
    });
  }
  
  // Handle window resize
  function handleResize() {
    if (window.innerWidth > 768 && navbarContainer.classList.contains('active')) {
      closeMobileMenu();
    }
  }
  
  window.addEventListener('resize', handleResize);
  
  // Initialize cart count
  updateCartCount(0);
  
});