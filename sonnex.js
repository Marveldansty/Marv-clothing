const elements = document.querySelector(
    '.oorWorkImages img, .slide-right img, .slide-down img'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // optional (runs once)
        }
    });
}, {
    threshold: 0.3
});

elements.forEach(el => observer.observe(el));
