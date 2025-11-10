// Events Management JavaScript
let currentEventId = null;
let events = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeEvents();
    setupEventListeners();
});

// Initialize events page
function initializeEvents() {
    // Load sample events (in real app, this would come from server)
    events = [
        {
            id: 1,
            title: 'Họp nhóm dự án',
            description: 'Thảo luận về tiến độ dự án và kế hoạch tuần tới',
            startDate: '2024-12-15',
            startTime: '09:00',
            endDate: '2024-12-15',
            endTime: '10:00',
            location: 'Phòng họp A',
            type: 'meeting',
            color: '#4f46e5',
            priority: 'high',
            reminder: false,
            repeat: 'none'
        },
        {
            id: 2,
            title: 'Khám sức khỏe định kỳ',
            description: 'Khám sức khỏe định kỳ 6 tháng một lần',
            startDate: '2024-12-18',
            startTime: '14:00',
            endDate: '2024-12-18',
            endTime: '15:30',
            location: 'Bệnh viện ABC',
            type: 'appointment',
            color: '#10b981',
            priority: 'medium',
            reminder: true,
            repeat: 'none'
        },
        {
            id: 3,
            title: 'Nộp báo cáo cuối kỳ',
            description: 'Hạn chót nộp báo cáo tiến độ dự án',
            startDate: '2024-12-20',
            startTime: '23:59',
            endDate: '2024-12-20',
            endTime: '23:59',
            location: 'Online',
            type: 'deadline',
            color: '#f59e0b',
            priority: 'urgent',
            reminder: true,
            repeat: 'none'
        },
        {
            id: 4,
            title: 'Nhắc nhở thanh toán hóa đơn',
            description: 'Thanh toán hóa đơn điện nước tháng 12',
            startDate: '2024-12-22',
            startTime: '08:00',
            endDate: '2024-12-22',
            endTime: '08:30',
            location: 'Ngân hàng',
            type: 'reminder',
            color: '#ef4444',
            priority: 'medium',
            reminder: true,
            repeat: 'monthly'
        }
    ];
    
    renderEvents();
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    document.getElementById('searchInput').addEventListener('input', filterEvents);
    
    // Event type filter
    document.getElementById('eventTypeFilter').addEventListener('change', filterEvents);
    
    // Reminder checkbox
    document.getElementById('reminderEnabled').addEventListener('change', function() {
        const reminderTime = document.getElementById('reminderTime');
        reminderTime.disabled = !this.checked;
    });
    
    // Start date change - update end date
    document.getElementById('eventStartDate').addEventListener('change', function() {
        const endDate = document.getElementById('eventEndDate');
        if (!endDate.value || endDate.value < this.value) {
            endDate.value = this.value;
        }
    });
}

// Open create event modal
function openCreateEventModal() {
    currentEventId = null;
    document.getElementById('modalTitle').innerHTML = '<i class="fas fa-plus me-2"></i>Tạo sự kiện mới';
    document.getElementById('deleteBtn').style.display = 'none';
    
    // Reset form
    document.getElementById('eventForm').reset();
    
    // Set default values
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    document.getElementById('eventStartDate').value = today.toISOString().split('T')[0];
    document.getElementById('eventEndDate').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('eventStartTime').value = '09:00';
    document.getElementById('eventEndTime').value = '10:00';
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('eventModal'));
    modal.show();
}

// Edit event
function editEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    currentEventId = eventId;
    document.getElementById('modalTitle').innerHTML = '<i class="fas fa-edit me-2"></i>Chỉnh sửa sự kiện';
    document.getElementById('deleteBtn').style.display = 'inline-block';
    
    // Populate form
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventDescription').value = event.description;
    document.getElementById('eventLocation').value = event.location;
    document.getElementById('eventType').value = event.type;
    document.getElementById('eventColor').value = event.color;
    document.getElementById('eventPriority').value = event.priority;
    document.getElementById('eventStartDate').value = event.startDate;
    document.getElementById('eventStartTime').value = event.startTime;
    document.getElementById('eventEndDate').value = event.endDate;
    document.getElementById('eventEndTime').value = event.endTime;
    document.getElementById('reminderEnabled').checked = event.reminder;
    document.getElementById('eventRepeat').value = event.repeat;
    
    // Enable/disable reminder time
    const reminderTime = document.getElementById('reminderTime');
    reminderTime.disabled = !event.reminder;
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('eventModal'));
    modal.show();
}

