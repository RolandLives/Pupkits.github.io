// Sample product data
const products = [
    {
        id: 1,
        name: 'Premium Dog Food',
        category: 'food',
        price: 24.99,
        rating: 5,
        description: 'High-quality, nutritious dog food made with natural ingredients',
        icon: '🦴'
    },
    {
        id: 2,
        name: 'Interactive Dog Toy',
        category: 'toys',
        price: 14.99,
        rating: 4,
        description: 'Durable interactive toy that keeps your dog engaged for hours',
        icon: '🎾'
    },
    {
        id: 3,
        name: 'Probiotic Supplement',
        category: 'health',
        price: 19.99,
        rating: 5,
        description: 'Supports digestive health and immunity for your pet',
        icon: '💊'
    },
    {
        id: 4,
        name: 'Comfortable Pet Bed',
        category: 'accessories',
        price: 49.99,
        rating: 4,
        description: 'Soft, orthopedic pet bed for ultimate comfort',
        icon: '🛏️'
    },
    {
        id: 5,
        name: 'Adjustable Collar & Leash',
        category: 'accessories',
        price: 16.99,
        rating: 4,
        description: 'Comfortable and durable collar with matching leash',
        icon: '🔗'
    },
    {
        id: 6,
        name: 'Dental Treats',
        category: 'food',
        price: 12.99,
        rating: 5,
        description: 'Tasty treats that help maintain dental health',
        icon: '🦷'
    },
    {
        id: 7,
        name: 'Pet Grooming Kit',
        category: 'accessories',
        price: 34.99,
        rating: 4,
        description: 'Complete grooming tools for at-home pet care',
        icon: '✂️'
    },
    {
        id: 8,
        name: 'Cat Toy Bundle',
        category: 'toys',
        price: 18.99,
        rating: 5,
        description: 'Set of 5 interactive toys for cats',
        icon: '🧶'
    },
    {
        id: 9,
        name: 'Fish Oil Supplement',
        category: 'health',
        price: 21.99,
        rating: 5,
        description: 'Omega-3 rich supplement for healthy coat and skin',
        icon: '🐠'
    },
    {
        id: 10,
        name: 'Heated Pet Mat',
        category: 'accessories',
        price: 39.99,
        rating: 4,
        description: 'Warming pet mat for cold seasons',
        icon: '🌡️'
    },
    {
        id: 11,
        name: 'Premium Cat Food',
        category: 'food',
        price: 26.99,
        rating: 5,
        description: 'Balanced nutrition formula designed for cats',
        icon: '🥫'
    },
    {
        id: 12,
        name: 'Automatic Ball Launcher',
        category: 'toys',
        price: 44.99,
        rating: 4,
        description: 'Automatic toy that launches balls for endless playtime',
        icon: '🎱'
    }
];

let cart = [];
let currentFilter = 'all';
let currentSort = '';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadProducts(products);
    setupEventListeners();
    loadCartFromStorage();
    initParallax();
});

// Event Listeners
function setupEventListeners() {
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Search toggle
    const searchBtn = document.getElementById('searchBtn');
    const searchBar = document.getElementById('searchBar');
    searchBtn.addEventListener('click', () => {
        searchBar.classList.toggle('active');
    });

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        updateCartDisplay();
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        const cartModal = document.getElementById('cartModal');
        const productModal = document.getElementById('productModal');
        if (e.target === cartModal) cartModal.classList.remove('active');
        if (e.target === productModal) productModal.classList.remove('active');
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
            loadProducts(filtered);
        });
    }
}

// Load and display products
function loadProducts(productsToLoad) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToLoad.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="product-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productCard.addEventListener('click', (e) => {
            if (e.target.classList.contains('product-btn')) return;
            showProductDetail(product);
        });
        productsGrid.appendChild(productCard);
    });
}

// Generate star ratings
function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += `<span class="star"><i class="fas fa-star${i < rating ? '' : '-half'}"></i></span>`;
    }
    return stars;
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    applySorting(filtered);
}

// Sort products
function sortProducts(sortBy) {
    currentSort = sortBy;
    const toSort = currentFilter === 'all' 
        ? [...products] 
        : products.filter(p => p.category === currentFilter);
    applySorting(toSort);
}

