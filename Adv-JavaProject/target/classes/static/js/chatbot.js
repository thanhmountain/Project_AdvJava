// Chatbot JavaScript
let chatHistory = [];
let isTyping = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeChatbot();
    loadChatHistory();
});

// Initialize chatbot
function initializeChatbot() {
    // Focus on input when page loads
    document.getElementById('messageInput').focus();
    
    // Add welcome message to history
    chatHistory.push({
        type: 'bot',
        message: 'Chào bạn! 👋 Tôi là AI Assistant của Calendar View. Tôi có thể giúp bạn tạo và quản lý sự kiện, xem lịch trình, đặt nhắc nhở và nhiều hơn nữa. Hãy thử hỏi tôi điều gì đó!',
        timestamp: new Date()
    });
}

// Send message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage('user', message);
    
    // Clear input
    input.value = '';
    
    // Add to history
    chatHistory.push({
        type: 'user',
        message: message,
        timestamp: new Date()
    });
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate AI response
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAIResponse(message);
        addMessage('bot', response);
        
        // Add to history
        chatHistory.push({
            type: 'bot',
            message: response,
            timestamp: new Date()
        });
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
}

// Send quick message
function sendQuickMessage(message) {
    document.getElementById('messageInput').value = message;
    sendMessage();
}