// Save event
function saveEvent() {
    const form = document.getElementById('eventForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const eventData = {
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        location: document.getElementById('eventLocation').value,
        type: document.getElementById('eventType').value,
        color: document.getElementById('eventColor').value,
        priority: document.getElementById('eventPriority').value,
        startDate: document.getElementById('eventStartDate').value,
        startTime: document.getElementById('eventStartTime').value,
        endDate: document.getElementById('eventEndDate').value,
        endTime: document.getElementById('eventEndTime').value,
        reminder: document.getElementById('reminderEnabled').checked,
        repeat: document.getElementById('eventRepeat').value
    };
    
    showLoading('Đang lưu sự kiện...');
    
    setTimeout(() => {
        hideLoading();
        
        if (currentEventId) {
            // Update existing event
            const eventIndex = events.findIndex(e => e.id === currentEventId);
            if (eventIndex !== -1) {
                events[eventIndex] = { ...events[eventIndex], ...eventData };
            }
            showNotification('Sự kiện đã được cập nhật thành công!', 'success');
        } else {
            // Create new event
            const newEvent = {
                id: Date.now(), // Simple ID generation
                ...eventData
            };
            events.push(newEvent);
            showNotification('Sự kiện đã được tạo thành công!', 'success');
        }
        
        // Close modal and refresh
        const modal = bootstrap.Modal.getInstance(document.getElementById('eventModal'));
        modal.hide();
        
        renderEvents();
    }, 1500);
}

// Delete event
function deleteEvent(eventId) {
    if (confirm('Bạn có chắc chắn muốn xóa sự kiện này?')) {
        showLoading('Đang xóa sự kiện...');
        
        setTimeout(() => {
            hideLoading();
            
            const eventIndex = events.findIndex(e => e.id === eventId);
            if (eventIndex !== -1) {
                events.splice(eventIndex, 1);
                showNotification('Sự kiện đã được xóa thành công!', 'success');
                renderEvents();
            }
        }, 1000);
    }
}

// Confirm delete from modal
function confirmDelete() {
    if (currentEventId) {
        deleteEvent(currentEventId);
        const modal = bootstrap.Modal.getInstance(document.getElementById('eventModal'));
        modal.hide();
    }
}

