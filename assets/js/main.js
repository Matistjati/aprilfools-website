// Smooth scroll behavior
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

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe sections for animations
document.querySelectorAll('.section, .prize-card, .rule-item').forEach(el => {
    observer.observe(el);
});

// Easter egg
let easterEgged = false;
document.addEventListener('keydown', (e) => {
    if (e.key === 'a' && e.ctrlKey && !easterEgged) {
        easterEgged = true;
        const eggs = ['🤣', '😏', '🎉', '🃏', '🤡'];
        const logo = document.querySelector('h1');
        if (logo) {
            const egg = eggs[Math.floor(Math.random() * eggs.length)];
            logo.textContent = egg + ' ' + logo.textContent + ' ' + egg;
        }
    }
});
