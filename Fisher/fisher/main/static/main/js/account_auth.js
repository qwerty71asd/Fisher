document.addEventListener('DOMContentLoaded', function() {
    console.log('Личный кабинет загружен');

    initModals();
});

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

    if (type === 'online') {
        modalTitle.textContent = 'Запись на онлайн занятие';
        lessonTypeGroup.style.display = 'block';
        // Устанавливаем значение hidden поля
        document.querySelector('input[name="lesson_type"]').value = 'online';
    } else {
        modalTitle.textContent = 'Запись на занятие в клубе';
        lessonTypeGroup.style.display = 'none';
        document.querySelector('input[name="lesson_type"]').value = 'club';
    }

    // Установка минимальной даты (текущий день)
    const dateInput = document.getElementById('lessonDate');
    if (dateInput) {
        const now = new Date();
        const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);
        dateInput.min = localDateTime;
        dateInput.value = ''; // Очищаем предыдущее значение
    }

    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('lessonModal');
    modal.style.display = 'none';

    // Очищаем форму
    const form = document.querySelector('#lessonModal form');
    if (form) {
        form.reset();
    }
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav.style.display === 'grid') {
        mobileNav.style.display = 'none';
    } else {
        mobileNav.style.display = 'grid';
    }
}

// Закрытие мобильного меню при клике на ссылку
document.addEventListener('DOMContentLoaded', function() {
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            const mobileNav = document.getElementById('mobileNav');
            mobileNav.style.display = 'none';
        });
    });
});