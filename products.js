// Products JavaScript

// Sample product data
const products = [
    {
        id: 1,
        title: "Premium Wireless Headphones",
        category: "electronics",
        price: 299.99,
        originalPrice: 399.99,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        badge: "sale",
        description: "High-quality wireless headphones with noise cancellation"
    },
    {
        id: 2,
        title: "Organic Cotton T-Shirt",
        category: "clothing",
        price: 29.99,
        rating: 4.5,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        badge: "new",
        description: "Comfortable organic cotton t-shirt in various colors"
    },
    {
        id: 3,
        title: "Smart Home Security Camera",
        category: "electronics",
        price: 149.99,
        rating: 4.6,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
        description: "1080p HD security camera with night vision"
    },
    {
        id: 4,
        title: "Ergonomic Office Chair",
        category: "home",
        price: 399.99,
        originalPrice: 499.99,
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
        badge: "sale",
        description: "Comfortable ergonomic office chair with lumbar support"
    },
    {
        id: 5,
        title: "Yoga Mat Premium",
        category: "sports",
        price: 79.99,
        rating: 4.9,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
        badge: "new",
        description: "Non-slip premium yoga mat for all types of yoga"
    },
    {
        id: 6,
        title: "Stainless Steel Water Bottle",
        category: "sports",
        price: 24.99,
        rating: 4.4,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
        description: "Insulated stainless steel water bottle keeps drinks cold"
    },
    {
        id: 7,
        title: "Bluetooth Speaker",
        category: "electronics",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.3,
        reviews: 267,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
        badge: "sale",
        description: "Portable Bluetooth speaker with excellent sound quality"
    },
    {
        id: 8,
        title: "Designer Sunglasses",
        category: "clothing",
        price: 159.99,
        rating: 4.6,
        reviews: 94,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
        description: "Stylish designer sunglasses with UV protection"
    },
    {
        id: 9,
        title: "Indoor Plant Collection",
        category: "home",
        price: 49.99,
        rating: 4.8,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
        badge: "new",
        description: "Beautiful collection of low-maintenance indoor plants"
    },
    {
        id: 10,
        title: "Running Shoes",
        category: "sports",
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.5,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        badge: "sale",
        description: "Comfortable running shoes with advanced cushioning"
    },
    {
        id: 11,
        title: "Laptop Stand",
        category: "electronics",
        price: 59.99,
        rating: 4.7,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
        description: "Adjustable aluminum laptop stand for better ergonomics"
    },
    {
        id: 12,
        title: "Ceramic Coffee Mug Set",
        category: "home",
        price: 34.99,
        rating: 4.4,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=300&fit=crop",
        description: "Set of 4 beautiful ceramic coffee mugs"
    }
];

let currentProducts = [...products];
let currentPage = 1;
const productsPerPage = 9;

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    initializeFilters();
    initializeSearch();
    initializePagination();
    initializeUserMenu();
    updateCartCount();
});

