// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication functionality
    initPasswordToggles();
    initFormValidation();
    initSocialLogin();
});

// Password visibility toggle functionality
function initPasswordToggles() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const isPassword = input.type === 'password';
            
            // Toggle input type
            input.type = isPassword ? 'text' : 'password';
            
            // Toggle icon
            const icon = this.querySelector('svg');
            if (isPassword) {
                // Show "eye-off" icon
                icon.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                `;
            } else {
                // Show "eye" icon
                icon.innerHTML = `
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                `;
            }
        });
    });
}

// Form validation
function initFormValidation() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }
}

// Login form submission
function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Clear previous errors
    clearErrors();
    
    // Validate fields
    let isValid = true;
    
    if (!email) {
        showError('emailError', 'Email is required');
        document.getElementById('email').classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        document.getElementById('email').classList.add('error');
        isValid = false;
    }
    
    if (!password) {
        showError('passwordError', 'Password is required');
        document.getElementById('password').classList.add('error');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading state
    const submitButton = document.querySelector('.auth-submit');
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
        
        // Simulate successful login
        console.log('Login successful:', { email, rememberMe });
        
        // Store login state
        if (rememberMe) {
            localStorage.setItem('userEmail', email);
        }
        sessionStorage.setItem('isLoggedIn', 'true');
        
        // Redirect to products page
        window.location.href = 'products.html';
        
    }, 2000);
}

// Register form submission
function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const phone = document.getElementById('phone').value.trim();
    const agreeTerms = document.getElementById('agreeTerms').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Clear previous errors
    clearErrors();
    
    // Validate fields
    let isValid = true;
    
    if (!firstName) {
        showError('firstNameError', 'First name is required');
        document.getElementById('firstName').classList.add('error');
        isValid = false;
    }
    
    if (!lastName) {
        showError('lastNameError', 'Last name is required');
        document.getElementById('lastName').classList.add('error');
        isValid = false;
    }
    
    if (!username) {
        showError('usernameError', 'Username is required');
        document.getElementById('username').classList.add('error');
        isValid = false;
    } else if (username.length < 3) {
        showError('usernameError', 'Username must be at least 3 characters');
        document.getElementById('username').classList.add('error');
        isValid = false;
    }
    
    if (!email) {
        showError('emailError', 'Email is required');
        document.getElementById('email').classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        document.getElementById('email').classList.add('error');
        isValid = false;
    }
    
    if (!password) {
        showError('passwordError', 'Password is required');
        document.getElementById('password').classList.add('error');
        isValid = false;
    } else if (password.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters');
        document.getElementById('password').classList.add('error');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showError('confirmPasswordError', 'Please confirm your password');
        document.getElementById('confirmPassword').classList.add('error');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        document.getElementById('confirmPassword').classList.add('error');
        isValid = false;
    }
    
    if (phone && !isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        document.getElementById('phone').classList.add('error');
        isValid = false;
    }
    
    if (!agreeTerms) {
        showError('termsError', 'You must agree to the Terms of Service');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading state
    const submitButton = document.querySelector('.auth-submit');
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
        
        // Simulate successful registration
        console.log('Registration successful:', {
            firstName,
            lastName,
            username,
            email,
            phone,
            newsletter
        });
        
        // Store user data
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userName', `${firstName} ${lastName}`);
        
        // Redirect to products page
        window.location.href = 'products.html';
        
    }, 2000);
}

// Social login handlers
function initSocialLogin() {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.textContent.includes('Google') ? 'Google' : 'Facebook';
            
            // Show loading state
            this.disabled = true;
            this.style.opacity = '0.7';
            
            // Simulate social login
            setTimeout(() => {
                this.disabled = false;
                this.style.opacity = '1';
                
                console.log(`${provider} login initiated`);
                
                // In a real app, this would redirect to the provider's OAuth flow
                // For demo purposes, we'll simulate a successful login
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('loginProvider', provider);
                
                window.location.href = 'products.html';
                
            }, 1500);
        });
    });
}

// Utility functions
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const errorInputs = document.querySelectorAll('.form-input.error');
    
    errorMessages.forEach(error => {
        error.classList.remove('show');
    });
    
    errorInputs.forEach(input => {
        input.classList.remove('error');
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Clear errors on input
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('form-input')) {
        const errorId = e.target.id + 'Error';
        const errorElement = document.getElementById(errorId);
        
        if (errorElement && errorElement.classList.contains('show')) {
            errorElement.classList.remove('show');
            e.target.classList.remove('error');
        }
    }
});

// Check if user is already logged in
function checkAuthStatus() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();
    
    if (isLoggedIn && (currentPage === 'login.html' || currentPage === 'register.html')) {
        // Redirect to products if already logged in
        window.location.href = 'products.html';
    }
}

// Run auth check on page load
checkAuthStatus();

