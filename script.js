document.addEventListener('DOMContentLoaded', () => {
    // Mouse tracking for tactical background
    const trackMouse = (e) => {
        const x = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const y = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        document.body.style.setProperty('--mouse-x', (x / window.innerWidth * 100) + '%');
        document.body.style.setProperty('--mouse-y', (y / window.innerHeight * 100) + '%');
    };
    document.addEventListener('mousemove', trackMouse);
    document.addEventListener('touchmove', trackMouse);

    // Dropdown toggle click handling (stays open when moving mouse down)
    document.addEventListener('click', function(e) {
        const dropdown = document.querySelector('.dropdown');
        const content = document.querySelector('.dropdown-content');
        const toggle = document.querySelector('.dropdown-toggle');
        if (!dropdown) return;
        if (toggle && toggle.contains(e.target)) {
            e.preventDefault();
            content.classList.toggle('show');
        } else if (!dropdown.contains(e.target)) {
            content.classList.remove('show');
        }
    });

    // Mobile Hamburger Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.toggle('nav-open');
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('nav-open');
            }
        });
    }
});
