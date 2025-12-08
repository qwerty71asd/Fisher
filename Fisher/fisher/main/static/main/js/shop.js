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

        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        document.querySelectorAll('.category-btn').forEach(button => {
            button.addEventListener('click', function() {
                document.querySelectorAll('.category-btn').forEach(btn => {
                    btn.classList.remove('active');
                });

                this.classList.add('active');

            });
        });

        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('mobileNav').style.display = 'none';
                document.querySelector('.mobile-menu-btn').textContent = '☰';
            });
        });

        document.addEventListener('click', (e) => {
            const mobileNav = document.getElementById('mobileNav');
            const btn = document.querySelector('.mobile-menu-btn');

            if (mobileNav && !mobileNav.contains(e.target) && !btn.contains(e.target)) {
                mobileNav.style.display = 'none';
                btn.textContent = '☰';
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
        });