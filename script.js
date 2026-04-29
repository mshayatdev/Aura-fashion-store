// Product Data (12 Products)
const products = [
    { id: 1, title: "Premium Leather Jacket", price: 350.00, image: "assets/product_jacket.png", description: "Minimalist black leather jacket tailored for a perfect fit." },
    { id: 2, title: "Classic Oxford Shirt", price: 85.00, image: "assets/product_shirt.png", description: "Crisp white button-down shirt for any occasion." },
    { id: 3, title: "Tailored Navy Chinos", price: 120.00, image: "assets/product_pants.png", description: "Comfortable and stylish trousers." },
    { id: 4, title: "Italian Wool Overcoat", price: 495.00, image: "assets/product_coat.png", description: "Luxurious wool blend overcoat for the colder months." },
    { id: 5, title: "Suede Chelsea Boots", price: 210.00, image: "assets/product_boots.png", description: "Classic silhouette handcrafted with premium suede." },
    { id: 6, title: "Cashmere Turtleneck", price: 175.00, image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Ultra-soft cashmere knit for ultimate comfort." },
    { id: 7, title: "Essential White Tee", price: 45.00, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Premium heavyweight cotton t-shirt." },
    { id: 8, title: "Selvedge Denim Jeans", price: 140.00, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Raw selvedge denim that fades beautifully over time." },
    { id: 9, title: "Minimalist Watch", price: 195.00, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Sleek timepiece with a black leather strap." },
    { id: 10, title: "Leather Weekender Bag", price: 280.00, image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Spacious duffel bag crafted from full-grain leather." },
    { id: 11, title: "Polarized Sunglasses", price: 110.00, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Classic acetate frames with polarized lenses." },
    { id: 12, title: "Textured Silk Tie", price: 65.00, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Woven silk tie with a subtle geometric pattern." }
];

// State
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountElements = document.querySelectorAll('.cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');

// Checkout Elements
const checkoutModal = document.getElementById('checkout-modal');
const checkoutContainer = document.getElementById('checkout-container');
const checkoutSuccess = document.getElementById('checkout-success');
const checkoutItemsContainer = document.getElementById('checkout-items');
const checkoutTotalPrice = document.getElementById('checkout-total');
const checkoutForm = document.getElementById('checkout-form');

// Initialize App
function init() {
    renderProducts();
    updateCartUI();
    setupMobileMenu();
    setupCheckoutForm();
}

// Render Products with Tailwind Classes
function renderProducts() {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'bg-surface border border-neutral-800 rounded-xl overflow-hidden group hover:border-neutral-600 hover:shadow-[0_10px_40px_rgba(0,0,0,0.8)] transition-all duration-500 transform hover:-translate-y-2';
        productCard.innerHTML = `
            <div class="aspect-[3/4] overflow-hidden relative bg-[#f5f5f5]">
                <img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
            </div>
            <div class="p-6">
                <h3 class="text-lg font-semibold text-white mb-2 tracking-wide">${product.title}</h3>
                <p class="text-xl text-accent font-bold mb-6">$${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})" class="w-full py-4 px-4 border border-accent text-accent font-bold uppercase tracking-[0.15em] text-xs transition-all duration-300 hover:bg-accent hover:text-black hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] rounded">
                    Add to Cart
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Add to Cart
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    openCart();
}

// Remove from Cart
window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Quantity
window.updateQuantity = function(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    // Update count on all badge elements
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);

    // Render items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="h-full flex flex-col items-center justify-center text-neutral-500 space-y-4"><i class="fas fa-shopping-bag text-5xl opacity-20"></i><p class="text-lg">Your cart is empty.</p></div>';
        cartTotalPrice.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'flex items-center gap-4 mb-6 pb-6 border-b border-neutral-800';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="w-24 h-24 object-cover rounded bg-[#f5f5f5]">
            <div class="flex-1">
                <h4 class="text-sm font-semibold text-white mb-2 tracking-wide">${item.title}</h4>
                <p class="text-accent font-bold mb-3">$${item.price.toFixed(2)}</p>
                <div class="flex items-center gap-4">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center bg-black border border-neutral-700 text-white rounded hover:text-accent hover:border-accent transition-colors">-</button>
                    <span class="text-white text-sm font-bold w-4 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center bg-black border border-neutral-700 text-white rounded hover:text-accent hover:border-accent transition-colors">+</button>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-neutral-500 hover:text-red-500 transition-colors ml-auto p-2">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// Cart Sidebar Toggle
window.openCart = function() {
    cartSidebar.classList.remove('translate-x-full');
    cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
}

window.closeCart = function() {
    cartSidebar.classList.add('translate-x-full');
    cartOverlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        const isClosed = mobileMenu.classList.contains('opacity-0');
        if (isClosed) {
            mobileMenu.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4');
        } else {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
        });
    });
}

// --- Checkout Logic ---

window.openCheckout = function() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some items before checking out.");
        return;
    }
    
    // Populate Order Summary
    checkoutItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemEl = document.createElement('div');
        itemEl.className = 'flex items-center gap-4';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-cover rounded bg-[#f5f5f5]">
            <div class="flex-1">
                <h4 class="text-xs font-bold text-white mb-1 truncate w-40 sm:w-48">${item.title}</h4>
                <p class="text-neutral-500 text-xs">Qty: ${item.quantity}</p>
            </div>
            <div class="text-accent font-bold text-sm">$${(item.price * item.quantity).toFixed(2)}</div>
        `;
        checkoutItemsContainer.appendChild(itemEl);
    });
    
    checkoutTotalPrice.textContent = `$${total.toFixed(2)}`;
    
    // Close cart and open checkout modal
    closeCart();
    checkoutModal.classList.remove('opacity-0', 'pointer-events-none');
    setTimeout(() => {
        checkoutContainer.classList.remove('scale-95');
    }, 10);
    document.body.style.overflow = 'hidden';
}

window.closeCheckout = function() {
    checkoutContainer.classList.add('scale-95');
    setTimeout(() => {
        checkoutModal.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = '';
    }, 300);
}

function setupCheckoutForm() {
    if(!checkoutForm) return;
    
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide form, show success
        checkoutContainer.classList.add('hidden');
        checkoutSuccess.classList.remove('hidden');
        setTimeout(() => {
            checkoutSuccess.classList.remove('scale-95');
        }, 10);
        
        // Clear Cart
        cart = [];
        saveCart();
        updateCartUI();
        
        // Reset form
        checkoutForm.reset();
        if (window.togglePaymentDetails) window.togglePaymentDetails();
    });
}

window.finishCheckout = function() {
    checkoutSuccess.classList.add('scale-95');
    setTimeout(() => {
        checkoutModal.classList.add('opacity-0', 'pointer-events-none');
        
        // Reset modal state for next time
        setTimeout(() => {
            checkoutSuccess.classList.add('hidden');
            checkoutContainer.classList.remove('hidden');
        }, 300);
        
        document.body.style.overflow = '';
    }, 300);
    
    // Scroll to top or shop
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.togglePaymentDetails = function() {
    const paymentMethods = document.getElementsByName('payment');
    const cardDetails = document.getElementById('card-details');
    const labelCod = document.getElementById('label-cod');
    const labelCard = document.getElementById('label-card');
    
    let isCard = false;
    paymentMethods.forEach(radio => {
        if (radio.checked && radio.value === 'card') {
            isCard = true;
        }
    });
    
    if (isCard) {
        cardDetails.classList.remove('hidden');
        labelCard.classList.remove('border-neutral-800', 'bg-transparent');
        labelCard.classList.add('border-accent/50', 'bg-accent/5');
        labelCod.classList.remove('border-accent/50', 'bg-accent/5');
        labelCod.classList.add('border-neutral-800', 'bg-transparent');
        
        // Add required fields
        document.getElementById('card-number').required = true;
        document.getElementById('card-expiry').required = true;
        document.getElementById('card-cvv').required = true;
    } else {
        cardDetails.classList.add('hidden');
        labelCod.classList.remove('border-neutral-800', 'bg-transparent');
        labelCod.classList.add('border-accent/50', 'bg-accent/5');
        labelCard.classList.remove('border-accent/50', 'bg-accent/5');
        labelCard.classList.add('border-neutral-800', 'bg-transparent');
        
        // Remove required fields
        document.getElementById('card-number').required = false;
        document.getElementById('card-expiry').required = false;
        document.getElementById('card-cvv').required = false;
    }
}

// Start
init();
