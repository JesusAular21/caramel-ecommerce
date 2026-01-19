// ===== ENHANCED CART SYSTEM =====
let cartInstance = null;

class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    cartInstance = this;
    this.init();
  }
  
  init() {
    this.updateCartUI();
    this.updateWishlistUI();
    this.setupEventListeners();
  }
  
  addToCart(productId) {
    const product = this.getProductData(productId);
    if (!product) {
      this.showNotification('❌ Error adding product');
      return;
    }
    
    const existingItem = this.items.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        category: product.category
      });
    }
    
    this.saveCart();
    this.updateCartUI();
    this.showNotification(`✅ ${product.name} added to cart`);
    this.animateCartButton(productId);
  }
  
  getProductData(productId) {
    const card = document.querySelector(`[data-id="${productId}"]`);
    if (!card) return null;
    
    const priceText = card.querySelector('.product-price')?.textContent || '$0.00';
    const price = parseFloat(priceText.replace('$', '').replace(',', '').trim());
    
    return {
      id: productId,
      name: card.querySelector('.product-title')?.textContent || 'Product',
      price: isNaN(price) ? 0 : price,
      image: card.querySelector('.product-image')?.src || '',
      category: card.dataset.category || 'unknown'
    };
  }
  
  updateCartUI() {
    const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update all cart counters
    document.querySelectorAll('.cart-count').forEach(counter => {
      counter.textContent = totalItems;
      counter.setAttribute('aria-label', `${totalItems} products in cart`);
    });
    
    // Update total price
    const cartTotal = document.querySelector('.cart-total');
    if (cartTotal) {
      cartTotal.textContent = totalPrice.toFixed(2);
    }
    
    // Update cart summary status
    const cartSummary = document.querySelector('.cart-summary');
    if (cartSummary) {
      cartSummary.classList.toggle('has-items', totalItems > 0);
    }
    
    // Update "Add to cart" buttons
    this.updateAddToCartButtons();
  }
  
  updateAddToCartButtons() {
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
      const productId = btn.dataset.id;
      const item = this.items.find(item => item.id === productId);
      const btnText = btn.querySelector('.btn-text');
      
      if (item && btnText) {
        btnText.textContent = `Added (${item.quantity})`;
        btn.classList.add('added');
      } else if (btnText) {
        btnText.textContent = 'Add to cart';
        btn.classList.remove('added');
      }
    });
  }
  
  updateWishlistUI() {
    this.wishlist.forEach(productId => {
      const btn = document.querySelector(`.btn-wishlist[data-id="${productId}"]`);
      if (btn) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="bx bxs-heart"></i>';
        btn.setAttribute('aria-label', 'Remove from wishlist');
      }
    });
  }
  
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    const btn = document.querySelector(`.btn-wishlist[data-id="${productId}"]`);
    const product = this.getProductData(productId);
    
    if (index === -1) {
      this.wishlist.push(productId);
      this.showNotification(`❤️ ${product?.name || 'Product'} added to wishlist`);
      if (btn) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="bx bxs-heart"></i>';
        btn.setAttribute('aria-label', 'Remove from wishlist');
      }
    } else {
      this.wishlist.splice(index, 1);
      this.showNotification('💔 Product removed from wishlist');
      if (btn) {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="bx bx-heart"></i>';
        btn.setAttribute('aria-label', 'Add to wishlist');
      }
    }
    
    this.saveWishlist();
  }
  
  animateCartButton(productId) {
    const btn = document.querySelector(`.btn-add-cart[data-id="${productId}"]`);
    if (!btn) return;
    
    btn.classList.add('added');
    btn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      btn.style.transform = '';
    }, 300);
  }
  
  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }
  
  saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
  }
  
  showNotification(message) {
    const notification = document.getElementById('cartNotification');
    if (!notification) return;
    
    const messageEl = notification.querySelector('span');
    messageEl.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
      notification.classList.remove('show');
    }, 3000);
  }
  
  setupEventListeners() {
    // Add to cart buttons
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.dataset.id;
        this.addToCart(productId);
      });
    });
    
    // Wishlist buttons
    document.querySelectorAll('.btn-wishlist').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.dataset.id;
        this.toggleWishlist(productId);
      });
    });
    
    // View cart button
    const viewCartBtn = document.querySelector('.view-cart-btn');
    if (viewCartBtn) {
      viewCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.showCartDetails();
      });
    }
  }
  
  showCartDetails() {
    if (this.items.length === 0) {
      alert('🛒 Your cart is empty\n\nAdd some products to start shopping!');
      return;
    }
    
    const cartSummary = this.items.map(item => 
      `• ${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const userChoice = confirm(
      `🛒 YOUR CART:\n\n${cartSummary}\n\n────────────────\n💰 TOTAL: $${total.toFixed(2)}\n\nDo you want to proceed to checkout?`
    );
    
    if (userChoice) {
      alert('Thank you for your purchase! 🎉\n\nTotal: $' + total.toFixed(2));
      this.items = [];
      this.saveCart();
      this.updateCartUI();
    }
  }
}

// ===== PRODUCT FILTER SYSTEM =====
class ProductFilter {
  constructor() {
    this.products = document.querySelectorAll('.product-card');
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.activeFilter = 'all';
    this.init();
  }
  
  init() {
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        if (category) {
          this.setActiveFilter(category);
          this.filterProducts();
        }
      });
    });
  }
  
  setActiveFilter(category) {
    this.activeFilter = category;
    
    this.filterButtons.forEach(btn => {
      const isActive = btn.dataset.category === category;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }
  
  filterProducts() {
    this.products.forEach(product => {
      const category = product.dataset.category;
      const shouldShow = this.activeFilter === 'all' || category === this.activeFilter;
      
      product.style.display = shouldShow ? 'block' : 'none';
      
      if (shouldShow) {
        setTimeout(() => {
          product.style.opacity = '1';
          product.style.transform = 'translateY(0)';
        }, 10);
      } else {
        product.style.opacity = '0';
        product.style.transform = 'translateY(20px)';
      }
    });
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  new ShoppingCart();
  new ProductFilter();
});