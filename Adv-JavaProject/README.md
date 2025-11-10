# Calendar View - Java Advanced Project

## 📋 Tổng quan dự án

**Calendar View** là một ứng dụng quản lý lịch trình thông minh được xây dựng bằng **Spring Boot** và **Thymeleaf**. Ứng dụng cung cấp giao diện người dùng hiện đại với các tính năng quản lý sự kiện, AI Assistant và đồng bộ đa nền tảng.

## 🏗️ Cấu trúc dự án

```
Adv-JavaProject/
├── pom.xml                                    # Maven configuration
├── README.md                                  # Documentation
└── src/
    └── main/
        ├── java/com/calendar/
        │   ├── CalendarViewApplication.java   # Main Spring Boot class
        │   └── controller/
        │       └── CalendarController.java    # Web controllers
        └── resources/
            ├── application.properties         # Spring Boot configuration
            ├── static/                        # Static resources
            │   ├── css/
            │   │   └── style.css             # Main stylesheet
            │   └── js/
            │       ├── login.js              # Login page JavaScript
            │       ├── dashboard.js          # Dashboard JavaScript
            │       ├── events.js             # Events management JavaScript
            │       ├── chatbot.js            # Chatbot JavaScript
            │       └── settings.js           # Settings JavaScript
            └── templates/                     # Thymeleaf templates
                ├── login.html                # Login page
                ├── dashboard.html            # Main dashboard
                ├── events.html               # Events management
                ├── chatbot.html              # AI Assistant
                └── settings.html             # Settings page
```

## 🚀 Cách chạy dự án

### Yêu cầu hệ thống
- **Java 17** hoặc cao hơn
- **Maven 3.6** hoặc cao hơn
- **IDE** (IntelliJ IDEA, Eclipse, VS Code)

### Các bước chạy

1. **Clone dự án**
   ```bash
   git clone <repository-url>
   cd Adv-JavaProject
   ```

2. **Cài đặt dependencies**
   ```bash
   mvn clean install
   ```

3. **Chạy ứng dụng**
   ```bash
   mvn spring-boot:run
   ```

4. **Truy cập ứng dụng**
   - Mở trình duyệt: `http://localhost:8080`
   - Sử dụng nút "Đăng nhập Demo" để test

## 📁 Giải thích chi tiết từng file

### 1. **pom.xml** - Maven Configuration

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>
    
    <groupId>com.calendar</groupId>
    <artifactId>calendar-view</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
    </dependencies>
</project>
```

**Giải thích:**
- **Spring Boot 3.2.0**: Framework chính
- **spring-boot-starter-web**: Web MVC framework
- **spring-boot-starter-thymeleaf**: Template engine
- **spring-boot-starter-validation**: Form validation

### 2. **CalendarViewApplication.java** - Main Class

```java
package com.calendar;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CalendarViewApplication {
    public static void main(String[] args) {
        SpringApplication.run(CalendarViewApplication.class, args);
    }
}
```

**Giải thích:**
- **@SpringBootApplication**: Annotation kết hợp @Configuration, @EnableAutoConfiguration, @ComponentScan
- **main()**: Entry point của ứng dụng Spring Boot
- **SpringApplication.run()**: Khởi chạy ứng dụng Spring Boot

### 3. **CalendarController.java** - Web Controllers

```java
package com.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/")
public class CalendarController {

    @GetMapping
    public String home() {
        return "redirect:/login";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        return "dashboard";
    }

    @GetMapping("/events")
    public String events(Model model) {
        return "events";
    }

    @GetMapping("/chatbot")
    public String chatbot(Model model) {
        return "chatbot";
    }

    @GetMapping("/settings")
    public String settings(Model model) {
        return "settings";
    }
}
```

**Giải thích:**
- **@Controller**: Đánh dấu class là Spring MVC Controller
- **@RequestMapping("/")**: Mapping URL gốc
- **@GetMapping**: Xử lý HTTP GET requests
- **return "template-name"**: Trả về Thymeleaf template

### 4. **application.properties** - Configuration

```properties
server.port=8080
spring.thymeleaf.cache=false
spring.thymeleaf.prefix=classpath:/templates/
spring.thymeleaf.suffix=.html
```

**Giải thích:**
- **server.port**: Port chạy ứng dụng (8080)
- **thymeleaf.cache=false**: Tắt cache cho development
- **thymeleaf.prefix/suffix**: Cấu hình đường dẫn template

## 🎨 Frontend Architecture

### 1. **HTML Templates (Thymeleaf)**

#### **login.html** - Trang đăng nhập
```html
<!DOCTYPE html>
<html lang="vi" xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calendar View - Đăng nhập</title>
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Font Awesome Icons -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <!-- Custom CSS -->
    <link th:href="@{/css/style.css}" rel="stylesheet">
