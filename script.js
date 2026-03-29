document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        // Transform hamburger to X visually if wanted, or just simple toggle
    });

    // Close mobile nav when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    });

    // Sticky Header Scroll Effect
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Form Submission Details (Prevent default and mock toast)
    const form = document.getElementById('quote-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // normally we would do an ajax request here or let the form POST
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.8';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your quote request has been sent successfully.');
            form.reset();
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        }, 1200);
    });
});
