// Settings JavaScript
let currentSettingsSection = 'account';

document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
    loadSettings();
});

// Initialize settings page
function initializeSettings() {
    // Set active section
    showSettingsSection('account');
}

// Show settings section
function showSettingsSection(section) {
    // Hide all sections
    const sections = document.querySelectorAll('.settings-section');
    sections.forEach(section => {
        if (section.id && section.id.endsWith('Settings')) {
            section.style.display = 'none';
        }
    });
    
    // Show selected section
    const targetSection = document.getElementById(section + 'Settings');
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Update active button
    document.querySelectorAll('.quick-action-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = event.target;
    activeBtn.classList.add('active');
    
    currentSettingsSection = section;
}

// Load settings from localStorage or server
function loadSettings() {
    // Load from localStorage (in real app, this would come from server)
    const settings = JSON.parse(localStorage.getItem('calendarSettings') || '{}');
    
    // Apply settings to form elements
    if (settings.fullName) document.getElementById('fullName').value = settings.fullName;
    if (settings.email) document.getElementById('email').value = settings.email;
    if (settings.phone) document.getElementById('phone').value = settings.phone;
    if (settings.timezone) document.getElementById('timezone').value = settings.timezone;
    if (settings.defaultView) document.getElementById('defaultView').value = settings.defaultView;
    if (settings.weekStartDay) document.getElementById('weekStartDay').value = settings.weekStartDay;
    if (settings.dayStartTime) document.getElementById('dayStartTime').value = settings.dayStartTime;
    if (settings.dayEndTime) document.getElementById('dayEndTime').value = settings.dayEndTime;
    if (settings.theme) document.getElementById('theme').value = settings.theme;
    if (settings.primaryColor) document.getElementById('primaryColor').value = settings.primaryColor;
    if (settings.reminderTime) document.getElementById('reminderTime').value = settings.reminderTime;
    if (settings.defaultReminderTime) document.getElementById('defaultReminderTime').value = settings.defaultReminderTime;
    
    // Apply checkboxes
    if (settings.emailNotifications !== undefined) document.getElementById('emailNotifications').checked = settings.emailNotifications;
    if (settings.pushNotifications !== undefined) document.getElementById('pushNotifications').checked = settings.pushNotifications;
    if (settings.smsNotifications !== undefined) document.getElementById('smsNotifications').checked = settings.smsNotifications;
    if (settings.eventReminders !== undefined) document.getElementById('eventReminders').checked = settings.eventReminders;
    if (settings.deadlineReminders !== undefined) document.getElementById('deadlineReminders').checked = settings.deadlineReminders;
    if (settings.meetingReminders !== undefined) document.getElementById('meetingReminders').checked = settings.meetingReminders;
    if (settings.systemUpdates !== undefined) document.getElementById('systemUpdates').checked = settings.systemUpdates;
    if (settings.twoFactorAuth !== undefined) document.getElementById('twoFactorAuth').checked = settings.twoFactorAuth;
    if (settings.loginAlerts !== undefined) document.getElementById('loginAlerts').checked = settings.loginAlerts;
    if (settings.dataSharing !== undefined) document.getElementById('dataSharing').checked = settings.dataSharing;
    if (settings.analytics !== undefined) document.getElementById('analytics').checked = settings.analytics;
    if (settings.marketingEmails !== undefined) document.getElementById('marketingEmails').checked = settings.marketingEmails;
}

// Save all settings
function saveAllSettings() {
    showLoading('Đang lưu cài đặt...');
    
    const settings = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        timezone: document.getElementById('timezone').value,
        defaultView: document.getElementById('defaultView').value,
        weekStartDay: document.getElementById('weekStartDay').value,
        dayStartTime: document.getElementById('dayStartTime').value,
        dayEndTime: document.getElementById('dayEndTime').value,
        theme: document.getElementById('theme').value,
        primaryColor: document.getElementById('primaryColor').value,
        reminderTime: document.getElementById('reminderTime').value,
        defaultReminderTime: document.getElementById('defaultReminderTime').value,
        emailNotifications: document.getElementById('emailNotifications').checked,
        pushNotifications: document.getElementById('pushNotifications').checked,
        smsNotifications: document.getElementById('smsNotifications').checked,
        eventReminders: document.getElementById('eventReminders').checked,
        deadlineReminders: document.getElementById('deadlineReminders').checked,
        meetingReminders: document.getElementById('meetingReminders').checked,
        systemUpdates: document.getElementById('systemUpdates').checked,
        twoFactorAuth: document.getElementById('twoFactorAuth').checked,
        loginAlerts: document.getElementById('loginAlerts').checked,
        dataSharing: document.getElementById('dataSharing').checked,
        analytics: document.getElementById('analytics').checked,
        marketingEmails: document.getElementById('marketingEmails').checked
    };
    
    // Save to localStorage (in real app, this would be sent to server)
    localStorage.setItem('calendarSettings', JSON.stringify(settings));
    
    setTimeout(() => {
        hideLoading();
        showNotification('Cài đặt đã được lưu thành công!', 'success');
        
        // Apply theme changes
        applyTheme(settings.theme, settings.primaryColor);
    }, 1500);
}

