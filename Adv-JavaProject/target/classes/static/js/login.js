// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to login form
    const loginForm = document.querySelector('.login-form-container');
    if (loginForm) {
        loginForm.classList.add('fade-in');
    }
});

// Google Login Function
function loginWithGoogle() {
    showLoading('Đang đăng nhập với Google...');
    
    // Simulate API call
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng đăng nhập Google sẽ được triển khai trong phiên bản tiếp theo', 'info');
        // In real implementation, redirect to Google OAuth
        // window.location.href = '/auth/google';
    }, 2000);
}

// Microsoft Login Function
function loginWithMicrosoft() {
    showLoading('Đang đăng nhập với Microsoft...');
    
    // Simulate API call
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng đăng nhập Microsoft sẽ được triển khai trong phiên bản tiếp theo', 'info');
        // In real implementation, redirect to Microsoft OAuth
        // window.location.href = '/auth/microsoft';
    }, 2000);
}

// Demo Login Function
function demoLogin() {
    showLoading('Đang đăng nhập Demo...');
    
    // Simulate demo login
    setTimeout(() => {
        hideLoading();
        showNotification('Đăng nhập Demo thành công!', 'success');
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 1000);
    }, 1500);
}

// Loading Functions
function showLoading(message) {
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loadingOverlay';
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;
    
    const loadingContent = document.createElement('div');
    loadingContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 1rem;
        text-align: center;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;
    
    loadingContent.innerHTML = `
        <div class="spinner mb-3"></div>
        <p class="mb-0">${message}</p>
    `;
    
    loadingOverlay.appendChild(loadingContent);
    document.body.appendChild(loadingOverlay);
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
}

// Notification Function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 600;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#10b981';
            break;
        case 'error':
            notification.style.background = '#ef4444';
            break;
        case 'warning':
            notification.style.background = '#f59e0b';
            break;
        default:
            notification.style.background = '#3b82f6';
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add click effects to buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.login-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});
