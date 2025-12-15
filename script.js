// MOCK DATA
const products = [
    {
        id: 1,
        name: "Minimalist Watch",
        price: 120,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=500",
        description: "A sleek and modern minimalist watch for everyday wear."
    },
    {
        id: 2,
        name: "Leather Backpack",
        price: 89,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=500",
        description: "Durable genuine leather backpack with multiple compartments."
    },
    {
        id: 3,
        name: "Wireless Headphones",
        price: 199,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=500",
        description: "Premium noise-cancelling wireless headphones with 30h battery life."
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 115,
        category: "Footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500",
        description: "Lightweight running shoes designed for maximum comfort and speed."
    },
    {
        id: 5,
        name: "Smart Sunglasses",
        price: 150,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=500",
        description: "Stylish sunglasses with built-in speakers and UV protection."
    },
    {
        id: 6,
        name: "Ceramic Coffee Mug",
        price: 25,
        category: "Home",
        image: "https://images.unsplash.com/photo-1514228742587-6b1557360500?auto=format&fit=crop&q=80&w=500",
        description: "Handcrafted ceramic mug, perfect for your morning brew."
    },
    {
        id: 7,
        name: "Classic Denim Jacket",
        price: 75,
        category: "Apparel",
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=500",
        description: "Timeless denim jacket that goes with everything."
    },
    {
        id: 8,
        name: "Desk Lamp",
        price: 45,
        category: "Home",
        image: "https://images.unsplash.com/photo-1507473888900-52ea655610f8?auto=format&fit=crop&q=80&w=500",
        description: "Modern LED desk lamp with adjustable brightness."
    }
];

// STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM ELEMENTS (common)
const cartCountDOM = document.querySelector('.cart-count');

// FUNCTIONS

// Save cart to local storage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartIcon();
}

// Update Cart Icon Count
function updateCartIcon() {
    if (cartCountDOM) {
        const count = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCountDOM.textContent = count;
    }
}

// Add to Cart with Quantity
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    // Ensure quantity is an integer
    quantity = parseInt(quantity);
    if (isNaN(quantity) || quantity < 1) quantity = 1;

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    saveCart();
    alert(`${quantity} x ${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
}

// Update Quantity
function updateQuantity(productId, newQty) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(newQty);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            if (window.location.pathname.includes('cart.html')) {
                renderCart();
            }
        }
    }
}

// Initialize
function init() {
    updateCartIcon();
}

// Run init
document.addEventListener('DOMContentLoaded', init);
