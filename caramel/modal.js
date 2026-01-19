'use strict';

// Modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtns = document.querySelectorAll('[data-modal-close]');
const modalOverlay = modal?.querySelector('.modal-overlay');
const emailField = document.querySelector('.email-field');

// Modal close function
const closeModal = function() {
    if (!modal) return;
    
    modal.classList.remove('open');
    modal.classList.add('closed');
    
    // Remove focus trap
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleEscapeKey);
};

// Modal open function
const openModal = function() {
    if (!modal) return;
    
    modal.classList.add('open');
    modal.classList.remove('closed');
    
    // Add focus trap
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscapeKey);
    
    // Focus on email field
    setTimeout(() => {
        if (emailField) emailField.focus();
    }, 300);
};

// Handle escape key
const handleEscapeKey = function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
};

// Show modal after 2 seconds on page load
window.addEventListener('load', function() {
    // Only show if user hasn't subscribed recently
    const hasSubscribed = localStorage.getItem('caramelSubscribed');
    
    if (!hasSubscribed) {
        setTimeout(openModal, 2000);
    }
});

// Close modal events
if (modalCloseBtns.length > 0) {
    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
}

// Close on overlay click
if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
}

// Prevent form from actually submitting 
const newsletterForm = document.querySelector('.newsletter-modal form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const email = this.querySelector('.email-field').value;
        const privacyChecked = this.querySelector('input[type="checkbox"]').checked;
        
        if (!privacyChecked) {
            alert('Please accept the privacy policy to subscribe.');
            return;
        }
        
        // Simulate successful subscription
        const submitBtn = this.querySelector('.btn-newsletter');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Subscribed!';
            submitBtn.style.backgroundColor = '#4CAF50';
            
            // Save subscription state
            localStorage.setItem('caramelSubscribed', 'true');
            localStorage.setItem('caramelSubscribedEmail', email);
            
            // Close modal after 1.5 seconds
            setTimeout(closeModal, 1500);
            
            // Reset button after modal closes
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = '';
                this.reset();
            }, 2000);
        }, 1000);
    });
}

// Prevent modal from showing too frequently
const modalLastShown = localStorage.getItem('modalLastShown');
if (modalLastShown) {
    const lastShownDate = new Date(modalLastShown);
    const now = new Date();
    const daysSinceLastShown = (now - lastShownDate) / (1000 * 60 * 60 * 24);
    
    // Only show modal if it's been more than 7 days
    if (daysSinceLastShown < 7) {
        window.removeEventListener('load', openModal);
    } else {
        localStorage.setItem('modalLastShown', now.toISOString());
    }
}
