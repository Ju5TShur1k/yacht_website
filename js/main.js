// Функционал модального окна и форм
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('consultationModal');
    const consultationBtn = document.querySelector('.hero .cta-button');
    const contactBtn = document.querySelector('.contacts .cta-button');
    const closeBtn = document.querySelector('.close');
    const form = document.getElementById('consultationForm');
    const successMessage = document.createElement('div');
    
    successMessage.className = 'success-message';
    successMessage.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
    form.parentNode.insertBefore(successMessage, form.nextSibling);

    // Открытие модального окна
    function openModal() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Закрытие модального окна
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Обработчики для кнопок
    consultationBtn.addEventListener('click', openModal);
    contactBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    // Закрытие при клике вне окна
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Обработка формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Собираем данные формы
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };

        // Здесь будет отправка на сервер
        // Покажем успешное сообщение
        form.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Через 3 секунды закрываем модальное окно
        setTimeout(() => {
            closeModal();
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
        }, 3000);
        
        // В реальном проекте здесь будет AJAX-запрос
        console.log('Данные формы:', data);
        // fetch('/send-consultation', { method: 'POST', body: JSON.stringify(data) })
    });
    
    // Анимации при скролле
    function checkVisibility() {
        const elements = document.querySelectorAll('.service-item, .contact-item, .guarantee');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }

    window.addEventListener('load', checkVisibility);
    window.addEventListener('scroll', checkVisibility);

    // Плавная прокрутка
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Инициализация каруселей
    initCarousels();
});

// Функции для управления каруселью
function initCarousels() {
    // Инициализируем все карусели (добавьте 'tow' в массив)
    const categories = ['tents', 'upholstery', 'other', 'tow'];
    
    categories.forEach(category => {
        const carousel = document.getElementById(`carousel-${category}`);
        const dotsContainer = document.getElementById(`dots-${category}`);
        const slides = carousel.querySelectorAll('.carousel-slide');
        
        // Создаем точки навигации
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
            dot.onclick = () => goToSlide(category, index);
            dotsContainer.appendChild(dot);
        });
    });
}

function nextSlide(category) {
    const carousel = document.getElementById(`carousel-${category}`);
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll(`#dots-${category} .carousel-dot`);
    
    let currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    let nextIndex = (currentIndex + 1) % slides.length;
    
    goToSlide(category, nextIndex);
}

function prevSlide(category) {
    const carousel = document.getElementById(`carousel-${category}`);
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll(`#dots-${category} .carousel-dot`);
    
    let currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    let prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    
    goToSlide(category, prevIndex);
}

function goToSlide(category, index) {
    const carousel = document.getElementById(`carousel-${category}`);
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll(`#dots-${category} .carousel-dot`);
    
    // Убираем активный класс у всех слайдов и точек
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Добавляем активный класс текущему слайду и точке
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

// Автоперелистывание (опционально)
function startAutoSlide() {
    setInterval(() => {
        const categories = ['tents', 'upholstery', 'other', 'tow'];
        categories.forEach(category => {
            nextSlide(category);
        });
    }, 5000); // Меняем слайд каждые 5 секунд
}

// FAQ функционал
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        item.classList.toggle('active');
    });
});

// Плавная прокрутка к контактам
function scrollToContacts() {
    const contactsSection = document.getElementById('contacts');
    if (contactsSection) {
        contactsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Запуск автоперелистывания (раскомментируйте если нужно)
// document.addEventListener('DOMContentLoaded', function() {
//     startAutoSlide();
// });