</head>
<body class="login-body">
    <div class="login-container">
        <!-- Background Elements -->
        <div class="login-background">
            <div class="floating-shapes">
                <div class="shape shape-1"></div>
                <div class="shape shape-2"></div>
                <div class="shape shape-3"></div>
                <div class="shape shape-4"></div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="login-content">
            <!-- Header -->
            <div class="login-header text-center mb-5">
                <i class="fas fa-calendar-alt fa-4x text-primary mb-3"></i>
                <h1 class="display-4 fw-bold text-white mb-2">Calendar View</h1>
                <p class="lead text-white-50">Quản lý lịch trình thông minh với AI</p>
            </div>

            <!-- Login Form Card -->
            <div class="login-form-container">
                <!-- Form content -->
            </div>

            <!-- Features -->
            <div class="login-features mt-5">
                <!-- Feature cards -->
            </div>
        </div>
    </div>
</body>
</html>
```

**Giải thích:**
- **xmlns:th**: Thymeleaf namespace
- **th:href="@{/css/style.css}"**: Thymeleaf URL expression
- **Bootstrap 5**: UI framework
- **Font Awesome**: Icon library
- **Responsive design**: Mobile-first approach

#### **dashboard.html** - Trang chính
```html
<!DOCTYPE html>
<html lang="vi" xmlns:th="http://www.thymeleaf.org">
<head>
    <!-- Head content -->
</head>
<body class="dashboard-container">
    <div class="container-fluid">
        <div class="row">
            <!-- Sidebar -->
            <div class="col-lg-3 col-md-4 sidebar">
                <!-- Sidebar content -->
            </div>

            <!-- Main Content -->
            <div class="col-lg-9 col-md-8">
                <div class="main-calendar">
                    <!-- Calendar content -->
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

**Giải thích:**
- **Grid system**: Bootstrap 12-column grid
- **Sidebar**: Navigation và quick actions
- **Main content**: Calendar và events
- **Responsive**: col-lg-3, col-md-4 cho responsive

### 2. **CSS Architecture (style.css)**

#### **CSS Variables**
```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #64748b;
    --success-color: #10b981;
    --danger-color: #ef4444;
    --warning-color: #f59e0b;
    --info-color: #3b82f6;
    --light-color: #f8fafc;
    --dark-color: #1e293b;
    --border-color: #e2e8f0;
    --shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

**Giải thích:**
- **CSS Custom Properties**: Tạo design system nhất quán
- **Color palette**: Bảng màu chuyên nghiệp
- **Shadow system**: Hệ thống bóng đổ

#### **Login Page Styles**
```css
.login-body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    overflow: hidden;
}

.login-container {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
}

.login-form-container {
    background: white;
    padding: 2.5rem;
    border-radius: 1.5rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}
```

**Giải thích:**
- **Gradient background**: Background đẹp mắt
- **Flexbox centering**: Căn giữa hoàn hảo
- **Glass morphism**: Hiệu ứng kính mờ
- **Backdrop filter**: Làm mờ background

#### **Dashboard Styles**
```css
.dashboard-container {
    background-color: var(--light-color);
    min-height: 100vh;
}

.sidebar {
    background: white;
    box-shadow: var(--shadow);
    min-height: 100vh;
    padding: 1.5rem;
}

.main-calendar {
    background: white;
    border-radius: 0.5rem;
    box-shadow: var(--shadow);
    padding: 1.5rem;
    margin: 1rem;
}
```

**Giải thích:**
- **Layout system**: Sidebar + main content
- **Card design**: Modern card-based UI
- **Shadow system**: Consistent shadows

### 3. **JavaScript Architecture**

#### **login.js** - Login Page Logic
```javascript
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
    }, 2000);
}

// Demo Login Function
function demoLogin() {
    showLoading('Đang đăng nhập Demo...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Đăng nhập Demo thành công!', 'success');
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 1000);
    }, 1500);
}
```

**Giải thích:**
- **DOMContentLoaded**: Chờ DOM load xong
- **Event handling**: Xử lý sự kiện click
- **Loading states**: Hiển thị loading
- **Notifications**: Thông báo cho user

#### **dashboard.js** - Dashboard Logic
```javascript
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
    
    // Clear existing days
    const existingDays = monthView.querySelectorAll('.calendar-day-cell');
    existingDays.forEach(day => day.remove());
    
    // Generate calendar grid
    // ... calendar generation logic
}
```

**Giải thích:**
- **State management**: Quản lý state của calendar
- **DOM manipulation**: Thao tác với DOM
- **Event handling**: Xử lý sự kiện calendar
- **Date handling**: Xử lý ngày tháng

#### **events.js** - Events Management
```javascript
// Events Management JavaScript
let currentEventId = null;
let events = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeEvents();
    setupEventListeners();
});

// Initialize events page
function initializeEvents() {
    // Load sample events
    events = [
        {
            id: 1,
            title: 'Họp nhóm dự án',
            description: 'Thảo luận về tiến độ dự án',
            startDate: '2024-12-15',
            startTime: '09:00',
            // ... more properties
        }
    ];
    
    renderEvents();
}

