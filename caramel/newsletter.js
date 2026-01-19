// Validación del formulario de newsletter
document.addEventListener('DOMContentLoaded', function() {
  const newsletterForm = document.querySelector('.newsletter-form');
  const emailInput = document.getElementById('email-newsletter');
  const submitButton = document.querySelector('.submit-button');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validación simple del email
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!email) {
        showError(emailInput, 'Please enter your email address');
        return;
      }
      
      if (!emailPattern.test(email)) {
        showError(emailInput, 'Please enter a valid email address');
        return;
      }
      
      // Si la validación es exitosa
      simulateSubscription(email);
    });
    
    // Limpiar error al escribir
    emailInput.addEventListener('input', function() {
      clearError(this);
    });
    
    // Validación en tiempo real
    emailInput.addEventListener('blur', function() {
      const email = this.value.trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(this, 'Please enter a valid email');
      }
    });
  }
  
  // Funciones de ayuda
  function showError(input, message) {
    clearError(input);
    
    const errorElement = document.createElement('p');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: #ffeb3b;
      font-size: 0.85rem;
      margin-top: 8px;
      margin-left: 10px;
      text-align: left;
    `;
    
    input.parentNode.parentNode.appendChild(errorElement);
    input.style.borderColor = '#ffeb3b';
    input.style.boxShadow = '0 0 0 2px rgba(255, 235, 59, 0.2)';
  }
  
  function clearError(input) {
    const errorElement = input.parentNode.parentNode.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
    input.style.borderColor = '';
    input.style.boxShadow = '';
  }
  
  function simulateSubscription(email) {
    // Simular envío
    const originalText = submitButton.querySelector('.button-text').textContent;
    const originalHTML = submitButton.innerHTML;
    
    // Mostrar estado de carga
    submitButton.innerHTML = `
      <svg class="loading-spinner" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.2"/>
        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <span class="button-text">Processing...</span>
    `;
    
    submitButton.disabled = true;
    
    // Simular tiempo de procesamiento
    setTimeout(() => {
      // Mostrar éxito
      submitButton.innerHTML = `
        <svg class="success-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="button-text">Success! Check your email</span>
      `;
      
      submitButton.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
      
      // Mostrar mensaje de confirmación
      const successMessage = document.createElement('div');
      successMessage.className = 'success-message';
      successMessage.innerHTML = `
        <h3>🎉 Welcome to our community!</h3>
        <p>Your <strong>$25 coupon</strong> has been sent to <strong>${email}</strong></p>
        <p class="small">Check your inbox (and spam folder) for your coupon code.</p>
      `;
      successMessage.style.cssText = `
        background: rgba(255, 255, 255, 0.15);
        padding: 20px;
        border-radius: 10px;
        margin-top: 20px;
        text-align: center;
        color: white;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        animation: fadeInUp 0.5s ease-out;
      `;
      
      newsletterForm.parentNode.appendChild(successMessage);
      
      // Resetear formulario después de 5 segundos
      setTimeout(() => {
        newsletterForm.reset();
        submitButton.innerHTML = originalHTML;
        submitButton.disabled = false;
        submitButton.style.background = '';
        successMessage.remove();
      }, 5000);
      
    }, 1500);
  }
});