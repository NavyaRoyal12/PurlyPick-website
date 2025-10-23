// Checkout JavaScript

let currentStep = 1;
let orderData = {
    shipping: {},
    payment: {},
    items: [],
    totals: {}
};

// Initialize checkout
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    calculateTotals();
    initializeCheckout();
    updateCartCount();
    checkAuth();
});

function initializeCheckout() {
    // Step navigation
    document.getElementById('continueToPayment').addEventListener('click', function() {
        if (validateShipping()) {
            saveShippingData();
            goToStep(2);
        }
    });
    
    document.getElementById('continueToReview').addEventListener('click', function() {
        if (validatePayment()) {
            savePaymentData();
            goToStep(3);
        }
    });
    
    document.getElementById('backToShipping').addEventListener('click', function() {
        goToStep(1);
    });
    
    document.getElementById('backToPayment').addEventListener('click', function() {
        goToStep(2);
    });
    
    document.getElementById('placeOrder').addEventListener('click', function() {
        placeOrder();
    });
    
    // Payment method toggle
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            toggleCardDetails(this.value === 'card');
        });
    });
    
    // Shipping method change
    const shippingMethods = document.querySelectorAll('input[name="shipping"]');
    shippingMethods.forEach(method => {
        method.addEventListener('change', function() {
            calculateTotals();
        });
    });
    
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            this.value = formatCardNumber(this.value);
        });
    }
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.addEventListener('input', function() {
            this.value = formatExpiryDate(this.value);
        });
    }
    
    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
    
    // Promo code
    document.getElementById('applyPromo').addEventListener('click', function() {
        applyPromoCode();
    });
}

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    orderData.items = cart;
    
    if (cart.length === 0) {
        window.location.href = 'products.html';
        return;
    }
    
    const orderItemsContainer = document.getElementById('orderItems');
    orderItemsContainer.innerHTML = cart.map(item => `
        <div class="order-item">
            <div class="item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="item-info">
                <div class="item-title">${item.title}</div>
                <div class="item-details">Quantity: ${item.quantity}</div>
                <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        </div>
    `).join('');
}

function calculateTotals() {
    const cart = orderData.items;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Get shipping cost
    const selectedShipping = document.querySelector('input[name="shipping"]:checked');
    let shippingCost = 0;
    let shippingText = 'Free';
    
    if (selectedShipping) {
        switch (selectedShipping.value) {
            case 'express':
                shippingCost = 9.99;
                shippingText = '$9.99';
                break;
            case 'overnight':
                shippingCost = 19.99;
                shippingText = '$19.99';
                break;
            default:
                shippingCost = 0;
                shippingText = 'Free';
        }
    }
    
    // Calculate tax (8.5% for demo)
    const tax = (subtotal + shippingCost) * 0.085;
    const total = subtotal + shippingCost + tax;
    
    // Update display
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shippingCost').textContent = shippingText;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Store totals
    orderData.totals = {
        subtotal,
        shipping: shippingCost,
        tax,
        total
    };
}

function goToStep(step) {
    // Hide all sections
    document.querySelectorAll('.checkout-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show current section
    const sections = ['shippingSection', 'paymentSection', 'reviewSection'];
    document.getElementById(sections[step - 1]).classList.remove('hidden');
    
    // Update step indicators
    document.querySelectorAll('.step').forEach((stepEl, index) => {
        stepEl.classList.remove('active', 'completed');
        if (index + 1 === step) {
            stepEl.classList.add('active');
        } else if (index + 1 < step) {
            stepEl.classList.add('completed');
        }
    });
    
    currentStep = step;
    
    // If going to review, populate review data
    if (step === 3) {
        populateReview();
    }
}

function validateShipping() {
    const form = document.getElementById('shippingForm');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
    }
    
    return isValid;
}

function validatePayment() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !expiryDate || !cvv || !cardName) {
            showNotification('Please fill in all card details', 'error');
            return false;
        }
        
        if (cardNumber.replace(/\s/g, '').length < 16) {
            showNotification('Please enter a valid card number', 'error');
            return false;
        }
        
        if (cvv.length < 3) {
            showNotification('Please enter a valid CVV', 'error');
            return false;
        }
    }
    
    return true;
}

function saveShippingData() {
    const form = document.getElementById('shippingForm');
    const formData = new FormData(form);
    
    orderData.shipping = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        zipCode: formData.get('zipCode'),
        method: formData.get('shipping')
    };
}

function savePaymentData() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    orderData.payment = {
        method: paymentMethod
    };
    
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        orderData.payment.cardLast4 = cardNumber.slice(-4);
        orderData.payment.cardName = document.getElementById('cardName').value;
    }
}

