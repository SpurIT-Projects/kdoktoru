// Основной JavaScript для стоматологической клиники "Доктор Рядом"

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех компонентов
    initScrollToTop();
    initSmoothScroll();
    initMobileMenu();
    initFormHandlers();
    initAnimations();
});

// Кнопка "Вверх"
function initScrollToTop() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        // Показать/скрыть кнопку при скролле
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        // Плавный скролл вверх при клике
        scrollToTopBtn.addEventListener('click', function() {
            scrollToTop();
        });
    }
}

// Функция плавного скролла вверх
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Плавный скролл для якорных ссылок
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Учитываем высоту header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Мобильное меню
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Закрыть меню при клике на ссылку
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Обработчики форм
function initFormHandlers() {
    const contactForm = document.querySelector('.contact-form form');
    const callbackForms = document.querySelectorAll('.callback-form');
    
    // Основная форма обратной связи
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this, 'Заявка с формы обратной связи');
        });
    }
    
    // Формы заказа обратного звонка
    callbackForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this, 'Заказ обратного звонка');
        });
    });
}

// Обработка отправки форм
function handleFormSubmit(form, formType) {
    const formData = new FormData(form);
    const data = {};
    
    // Собираем данные формы
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Валидация
    if (!validateForm(data)) {
        return;
    }
    
    // Показать индикатор загрузки
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправляется...';
    submitBtn.disabled = true;
    
    // Симуляция отправки (замените на реальный API)
    setTimeout(() => {
        showSuccessMessage();
        form.reset();
        
        // Восстановить кнопку
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
    
    // Здесь должна быть реальная отправка данных
    console.log(`${formType}:`, data);
}

// Валидация форм
function validateForm(data) {
    let isValid = true;
    
    // Проверка телефона
    if (data.phone) {
        const phoneRegex = /^[\+]?3?[\s]?8?[\s]?\(?0\d{2}?\)?[\s]?\d{3}[\s|-]?\d{2}[\s|-]?\d{2}$/;
        if (!phoneRegex.test(data.phone)) {
            showErrorMessage('Пожалуйста, введите корректный номер телефона');
            isValid = false;
        }
    }
    
    // Проверка email
    if (data.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showErrorMessage('Пожалуйста, введите корректный email');
            isValid = false;
        }
    }
    
    // Проверка имени
    if (data.name && data.name.trim().length < 2) {
        showErrorMessage('Пожалуйста, введите ваше имя');
        isValid = false;
    }
    
    return isValid;
}

// Показать сообщение об успехе
function showSuccessMessage() {
    showNotification('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.', 'success');
}

// Показать сообщение об ошибке
function showErrorMessage(message) {
    showNotification(message, 'error');
}

// Показать уведомление
function showNotification(message, type = 'info') {
    // Создать элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Добавить стили для уведомлений (если еще не добавлены)
    addNotificationStyles();
    
    // Добавить в DOM
    document.body.appendChild(notification);
    
    // Показать уведомление
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Автоматически скрыть через 5 секунд
    const autoHide = setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Закрыть по клику на кнопку
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoHide);
        hideNotification(notification);
    });
}

// Скрыть уведомление
function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Добавить стили для уведомлений
function addNotificationStyles() {
    if (document.querySelector('#notification-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'notification-styles';
    styles.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            max-width: 400px;
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        }
        
        .notification.show {
            opacity: 1;
            transform: translateX(0);
        }
        
        .notification-content {
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }
        
        .notification-success .notification-content {
            background-color: #10b981;
            color: white;
        }
        
        .notification-error .notification-content {
            background-color: #ef4444;
            color: white;
        }
        
        .notification-info .notification-content {
            background-color: #3b82f6;
            color: white;
        }
        
        .notification-message {
            flex: 1;
            font-weight: 500;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0.8;
            transition: opacity 0.2s;
        }
        
        .notification-close:hover {
            opacity: 1;
        }
        
        @media (max-width: 768px) {
            .notification {
                left: 20px;
                right: 20px;
                max-width: none;
                transform: translateY(-100%);
            }
            
            .notification.show {
                transform: translateY(0);
            }
        }
    `;
    
    document.head.appendChild(styles);
}

// Анимации при скролле
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);
    
    // Наблюдать за элементами для анимации
    const animatedElements = document.querySelectorAll('.card, .service-card, .advantage-item, .testimonial-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Утилиты для работы с телефонными номерами
function formatPhone(phone) {
    // Убираем все кроме цифр
    const cleaned = phone.replace(/\D/g, '');
    
    // Форматируем белорусский номер
    if (cleaned.startsWith('375')) {
        const match = cleaned.match(/^(375)(\d{2})(\d{3})(\d{2})(\d{2})$/);
        if (match) {
            return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`;
        }
    }
    
    return phone;
}

// Маска для поля телефона
function initPhoneMask() {
    const phoneInputs = document.querySelectorAll('input[type="tel"], input[name="phone"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.startsWith('375')) {
                value = value.substring(3);
            }
            
            let formattedValue = '+375 ';
            
            if (value.length > 0) {
                formattedValue += '(' + value.substring(0, 2);
            }
            if (value.length > 2) {
                formattedValue += ') ' + value.substring(2, 5);
            }
            if (value.length > 5) {
                formattedValue += '-' + value.substring(5, 7);
            }
            if (value.length > 7) {
                formattedValue += '-' + value.substring(7, 9);
            }
            
            e.target.value = formattedValue;
        });
    });
}

// Инициализация маски телефона при загрузке
document.addEventListener('DOMContentLoaded', initPhoneMask);