// Минимальный JavaScript для личного кабинета
console.log('Личный кабинет загружен');

function initModals() {
    const modal = document.getElementById('lessonModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }
}

function showLessonModal(type) {
    const modal = document.getElementById('lessonModal');
    const modalTitle = document.getElementById('modalTitle');
    const lessonTypeGroup = document.getElementById('lessonTypeGroup');
    const lessonTypeInput = document.getElementById('lessonTypeInput');

    if (type === 'online') {
        modalTitle.textContent = 'Запись на онлайн занятие';
        lessonTypeGroup.style.display = 'block';
        if (lessonTypeInput) lessonTypeInput.value = 'online';
    } else {
        modalTitle.textContent = 'Запись на занятие в клубе';
        lessonTypeGroup.style.display = 'none';
        if (lessonTypeInput) lessonTypeInput.value = 'club';
    }

    // Установка минимальной даты
    const dateInput = document.getElementById('lessonDate');
    if (dateInput) {
        const now = new Date();
        const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);
        dateInput.min = localDateTime;
        dateInput.value = '';
    }

    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('lessonModal');
    modal.style.display = 'none';
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav.style.display === 'grid') {
        mobileNav.style.display = 'none';
    } else {
        mobileNav.style.display = 'grid';
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initModals();

    // Закрытие мобильного меню при клике на ссылку
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            const mobileNav = document.getElementById('mobileNav');
            mobileNav.style.display = 'none';
        });
    });
});