function populateReview() {
    // Shipping info
    const shipping = orderData.shipping;
    document.getElementById('reviewShipping').innerHTML = `
        <strong>${shipping.firstName} ${shipping.lastName}</strong><br>
        ${shipping.address}<br>
        ${shipping.city}, ${shipping.state} ${shipping.zipCode}<br>
        ${shipping.phone}<br>
        <em>Shipping: ${getShippingMethodName(shipping.method)}</em>
    `;
    
    // Payment info
    const payment = orderData.payment;
    let paymentText = '';
    if (payment.method === 'card') {
        paymentText = `Credit Card ending in ${payment.cardLast4}<br>Name: ${payment.cardName}`;
    } else {
        paymentText = 'PayPal';
    }
    document.getElementById('reviewPayment').innerHTML = paymentText;
}

function getShippingMethodName(method) {
    switch (method) {
        case 'express': return 'Express Shipping (2-3 days)';
        case 'overnight': return 'Overnight Shipping (Next day)';
        default: return 'Standard Shipping (5-7 days)';
    }
}

function editSection(section) {
    if (section === 'shipping') {
        goToStep(1);
    } else if (section === 'payment') {
        goToStep(2);
    }
}

function placeOrder() {
    const button = document.getElementById('placeOrder');
    const originalText = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '<div class="spinner"></div> Processing...';
    button.disabled = true;
    
    // Simulate order processing
    setTimeout(() => {
        // Generate order number
        const orderNumber = 'PP' + Date.now().toString().slice(-8);
        
        // Clear cart
        localStorage.removeItem('cart');
        
        // Show success message
        showOrderSuccess(orderNumber);
        
        // Store order in localStorage for order history
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push({
            orderNumber,
            date: new Date().toISOString(),
            items: orderData.items,
            shipping: orderData.shipping,
            payment: orderData.payment,
            totals: orderData.totals,
            status: 'confirmed'
        });
        localStorage.setItem('orders', JSON.stringify(orders));
        
    }, 3000);
}

function showOrderSuccess(orderNumber) {
    const checkoutLayout = document.querySelector('.checkout-layout');
    checkoutLayout.innerHTML = `
        <div class="success-message">
            <div class="success-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                </svg>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase. Your order has been confirmed and will be processed shortly.</p>
            <div class="order-number">Order #${orderNumber}</div>
            <p>You will receive an email confirmation shortly with tracking information.</p>
            <div class="form-actions">
                <a href="products.html" class="btn btn-outline">Continue Shopping</a>
                <a href="orders.html" class="btn btn-primary">View Orders</a>
            </div>
        </div>
    `;
}

function toggleCardDetails(show) {
    const cardDetails = document.getElementById('cardDetails');
    if (show) {
        cardDetails.style.display = 'block';
    } else {
        cardDetails.style.display = 'none';
    }
}

function formatCardNumber(value) {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Add spaces every 4 digits
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    
    return formatted;
}

function formatExpiryDate(value) {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Add slash after 2 digits
    if (digits.length >= 2) {
        return digits.substring(0, 2) + '/' + digits.substring(2, 4);
    }
    
    return digits;
}

function applyPromoCode() {
    const promoCode = document.getElementById('promoCode').value.trim().toUpperCase();
    const button = document.getElementById('applyPromo');
    
    if (!promoCode) {
        showNotification('Please enter a promo code', 'error');
        return;
    }
    
    // Show loading
    button.textContent = 'Applying...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        button.textContent = 'Apply';
        button.disabled = false;
        
        // Demo promo codes
        const promoCodes = {
            'SAVE10': { discount: 0.1, type: 'percentage' },
            'FREESHIP': { discount: orderData.totals.shipping, type: 'fixed' },
            'WELCOME20': { discount: 0.2, type: 'percentage' }
        };
        
        if (promoCodes[promoCode]) {
            const promo = promoCodes[promoCode];
            let discount = 0;
            
            if (promo.type === 'percentage') {
                discount = orderData.totals.subtotal * promo.discount;
            } else {
                discount = promo.discount;
            }
            
            // Apply discount
            orderData.totals.discount = discount;
            orderData.totals.total -= discount;
            
            // Update display
            const summaryTotals = document.querySelector('.summary-totals');
            const discountRow = document.createElement('div');
            discountRow.className = 'total-row';
            discountRow.innerHTML = `
                <span>Discount (${promoCode})</span>
                <span style="color: var(--success-color)">-$${discount.toFixed(2)}</span>
            `;
            summaryTotals.insertBefore(discountRow, summaryTotals.querySelector('.total-row.total'));
            
            document.getElementById('total').textContent = `$${orderData.totals.total.toFixed(2)}`;
            document.getElementById('promoCode').value = '';
            
            showNotification('Promo code applied successfully!', 'success');
        } else {
            showNotification('Invalid promo code', 'error');
        }
    }, 1000);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const colors = {
        success: 'var(--success-color)',
        error: 'var(--error-color)',
        info: 'var(--primary-color)'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform var(--transition-normal);
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