// Add message to chat
function addMessage(type, message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const timeString = new Date().toLocaleTimeString('vi-VN', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    if (type === 'user') {
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="d-flex align-items-start justify-content-end">
                    <div class="text-end">
                        <div class="message-text">${message}</div>
                        <div class="message-time">${timeString}</div>
                    </div>
                    <div class="avatar ms-2">
                        <i class="fas fa-user"></i>
                    </div>
                </div>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="d-flex align-items-start">
                    <div class="avatar me-2">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <div class="message-text">${message}</div>
                        <div class="message-time">${timeString}</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate AI response
function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Event creation patterns
    if (message.includes('tạo') && (message.includes('cuộc họp') || message.includes('sự kiện') || message.includes('lịch hẹn'))) {
        return generateEventCreationResponse(userMessage);
    }
    
    // Schedule viewing patterns
    if (message.includes('xem') && (message.includes('lịch') || message.includes('lịch trình') || message.includes('sự kiện'))) {
        return generateScheduleViewResponse(userMessage);
    }
    
    // Search patterns
    if (message.includes('tìm') || message.includes('kiếm')) {
        return generateSearchResponse(userMessage);
    }
    
    // Reminder patterns
    if (message.includes('nhắc nhở') || message.includes('nhắc')) {
        return generateReminderResponse(userMessage);
    }
    
    // Time-related patterns
    if (message.includes('hôm nay') || message.includes('ngày mai') || message.includes('tuần này') || message.includes('tháng này')) {
        return generateTimeBasedResponse(userMessage);
    }
    
    // Conflict checking
    if (message.includes('xung đột') || message.includes('trùng lặp')) {
        return generateConflictResponse(userMessage);
    }
    
    // Planning patterns
    if (message.includes('kế hoạch') || message.includes('lên lịch') || message.includes('sắp xếp')) {
        return generatePlanningResponse(userMessage);
    }
    
    // Default responses
    return generateDefaultResponse(userMessage);
}

// Generate event creation response
function generateEventCreationResponse(message) {
    const responses = [
        "Tôi sẽ giúp bạn tạo sự kiện! Để tạo sự kiện, tôi cần một số thông tin:\n\n• Tên sự kiện\n• Thời gian bắt đầu và kết thúc\n• Địa điểm (nếu có)\n• Mô tả chi tiết\n\nBạn có thể cung cấp thông tin này không?",
        "Tuyệt! Tôi có thể giúp bạn tạo sự kiện mới. Hãy cho tôi biết:\n\n📅 Tên sự kiện là gì?\n⏰ Thời gian diễn ra?\n📍 Địa điểm (nếu có)\n📝 Mô tả thêm (tùy chọn)\n\nTôi sẽ hướng dẫn bạn từng bước!",
        "Tạo sự kiện mới ư? Tôi sẽ giúp bạn! Để bắt đầu, hãy cho tôi biết tên sự kiện và thời gian bạn muốn đặt lịch."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Generate schedule view response
function generateScheduleViewResponse(message) {
    const responses = [
        "Tôi sẽ hiển thị lịch trình cho bạn! Dựa trên yêu cầu của bạn, đây là những sự kiện sắp tới:\n\n📅 **Hôm nay:**\n• 09:00 - Họp nhóm dự án\n• 14:00 - Demo sản phẩm\n\n📅 **Ngày mai:**\n• 10:00 - Phỏng vấn ứng viên\n• 15:00 - Họp với khách hàng\n\nBạn có muốn xem chi tiết sự kiện nào không?",
        "Đây là lịch trình của bạn:\n\n🗓️ **Tuần này:**\n• Thứ 2: Họp nhóm (09:00-10:00)\n• Thứ 3: Demo sản phẩm (14:00-15:30)\n• Thứ 4: Phỏng vấn (10:00-11:00)\n• Thứ 5: Họp khách hàng (15:00-16:00)\n\nBạn có muốn tôi tạo sự kiện mới không?",
        "Tôi đã tìm thấy lịch trình của bạn! Có vẻ như bạn có một tuần khá bận rộn. Bạn có muốn tôi giúp tối ưu hóa thời gian biểu không?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Generate search response
function generateSearchResponse(message) {
    const responses = [
        "Tôi đã tìm kiếm và tìm thấy một số sự kiện phù hợp:\n\n🔍 **Kết quả tìm kiếm:**\n• Họp nhóm dự án (15/12, 09:00)\n• Demo sản phẩm (18/12, 14:00)\n• Phỏng vấn ứng viên (20/12, 10:00)\n\nBạn có muốn xem chi tiết sự kiện nào không?",
        "Tìm kiếm hoàn tất! Tôi tìm thấy 3 sự kiện phù hợp với từ khóa của bạn. Bạn có muốn tôi hiển thị chi tiết không?",
        "Kết quả tìm kiếm:\n\n📋 **Sự kiện tìm thấy:**\n• 2 cuộc họp\n• 1 lịch hẹn\n• 1 nhắc nhở\n\nBạn có muốn tôi lọc theo loại sự kiện không?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Generate reminder response
function generateReminderResponse(message) {
    const responses = [
        "Tôi sẽ giúp bạn đặt nhắc nhở! Để tạo nhắc nhở hiệu quả, tôi cần biết:\n\n⏰ Thời gian nhắc nhở\n📝 Nội dung cần nhắc\n🔔 Mức độ ưu tiên\n\nBạn muốn đặt nhắc nhở cho sự kiện nào?",
        "Tạo nhắc nhở ư? Tuyệt! Tôi có thể giúp bạn đặt nhắc nhở cho:\n\n• Cuộc họp quan trọng\n• Hạn chót công việc\n• Lịch hẹn cá nhân\n• Thanh toán hóa đơn\n\nBạn cần nhắc nhở cho việc gì?",
        "Tôi sẽ giúp bạn đặt nhắc nhở! Hãy cho tôi biết thời gian và nội dung cần nhắc nhở."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Generate time-based response
function generateTimeBasedResponse(message) {
    if (message.includes('hôm nay')) {
        return "Hôm nay bạn có 2 sự kiện:\n\n📅 **09:00-10:00:** Họp nhóm dự án\n📅 **14:00-15:30:** Demo sản phẩm\n\nBạn có muốn tôi tạo thêm sự kiện cho hôm nay không?";
    } else if (message.includes('ngày mai')) {
        return "Ngày mai bạn có 1 sự kiện:\n\n📅 **10:00-11:00:** Phỏng vấn ứng viên\n\nBạn có muốn tôi lên kế hoạch cho ngày mai không?";
    } else if (message.includes('tuần này')) {
        return "Tuần này bạn có 4 sự kiện:\n\n📅 Thứ 2: Họp nhóm (09:00)\n📅 Thứ 3: Demo sản phẩm (14:00)\n📅 Thứ 4: Phỏng vấn (10:00)\n📅 Thứ 5: Họp khách hàng (15:00)\n\nBạn có muốn tôi tối ưu hóa lịch trình không?";
    } else {
        return "Tôi đã kiểm tra lịch trình của bạn. Bạn có muốn tôi hiển thị chi tiết các sự kiện sắp tới không?";
    }
}

// Generate conflict response
function generateConflictResponse(message) {
    return "Tôi đã kiểm tra lịch trình của bạn và phát hiện 1 xung đột tiềm ẩn:\n\n⚠️ **Xung đột phát hiện:**\n• Thứ 3, 14:00-15:30: Demo sản phẩm\n• Thứ 3, 14:30-15:00: Họp khách hàng\n\nBạn có muốn tôi đề xuất giải pháp không?";
}

// Generate planning response
function generatePlanningResponse(message) {
    return "Tôi sẽ giúp bạn lên kế hoạch! Dựa trên lịch trình hiện tại, tôi đề xuất:\n\n📋 **Kế hoạch tối ưu:**\n• Dành 2 giờ buổi sáng cho công việc quan trọng\n• Nghỉ trưa từ 12:00-13:00\n• Dành buổi chiều cho các cuộc họp\n• Đặt thời gian buffer 15 phút giữa các sự kiện\n\nBạn có muốn tôi điều chỉnh lịch trình không?";
}

// Generate default response
function generateDefaultResponse(message) {
    const responses = [
        "Tôi hiểu bạn đang hỏi về: \"" + message + "\". Tôi có thể giúp bạn:\n\n• Tạo và quản lý sự kiện\n• Xem lịch trình\n• Tìm kiếm sự kiện\n• Đặt nhắc nhở\n• Lên kế hoạch\n\nBạn muốn làm gì?",
        "Tôi chưa hiểu rõ yêu cầu của bạn. Bạn có thể thử:\n\n• \"Tạo cuộc họp lúc 2h chiều mai\"\n• \"Xem lịch hôm nay\"\n• \"Tìm sự kiện quan trọng\"\n• \"Đặt nhắc nhở thanh toán\"\n\nTôi sẽ giúp bạn ngay!",
        "Tôi có thể giúp bạn quản lý lịch trình và sự kiện. Hãy thử hỏi tôi về:\n\n📅 Tạo sự kiện mới\n🔍 Tìm kiếm sự kiện\n⏰ Đặt nhắc nhở\n📊 Xem báo cáo lịch trình\n\nBạn cần gì?",
        "Tôi đang học để hiểu bạn tốt hơn! Hiện tại tôi có thể giúp bạn:\n\n• Quản lý sự kiện\n• Xem lịch trình\n• Tìm kiếm và lọc\n• Đặt nhắc nhở\n• Tối ưu hóa thời gian\n\nBạn muốn thử tính năng nào?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Show typing indicator
function showTypingIndicator() {
    isTyping = true;
    const typingIndicator = document.getElementById('typingIndicator');
    const chatMessages = document.getElementById('chatMessages');
    
    typingIndicator.style.display = 'block';
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hide typing indicator
function hideTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    typingIndicator.style.display = 'none';
}

// Handle key press
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Clear chat
function clearChat() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ cuộc trò chuyện?')) {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = `
            <div class="message bot">
                <div class="message-content">
                    <div class="d-flex align-items-start">
                        <div class="avatar me-2">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div>
                            <div class="message-text">
                                <strong>Cuộc trò chuyện đã được xóa!</strong><br>
                                Tôi sẵn sàng giúp bạn với những câu hỏi mới. Bạn cần gì?
                            </div>
                            <div class="message-time">Vừa xong</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        chatHistory = [];
        showNotification('Cuộc trò chuyện đã được xóa', 'success');
    }
}

// Export chat
function exportChat() {
    showLoading('Đang xuất cuộc trò chuyện...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Tính năng xuất chat sẽ được triển khai trong phiên bản tiếp theo', 'info');
    }, 1500);
}

// Load chat history
function loadChatHistory(period) {
    showNotification(`Tính năng tải lịch sử chat ${period} sẽ được triển khai trong phiên bản tiếp theo`, 'info');
}

// Clear chat history
function clearChatHistory() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử chat?')) {
        showNotification('Lịch sử chat đã được xóa', 'success');
    }
}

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