// Apply sorting
function applySorting(productsToSort) {
    if (currentSort === 'price-low') {
        productsToSort.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        productsToSort.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        productsToSort.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === 'rating') {
        productsToSort.sort((a, b) => b.rating - a.rating);
    }
    loadProducts(productsToSort);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = total;
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <button onclick="updateCartItem(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateCartItem(${item.id}, 1)">+</button>
                <span class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </span>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Update cart item quantity
function updateCartItem(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartCount();
            updateCartDisplay();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
}

// Show product detail
function showProductDetail(product) {
    const productModal = document.getElementById('productModal');
    const productDetailContent = document.getElementById('productDetailContent');

    productDetailContent.innerHTML = `
        <button class="close-btn" onclick="closeProductModal()">&times;</button>
        <div class="product-detail-content">
            <div class="product-detail-image">${product.icon}</div>
            <div class="product-detail-info">
                <h3>${product.name}</h3>
                <div class="product-rating">${generateStars(product.rating)}</div>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p>${product.description}</p>
                <p>High-quality product designed for your pet's comfort and health. Made with premium materials and tested for safety.</p>
                <div class="product-quantity">
                    <label for="quantityInput">Quantity:</label>
                    <input type="number" id="quantityInput" class="quantity-input" value="1" min="1">
                </div>
                <button class="btn btn-primary" onclick="addProductToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    productModal.classList.add('active');
}

// Add product to cart from detail view
function addProductToCart(productId) {
    const quantity = parseInt(document.getElementById('quantityInput').value) || 1;
    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
    closeProductModal();
}

// Close product modal
function closeProductModal() {
    const productModal = document.getElementById('productModal');
    productModal.classList.remove('active');
}

// Close cart
function closeCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.remove('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Proceeding to checkout with total: $${total.toFixed(2)}\n\nThis is a demo. In a real application, you would be redirected to a payment gateway.`);
    cart = [];
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
    closeCart();
}

// Subscribe to newsletter
function subscribeNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    if (email) {
        showNotification(`Thank you for subscribing with ${email}!`);
        e.target.reset();
    }
}

// Submit contact form
function submitContact(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    showNotification('Thank you for your message! We\'ll get back to you soon.');
    e.target.reset();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #FFA500;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Cart localStorage functions
function saveCartToStorage() {
    localStorage.setItem('pupkitsCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('pupkitsCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

// Animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes bounceIcon {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }

    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-20px);
        }
    }

    @keyframes glow {
        0%, 100% {
            box-shadow: 0 0 5px rgba(255, 165, 0, 0.5);
        }
        50% {
            box-shadow: 0 0 20px rgba(255, 165, 0, 0.8);
        }
    }
`;
document.head.appendChild(style);

// Parallax effect with more impact
function initParallax() {
    // Mouse parallax with stronger movement
    window.addEventListener('mousemove', (e) => {
        const parallaxElements = document.querySelectorAll('.hero-image, .about-image');
        const x = (window.innerWidth / 2 - e.clientX) / 20;
        const y = (window.innerHeight / 2 - e.clientY) / 20;
        
        parallaxElements.forEach(element => {
            element.style.transform = `perspective(1000px) translateX(${x}px) translateY(${y}px) scale(1.05)`;
            element.style.transition = 'transform 0.1s ease-out';
        });
    });

    // Scroll parallax with depth effect - ONLY for hero and about sections
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        
        // Hero section parallax
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundAttachment = 'fixed';
            hero.style.backgroundPosition = `center ${scrollPosition * 0.6}px`;
            hero.style.backgroundSize = '105% auto';
        }
    });

    // Feature and Category cards - full 3D effect
    const featureCategoryCards = document.querySelectorAll('.feature-card, .category-card');
    featureCategoryCards.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Full 3D effect for feature and category cards
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03) translateZ(20px)`;
            element.style.transition = 'none';
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1) translateZ(0)';
            element.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });
    });

    // Product cards - reduced 3D effect (half intensity)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Reduced 3D effect for product cards (doubled divisor = half effect)
            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02) translateZ(10px)`;
            element.style.transition = 'none';
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1) translateZ(0)';
            element.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });
    });
}

// Initialize parallax on load
document.addEventListener('DOMContentLoaded', function() {
    initParallax();
});
