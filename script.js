// script.js

// Smooth scrolling effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Interactive elements
const interactiveElements = document.querySelectorAll('.interactive');
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.classList.add('hover');
    });
    element.addEventListener('mouseleave', () => {
        element.classList.remove('hover');
    });
});

// Portfolio functionality
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        // Logic for displaying project details
        const details = item.querySelector('.details');
        details.classList.toggle('visible');
    });
});
