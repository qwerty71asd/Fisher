function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.style.display = mobileNav.style.display === 'grid' ? 'none' : 'grid';
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Здесь будет логика регистрации
    console.log('Registration attempt:', { name, email, phone, password, confirmPassword });
    
    // Временный редирект для демонстрации
    window.location.href = "{% url 'login' %}";
}