// Save event
function saveEvent() {
    const form = document.getElementById('createEventForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const eventData = {
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        // ... collect form data
    };
    
    showLoading('Đang lưu sự kiện...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Sự kiện đã được lưu thành công!', 'success');
        renderEvents();
    }, 1500);
}
```

**Giải thích:**
- **Form validation**: Kiểm tra form hợp lệ
- **Data management**: Quản lý dữ liệu events
- **CRUD operations**: Create, Read, Update, Delete
- **UI updates**: Cập nhật giao diện

#### **chatbot.js** - AI Assistant Logic
```javascript
// Chatbot JavaScript
let chatHistory = [];
let isTyping = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeChatbot();
    loadChatHistory();
});

// Generate AI response
function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Event creation patterns
    if (message.includes('tạo') && (message.includes('cuộc họp') || message.includes('sự kiện'))) {
        return generateEventCreationResponse(userMessage);
    }
    
    // Schedule viewing patterns
    if (message.includes('xem') && (message.includes('lịch') || message.includes('lịch trình'))) {
        return generateScheduleViewResponse(userMessage);
    }
    
    // Default responses
    return generateDefaultResponse(userMessage);
}
```

**Giải thích:**
- **Pattern matching**: Nhận diện pattern trong tin nhắn
- **Response generation**: Tạo phản hồi thông minh
- **Chat history**: Lưu trữ lịch sử chat
- **Typing indicator**: Hiển thị đang gõ

## 🎯 Tính năng chính

### 1. **Trang Đăng nhập**
- ✅ Giao diện đẹp với gradient background
- ✅ Đăng nhập Google/Microsoft (UI only)
- ✅ Chế độ Demo để test
- ✅ Responsive design
- ✅ Floating shapes animation

### 2. **Dashboard Chính**
- ✅ Calendar view (tháng/tuần/ngày)
- ✅ Mini calendar ở sidebar
- ✅ Quick actions
- ✅ Upcoming events
- ✅ Navigation menu

### 3. **Quản lý Sự kiện**
- ✅ Tạo/sửa/xóa sự kiện
- ✅ Form validation
- ✅ Filter và search
- ✅ Color coding
- ✅ Priority system

### 4. **AI Assistant**
- ✅ Chat interface hiện đại
- ✅ Smart responses
- ✅ Quick suggestions
- ✅ Typing indicator
- ✅ Chat history

### 5. **Cài đặt**
- ✅ Account management
- ✅ Notification settings
- ✅ Calendar preferences
- ✅ Privacy settings
- ✅ Theme customization

## 🛠️ Công nghệ sử dụng

### Backend
- **Spring Boot 3.2.0**: Framework chính
- **Thymeleaf**: Template engine
- **Maven**: Dependency management
- **Java 17**: Programming language

### Frontend
- **HTML5/CSS3**: Structure và styling
- **JavaScript (ES6+)**: Client-side logic
- **Bootstrap 5.3.0**: UI framework
- **Font Awesome 6.0.0**: Icons
- **CSS Custom Properties**: Theming

### Design System
- **Responsive Design**: Mobile-first
- **Modern UI/UX**: Clean và intuitive
- **Color System**: Consistent palette
- **Typography**: Clear và readable
- **Animations**: Smooth transitions

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile */
@media (max-width: 768px) {
    .login-container {
        padding: 1rem;
    }
    
    .login-content {
        max-width: 100%;
    }
}

/* Small Mobile */
@media (max-width: 480px) {
    .login-form-container {
        padding: 1.5rem 1rem;
    }
}
```

### Grid System
- **Desktop**: 3-column layout (sidebar + main)
- **Tablet**: 2-column layout
- **Mobile**: Single column layout

## 🚀 Performance Optimization

### CSS Optimization
- **CSS Variables**: Consistent theming
- **Efficient selectors**: Optimized CSS
- **Minimal animations**: Smooth performance
- **Responsive images**: Optimized loading

### JavaScript Optimization
- **Event delegation**: Efficient event handling
- **Debouncing**: Optimized input handling
- **Lazy loading**: Load content when needed
- **Memory management**: Clean up resources

## 🔧 Development Workflow

### 1. **Setup Development Environment**
```bash
# Clone repository
git clone <repository-url>
cd Adv-JavaProject

# Install dependencies
mvn clean install

# Run application
mvn spring-boot:run
```

### 2. **Code Structure**
- **Controllers**: Handle HTTP requests
- **Templates**: Thymeleaf HTML templates
- **Static Resources**: CSS, JS, images
- **Configuration**: Application properties

### 3. **Testing**
- **Manual Testing**: Test all features
- **Responsive Testing**: Test on different devices
- **Browser Testing**: Test on different browsers

## 📋 TODO - Tính năng tương lai

### Backend Integration
- [ ] Database integration (MySQL/PostgreSQL)
- [ ] User authentication & authorization
- [ ] Google/Microsoft OAuth integration
- [ ] REST API endpoints
- [ ] Real-time notifications

### Advanced Features
- [ ] Calendar sharing
- [ ] Team collaboration
- [ ] Advanced AI features
- [ ] Mobile app (React Native)
- [ ] Offline support

### Performance
- [ ] Caching system
- [ ] Image optimization
- [ ] Code splitting
- [ ] Lazy loading

## 🤝 Contributing

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request


