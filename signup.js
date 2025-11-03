// signup.js - Updated for backend integration
const API_BASE_URL = 'http://localhost:8081/api';

document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            password: passwordInput.value,
            userType: document.getElementById('userType').value,
            department: document.getElementById('department').value
        };

        // Validation
        const validation = validateSignupForm(formData);
        if (!validation.isValid) {
            showMessage(validation.message, 'error');
            return;
        }

        await registerUser(formData);
    });

    // Real-time password validation
    passwordInput.addEventListener('input', function() {
        validatePasswordStrength(this.value);
    });

    confirmPasswordInput.addEventListener('input', function() {
        validatePasswordMatch();
    });
});

async function registerUser(formData) {
    const signupBtn = document.querySelector('.btn-primary');
    const originalText = signupBtn.innerHTML;
    
    // Show loading state
    signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    signupBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.success) {
            // Store user data
            localStorage.setItem('currentUser', JSON.stringify(result.data));
            showMessage('Account created successfully! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(result.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('Network error. Please try again.', 'error');
    } finally {
        // Reset button state
        signupBtn.innerHTML = originalText;
        signupBtn.disabled = false;
    }
}

// Keep other utility functions the same...
function validateSignupForm(data) {
    // Validation logic remains the same...
}

function validatePasswordStrength(password) {
    // Password strength logic remains the same...
}

function validatePasswordMatch() {
    // Password match logic remains the same...
}

function showMessage(message, type) {
    // Message display logic remains the same...
}