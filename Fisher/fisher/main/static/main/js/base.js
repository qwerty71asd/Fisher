// Открытие/закрытие мобильного меню
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const btn = document.querySelector('.mobile-menu-btn');

    if (mobileNav.style.display === 'grid') {
        mobileNav.style.display = 'none';
        btn.textContent = '☰';
    } else {
        mobileNav.style.display = 'grid';
        btn.textContent = '✕';
    }
}

// Скролл наверх (логотип в футере)
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Анимации появления при скролле
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Закрытие мобильного меню при клике на ссылки
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobileNav').style.display = 'none';
        document.querySelector('.mobile-menu-btn').textContent = '☰';
    });
});

// Закрытие мобильного меню при клике вне его
document.addEventListener('click', (e) => {
    const mobileNav = document.getElementById('mobileNav');
    const btn = document.querySelector('.mobile-menu-btn');

    if (!mobileNav.contains(e.target) && !btn.contains(e.target)) {
        mobileNav.style.display = 'none';
        btn.textContent = '☰';
    }
});

// Плавный скролл по якорным ссылкам
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Инициализация общих функций
document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
});
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Пропускаем ссылки, которые ведут просто на "#"
            if (href === '#') return;

            // Проверяем, что элемент существует на странице
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();

                // Плавная прокрутка к элементу
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Обновляем URL без перезагрузки страницы
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();

    // Остальной существующий код для мобильного меню...
    function toggleMobileMenu() {
        const mobileNav = document.getElementById('mobileNav');
        if (mobileNav) {
            mobileNav.style.display = mobileNav.style.display === 'grid' ? 'none' : 'grid';
        }
    }

    // Закрытие мобильного меню при клике на ссылку
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            const mobileNav = document.getElementById('mobileNav');
            if (mobileNav) {
                mobileNav.style.display = 'none';
            }
        });
    });

    // Функция для прокрутки к верху страницы
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
});