function initializeProducts() {
    renderProducts();
    updateResultsCount();
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="M21 21l-4.35-4.35"></path>
                </svg>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                ${product.badge ? `<div class="product-badge ${product.badge}">${product.badge}</div>` : ''}
                <button class="product-wishlist" onclick="toggleWishlist(${product.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `
                        <span class="original-price">$${product.originalPrice}</span>
                        <span class="discount">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
                    ` : ''}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"></path>
                            <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z"></path>
                            <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6"></path>
                        </svg>
                        Add to Cart
                    </button>
                    <button class="quick-view" onclick="quickView(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '<svg class="star filled" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        } else if (i === fullStars && hasHalfStar) {
            starsHTML += '<svg class="star filled" viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="#e5e7eb"/></linearGradient></defs><path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        } else {
            starsHTML += '<svg class="star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        }
    }
    
    return starsHTML;
}

function initializeFilters() {
    // Category filters
    const categoryFilters = document.querySelectorAll('input[name="category"]');
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
    
    // Price range filter
    const priceRange = document.getElementById('priceRange');
    const maxPriceDisplay = document.getElementById('maxPrice');
    
    priceRange.addEventListener('input', function() {
        maxPriceDisplay.textContent = `$${this.value}`;
        applyFilters();
    });
    
    // Rating filters
    const ratingFilters = document.querySelectorAll('input[name="rating"]');
    ratingFilters.forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
    
    // Sort functionality
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        sortProducts(this.value);
    });
    
    // Clear filters
    const clearFiltersBtn = document.getElementById('clearFilters');
    clearFiltersBtn.addEventListener('click', clearFilters);
}

function applyFilters() {
    let filteredProducts = [...products];
    
    // Category filter
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(input => input.value);
    
    if (!selectedCategories.includes('all')) {
        filteredProducts = filteredProducts.filter(product => 
            selectedCategories.includes(product.category)
        );
    }
    
    // Price filter
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    filteredProducts = filteredProducts.filter(product => product.price <= maxPrice);
    
    // Rating filter
    const selectedRating = document.querySelector('input[name="rating"]:checked').value;
    if (selectedRating !== 'all') {
        const minRating = parseInt(selectedRating);
        filteredProducts = filteredProducts.filter(product => product.rating >= minRating);
    }
    
    currentProducts = filteredProducts;
    currentPage = 1;
    renderProducts();
    updateResultsCount();
    updatePagination();
}

function sortProducts(sortBy) {
    switch (sortBy) {
        case 'price-low':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            currentProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            currentProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            // Featured - restore original order
            currentProducts = [...products];
            applyFilters();
            return;
    }
    
    renderProducts();
}

function clearFilters() {
    // Reset category filters
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.querySelectorAll('input[name="category"]:not([value="all"])').forEach(input => {
        input.checked = false;
    });
    
    // Reset price filter
    const priceRange = document.getElementById('priceRange');
    priceRange.value = 1000;
    document.getElementById('maxPrice').textContent = '$1000';
    
    // Reset rating filter
    document.querySelector('input[name="rating"][value="all"]').checked = true;
    
    // Reset sort
    document.getElementById('sortSelect').value = 'featured';
    
    // Apply filters
    applyFilters();
}

function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (query === '') {
            currentProducts = [...products];
        } else {
            currentProducts = products.filter(product =>
                product.title.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
        }
        
        currentPage = 1;
        renderProducts();
        updateResultsCount();
        updatePagination();
    }
    
    searchInput.addEventListener('input', performSearch);
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function initializePagination() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            updatePagination();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(currentProducts.length / productsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            updatePagination();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    updatePagination();
}

function updatePagination() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const pageNumbers = document.getElementById('pageNumbers');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Update page numbers
    let pagesHTML = '';
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, startPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        pagesHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    
    pageNumbers.innerHTML = pagesHTML;
}

function goToPage(page) {
    currentPage = page;
    renderProducts();
    updatePagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    const count = currentProducts.length;
    resultsCount.textContent = `${count} product${count !== 1 ? 's' : ''} found`;
}

function initializeUserMenu() {
    const userAvatar = document.getElementById('userAvatar');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');
    
    userAvatar.addEventListener('click', function(e) {
        e.stopPropagation();
        userDropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', function() {
        userDropdown.classList.remove('show');
    });
    
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('userName');
        sessionStorage.removeItem('loginProvider');
        window.location.href = 'login.html';
    });
}

// Product actions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Add to cart logic will be handled by cart.js
        window.addToCart(product);
        
        // Visual feedback
        const button = event.target.closest('.add-to-cart');
        const originalText = button.innerHTML;
        button.innerHTML = '<svg class="spinner" width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" opacity="0.25"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 1000);
    }
}

function toggleWishlist(productId) {
    const button = event.target.closest('.product-wishlist');
    button.classList.toggle('active');
    
    // Store in localStorage
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
    } else {
        wishlist.push(productId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // For now, redirect to product detail page
        window.location.href = `product-detail.html?id=${productId}`;
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Check authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }
}

// Run auth check
checkAuth();

