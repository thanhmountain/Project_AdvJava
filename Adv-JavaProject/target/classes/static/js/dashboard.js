// Dashboard JavaScript
let currentDate = new Date();
let currentView = 'month';

document.addEventListener('DOMContentLoaded', function() {
    initializeCalendar();
    generateMiniCalendar();
    loadUpcomingEvents();
});

// Initialize main calendar
function initializeCalendar() {
    generateMonthView();
    updateCurrentMonthYear();
}

// Generate month view
function generateMonthView() {
    const monthView = document.getElementById('monthView');
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Clear existing days (keep headers)
    const existingDays = monthView.querySelectorAll('.calendar-day-cell');
    existingDays.forEach(day => day.remove());
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day-cell';
        emptyDay.innerHTML = `<div class="calendar-day other-month">${new Date(year, month, i - startingDayOfWeek + 1).getDate()}</div>`;
        monthView.appendChild(emptyDay);
    }
    
    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day-cell';
        
        const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
        const dayClass = isToday ? 'calendar-day today' : 'calendar-day';
        
        dayElement.innerHTML = `
            <div class="day-number ${dayClass}" onclick="selectDate(${day})">${day}</div>
            <div class="events-container" id="events-${day}"></div>
        `;
        
        monthView.appendChild(dayElement);
    }
    
    // Add empty cells for days after month ends
    const remainingCells = 42 - (startingDayOfWeek + daysInMonth);
    for (let i = 1; i <= remainingCells; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day-cell';
        emptyDay.innerHTML = `<div class="calendar-day other-month">${i}</div>`;
        monthView.appendChild(emptyDay);
    }
    
    // Load events for current month
    loadMonthEvents();
}

// Generate mini calendar
function generateMiniCalendar() {
    const miniCalendar = document.getElementById('miniCalendar');
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Clear existing calendar
    miniCalendar.innerHTML = '';
    
    // Create calendar grid
    const calendarGrid = document.createElement('div');
    calendarGrid.className = 'calendar-grid';
    
    // Add day headers
    const dayHeaders = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day text-center fw-bold text-muted';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day other-month';
        emptyDay.textContent = new Date(year, month, i - startingDayOfWeek + 1).getDate();
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
        const dayClass = isToday ? 'calendar-day today' : 'calendar-day';
        
        dayElement.className = dayClass;
        dayElement.textContent = day;
        dayElement.onclick = () => selectDate(day);
        
        calendarGrid.appendChild(dayElement);
    }
    
    // Add empty cells for days after month ends
    const remainingCells = 42 - (startingDayOfWeek + daysInMonth);
    for (let i = 1; i <= remainingCells; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day other-month';
        emptyDay.textContent = i;
        calendarGrid.appendChild(emptyDay);
    }
    
    miniCalendar.appendChild(calendarGrid);
}

// Update current month/year display
function updateCurrentMonthYear() {
    const monthNames = [
        'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
        'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
    ];
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    document.getElementById('currentMonthYear').textContent = `${monthNames[month]}, ${year}`;
}

// Switch calendar view
function switchView(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Show appropriate view
    const monthView = document.getElementById('monthView');
    
    switch(view) {
        case 'month':
            monthView.style.display = 'grid';
            generateMonthView();
            break;
        case 'week':
            monthView.style.display = 'none';
            showWeekView();
            break;
        case 'day':
            monthView.style.display = 'none';
            showDayView();
            break;
    }
}

// Show week view
function showWeekView() {
    const container = document.getElementById('calendarContainer');
    container.innerHTML = `
        <div class="alert alert-info">
            <i class="fas fa-info-circle me-2"></i>
            Chế độ xem tuần sẽ được triển khai trong phiên bản tiếp theo.
        </div>
    `;
}

// Show day view
function showDayView() {
    const container = document.getElementById('calendarContainer');
    container.innerHTML = `
        <div class="alert alert-info">
            <i class="fas fa-info-circle me-2"></i>
            Chế độ xem ngày sẽ được triển khai trong phiên bản tiếp theo.
        </div>
    `;
}

// Navigate to previous month
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateMonthView();
    generateMiniCalendar();
    updateCurrentMonthYear();
}

// Navigate to next month
function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateMonthView();
    generateMiniCalendar();
    updateCurrentMonthYear();
}

// Go to today
function goToToday() {
    currentDate = new Date();
    generateMonthView();
    generateMiniCalendar();
    updateCurrentMonthYear();
}

// Select a date
function selectDate(day) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day.selected').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selection to clicked day
    event.target.classList.add('selected');
    
    // You can add more functionality here, like showing events for that day
    console.log(`Selected date: ${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${day}`);
}

// Open create event modal
function openCreateEventModal() {
    const modal = new bootstrap.Modal(document.getElementById('createEventModal'));
    modal.show();
    
    // Set default values
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    document.getElementById('eventStartDate').value = today.toISOString().split('T')[0];
    document.getElementById('eventEndDate').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('eventStartTime').value = '09:00';
    document.getElementById('eventEndTime').value = '10:00';
}

// Save event
function saveEvent() {
    const eventData = {
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        startDate: document.getElementById('eventStartDate').value,
        startTime: document.getElementById('eventStartTime').value,
        endDate: document.getElementById('eventEndDate').value,
        endTime: document.getElementById('eventEndTime').value,
        location: document.getElementById('eventLocation').value,
        color: document.getElementById('eventColor').value
    };
    
    // Validate required fields
    if (!eventData.title || !eventData.startDate || !eventData.startTime || !eventData.endDate || !eventData.endTime) {
        showNotification('Vui lòng điền đầy đủ thông tin bắt buộc', 'error');
        return;
    }
    
    // Simulate saving event
    showLoading('Đang lưu sự kiện...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Sự kiện đã được lưu thành công!', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('createEventModal'));
        modal.hide();
        
        // Reset form
        document.getElementById('createEventForm').reset();
        
        // Refresh calendar
        generateMonthView();
        loadUpcomingEvents();
    }, 1500);
}

// Load month events
function loadMonthEvents() {
    // This would typically load events from the server
    // For demo purposes, we'll add some sample events
    const sampleEvents = [
        {
            day: 15,
            title: 'Họp nhóm',
            time: '09:00',
            color: '#4f46e5'
        },
        {
            day: 20,
            title: 'Demo sản phẩm',
            time: '14:00',
            color: '#10b981'
        },
        {
            day: 25,
            title: 'Phỏng vấn',
            time: '10:00',
            color: '#f59e0b'
        }
    ];
    
    sampleEvents.forEach(event => {
        const eventsContainer = document.getElementById(`events-${event.day}`);
        if (eventsContainer) {
            const eventElement = document.createElement('div');
            eventElement.className = 'event-indicator';
            eventElement.style.backgroundColor = event.color;
            eventElement.innerHTML = `
                <div class="fw-bold">${event.title}</div>
                <div class="small">${event.time}</div>
            `;
            eventsContainer.appendChild(eventElement);
        }
    });
}

// Load upcoming events
function loadUpcomingEvents() {
    // This would typically load from the server
    // The events are already in the HTML for demo purposes
}

// Quick action functions
function viewSchedule() {
    showNotification('Tính năng xem lịch trình sẽ được triển khai trong phiên bản tiếp theo', 'info');
}

function viewReminders() {
    showNotification('Tính năng nhắc nhở sẽ được triển khai trong phiên bản tiếp theo', 'info');
}

function goToChatbot() {
    window.location.href = '/chatbot';
}

// Utility functions (same as login.js)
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
