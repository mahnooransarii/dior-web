// Product Data
const products = [
    { id: 1, name: "Sauvage Elixir", price: 155, image: "https://cdn-img.pttavm.com/pimages/592/121/190/0f57fb8d-6665-4973-9512-287ec20879be.webp?v=202402141157", category: "featured" },
    { id: 2, name: "J'adore Parfum", price: 140, image: "https://avatars.mds.yandex.net/get-mpic/15417456/2a00000196a7f295209aeecce485daea749c/orig", category: "featured" },
    { id: 3, name: "Miss Dior", price: 125, image: "https://avatars.mds.yandex.net/get-mpic/5378193/2a00000194efa9f738d45595fc67d7b39e3e/orig", category: "featured" },
    { id: 4, name: "Dior red", price: 135, image: "https://diskontsp.ru/wa-data/public/shop/products/83/28/362883/images/720454/720454.970.jpg", category: "all" },
    { id: 5, name: "Dior Addict Lipstick", price: 48, image: "https://diskontsp.ru/wa-data/public/shop/products/06/03/220306/images/268991/268991.970.jpg", category: "all" },
    { id: 6, name: "Dior Forever Foundation", price: 55, image: "https://individualbeauty.store/image/cache/catalog/dior/008/2076-5-1000x1000.jpg", category: "all" }
];

// Cart Array
let cart = JSON.parse(localStorage.getItem('diorCart')) || [];

// ========== MOBILE MENU TOGGLE ==========
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Close menu when clicking on a link (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks')?.classList.remove('active');
    });
});

// Display Products on Home Page
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (container) {
        const featured = products.filter(p => p.category === 'featured');
        container.innerHTML = featured.map(product => `
            <div class="card">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <h3>${product.name}</h3>
                <p>Luxury fragrance by Dior</p>
                <p class="price">$${product.price}</p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `).join('');
    }
}

// Display All Products on Products Page
function displayAllProducts() {
    const container = document.getElementById('allProducts');
    if (container) {
        container.innerHTML = products.map(product => `
            <div class="card">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <h3>${product.name}</h3>
                <p>Luxury product by Dior</p>
                <p class="price">$${product.price}</p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `).join('');
    }
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    saveCart();
    showNotification(`${product.name} added to cart!`);
}

// Update Cart Count Display
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('diorCart', JSON.stringify(cart));
}

// Show Cart Modal
function showCartModal() {
    const modal = document.getElementById('cartModal');
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    if (!modal) return;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center">Your cart is empty 🛒</p>';
        cartTotalSpan.innerHTML = '';
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 10px;">
                <span style="flex:1"><strong>${item.name}</strong> x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})" style="background:#dc3545; color:white; border:none; padding:5px 12px; cursor:pointer; border-radius:5px;">Remove</button>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalSpan.innerHTML = `<strong style="font-size:1.2rem">Total: $${total.toFixed(2)}</strong>`;
    }
    
    modal.style.display = 'block';
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCart();
    showCartModal();
    showNotification('Item removed from cart');
}

// Checkout Function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    alert(`✨ Thank you for your purchase! ✨\nTotal: $${total}\nYour Dior order will be delivered soon.`);
    cart = [];
    updateCartCount();
    saveCart();
    document.getElementById('cartModal').style.display = 'none';
    showNotification('Order placed successfully! 🎉');
}

// Shop Now Button Function
function shopNow() {
    window.location.href = 'products.html';
}

// Notification Popup
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #c4a35a;
        color: white;
        padding: 12px 24px;
        border-radius: 5px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-size: 14px;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// Contact Form Submit
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                document.getElementById('formMessage').textContent = `Thank you ${name}! We'll contact you soon. 💫`;
                document.getElementById('formMessage').style.color = 'green';
                form.reset();
            } else {
                document.getElementById('formMessage').textContent = 'Please fill all fields';
                document.getElementById('formMessage').style.color = 'red';
            }
        });
    }
}

// Modal Close Functionality
function setupModal() {
    const modal = document.getElementById('cartModal');
    const closeBtn = document.querySelector('.close');
    const cartIcon = document.querySelector('.cart-icon');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', showCartModal);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Add animation style
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize All Functions
document.addEventListener('DOMContentLoaded', () => {
    displayFeaturedProducts();
    displayAllProducts();
    updateCartCount();
    setupModal();
    setupContactForm();
});