// Render events list
function renderEvents() {
    const eventsList = document.getElementById('eventsList');
    const emptyState = document.getElementById('emptyState');
    
    if (events.length === 0) {
        eventsList.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    eventsList.style.display = 'block';
    emptyState.style.display = 'none';
    
    // Sort events by start date
    const sortedEvents = [...events].sort((a, b) => {
        const dateA = new Date(a.startDate + ' ' + a.startTime);
        const dateB = new Date(b.startDate + ' ' + b.startTime);
        return dateA - dateB;
    });
    
    eventsList.innerHTML = sortedEvents.map(event => `
        <div class="event-card" data-event-id="${event.id}" data-color="${event.color}" data-type="${event.type}">
            <div class="event-card-header">
                <div class="event-title" style="border-left-color: ${event.color}">
                    <i class="fas ${getEventIcon(event.type)} me-2"></i>
                    ${event.title}
                </div>
                <div class="event-actions">
                    <button class="btn btn-sm btn-outline-primary" onclick="editEvent(${event.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteEvent(${event.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="event-card-body">
                <div class="event-details">
                    <div class="event-time">
                        <i class="fas fa-clock me-1"></i>
                        ${formatEventTime(event.startTime, event.endTime, event.startDate, event.endDate)}
                    </div>
                    ${event.location ? `
                        <div class="event-location">
                            <i class="fas fa-map-marker-alt me-1"></i>
                            ${event.location}
                        </div>
                    ` : ''}
                    ${event.description ? `
                        <div class="event-description">
                            ${event.description}
                        </div>
                    ` : ''}
                </div>
                <div class="event-tags">
                    <span class="badge bg-primary">${getEventTypeLabel(event.type)}</span>
                    <span class="badge ${getPriorityBadgeClass(event.priority)}">${getPriorityLabel(event.priority)}</span>
                    ${event.reminder ? '<span class="badge bg-info">Nhắc nhở</span>' : ''}
                    ${event.repeat !== 'none' ? '<span class="badge bg-secondary">Lặp lại</span>' : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Get event icon based on type
function getEventIcon(type) {
    const icons = {
        meeting: 'fa-users',
        appointment: 'fa-user-md',
        reminder: 'fa-bell',
        deadline: 'fa-exclamation-triangle',
        other: 'fa-calendar'
    };
    return icons[type] || 'fa-calendar';
}

// Get event type label
function getEventTypeLabel(type) {
    const labels = {
        meeting: 'Cuộc họp',
        appointment: 'Lịch hẹn',
        reminder: 'Nhắc nhở',
        deadline: 'Hạn chót',
        other: 'Khác'
    };
    return labels[type] || 'Khác';
}

// Get priority badge class
function getPriorityBadgeClass(priority) {
    const classes = {
        low: 'bg-success',
        medium: 'bg-warning',
        high: 'bg-danger',
        urgent: 'bg-danger'
    };
    return classes[priority] || 'bg-secondary';
}

// Get priority label
function getPriorityLabel(priority) {
    const labels = {
        low: 'Thấp',
        medium: 'Trung bình',
        high: 'Cao',
        urgent: 'Khẩn cấp'
    };
    return labels[priority] || 'Trung bình';
}

// Format event time
function formatEventTime(startTime, endTime, startDate, endDate) {
    const start = new Date(startDate + ' ' + startTime);
    const end = new Date(endDate + ' ' + endTime);
    
    const isSameDay = startDate === endDate;
    const isAllDay = startTime === '00:00' && endTime === '23:59';
    
    if (isAllDay) {
        return isSameDay ? 
            `Cả ngày, ${formatDate(startDate)}` : 
            `${formatDate(startDate)} - ${formatDate(endDate)}`;
    }
    
    if (isSameDay) {
        return `${startTime} - ${endTime}, ${formatDate(startDate)}`;
    }
    
    return `${startTime}, ${formatDate(startDate)} - ${endTime}, ${formatDate(endDate)}`;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
}

// Filter events
function filterEvents(filter = null) {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('eventTypeFilter').value;
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        const title = card.querySelector('.event-title').textContent.toLowerCase();
        const description = card.querySelector('.event-description')?.textContent.toLowerCase() || '';
        const type = card.dataset.type;
        
        let show = true;
        
        // Search filter
        if (searchTerm && !title.includes(searchTerm) && !description.includes(searchTerm)) {
            show = false;
        }
        
        // Type filter
        if (typeFilter && type !== typeFilter) {
            show = false;
        }
        
        // Time filter
        if (filter) {
            const eventDate = new Date(card.dataset.startDate || '');
            const today = new Date();
            
            switch(filter) {
                case 'today':
                    show = show && eventDate.toDateString() === today.toDateString();
                    break;
                case 'week':
                    const weekStart = new Date(today);
                    weekStart.setDate(today.getDate() - today.getDay());
                    const weekEnd = new Date(weekStart);
                    weekEnd.setDate(weekStart.getDate() + 6);
                    show = show && eventDate >= weekStart && eventDate <= weekEnd;
                    break;
                case 'month':
                    show = show && eventDate.getMonth() === today.getMonth() && eventDate.getFullYear() === today.getFullYear();
                    break;
            }
        }
        
        card.style.display = show ? 'block' : 'none';
    });
}

// Filter by color
function filterByColor(color) {
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        if (color === 'all' || card.dataset.color === color) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Export events
function exportEvents() {
    showLoading('Đang xuất file...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng xuất file sẽ được triển khai trong phiên bản tiếp theo', 'info');
    }, 1500);
}

// Utility functions (same as other files)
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