// Apply theme changes
function applyTheme(theme, primaryColor) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    
    if (primaryColor) {
        document.documentElement.style.setProperty('--primary-color', primaryColor);
    }
}

// Google Calendar sync
function syncGoogleCalendar() {
    showLoading('Đang đồng bộ với Google Calendar...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Đồng bộ Google Calendar thành công!', 'success');
    }, 2000);
}

// Disconnect Google
function disconnectGoogle() {
    if (confirm('Bạn có chắc chắn muốn ngắt kết nối với Google Calendar?')) {
        showLoading('Đang ngắt kết nối...');
        
        setTimeout(() => {
            hideLoading();
            showNotification('Đã ngắt kết nối với Google Calendar', 'success');
            
            // Update UI
            const googleCard = document.querySelector('.connection-card.connected');
            if (googleCard) {
                googleCard.classList.remove('connected');
                googleCard.querySelector('.badge').textContent = 'Chưa kết nối';
                googleCard.querySelector('.badge').className = 'badge bg-secondary';
            }
        }, 1500);
    }
}

// Connect Microsoft
function connectMicrosoft() {
    showLoading('Đang kết nối với Microsoft...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng kết nối Microsoft sẽ được triển khai trong phiên bản tiếp theo', 'info');
    }, 2000);
}

// Change password
function changePassword() {
    const newPassword = prompt('Nhập mật khẩu mới:');
    if (newPassword && newPassword.length >= 8) {
        showLoading('Đang đổi mật khẩu...');
        
        setTimeout(() => {
            hideLoading();
            showNotification('Mật khẩu đã được đổi thành công!', 'success');
        }, 1500);
    } else if (newPassword) {
        showNotification('Mật khẩu phải có ít nhất 8 ký tự', 'error');
    }
}

// Export data
function exportData() {
    showLoading('Đang xuất dữ liệu...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng xuất dữ liệu sẽ được triển khai trong phiên bản tiếp theo', 'info');
    }, 1500);
}

// Import data
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            showLoading('Đang nhập dữ liệu...');
            
            setTimeout(() => {
                hideLoading();
                showNotification('Dữ liệu đã được nhập thành công!', 'success');
            }, 2000);
        }
    };
    input.click();
}

// Reset settings
function resetSettings() {
    if (confirm('Bạn có chắc chắn muốn đặt lại tất cả cài đặt về mặc định?')) {
        showLoading('Đang đặt lại cài đặt...');
        
        setTimeout(() => {
            // Clear localStorage
            localStorage.removeItem('calendarSettings');
            
            // Reset form to defaults
            document.getElementById('fullName').value = '';
            document.getElementById('email').value = '';
            document.getElementById('phone').value = '';
            document.getElementById('timezone').value = 'Asia/Ho_Chi_Minh';
            document.getElementById('defaultView').value = 'month';
            document.getElementById('weekStartDay').value = '1';
            document.getElementById('dayStartTime').value = '08:00';
            document.getElementById('dayEndTime').value = '18:00';
            document.getElementById('theme').value = 'light';
            document.getElementById('primaryColor').value = '#4f46e5';
            document.getElementById('reminderTime').value = '15';
            document.getElementById('defaultReminderTime').value = '15';
            
            // Reset checkboxes
            document.getElementById('emailNotifications').checked = true;
            document.getElementById('pushNotifications').checked = true;
            document.getElementById('smsNotifications').checked = false;
            document.getElementById('eventReminders').checked = true;
            document.getElementById('deadlineReminders').checked = true;
            document.getElementById('meetingReminders').checked = true;
            document.getElementById('systemUpdates').checked = false;
            document.getElementById('twoFactorAuth').checked = false;
            document.getElementById('loginAlerts').checked = true;
            document.getElementById('dataSharing').checked = true;
            document.getElementById('analytics').checked = true;
            document.getElementById('marketingEmails').checked = false;
            
            hideLoading();
            showNotification('Cài đặt đã được đặt lại về mặc định!', 'success');
        }, 1500);
    }
}

// Auto-save settings on change
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for auto-save
    const formElements = document.querySelectorAll('input, select, textarea');
    formElements.forEach(element => {
        element.addEventListener('change', function() {
            // Auto-save after 2 seconds of inactivity
            clearTimeout(window.autoSaveTimeout);
            window.autoSaveTimeout = setTimeout(() => {
                saveAllSettings();
            }, 2000);
        });
    });
});

// Utility functions
function showLoading(message) {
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
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}
