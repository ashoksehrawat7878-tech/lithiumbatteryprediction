// ============================================
// PARTICLE ANIMATION SYSTEM
// ============================================
class ParticleSystem {
    constructor(container, count = 50) {
        this.container = container;
        this.count = count;
        this.init();
    }

    init() {
        for (let i = 0; i < this.count; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 20) + 's';
        this.container.appendChild(particle);
    }
}

// ============================================
// FORM HANDLING
// ============================================
class PredictionForm {
    constructor(formElement) {
        this.form = formElement;
        if (this.form) {
            this.submitBtn = this.form.querySelector('.btn-submit');
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.setupInputAnimations();
        this.setupValidation();
    }

    handleSubmit(e) {
        if (this.submitBtn) {
            this.submitBtn.classList.add('loading');
            this.submitBtn.disabled = true;
        }
    }

    setupInputAnimations() {
        const inputs = this.form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
            });
        });
    }

    setupValidation() {
        const inputs = this.form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);

        if (input.value === '') {
            input.classList.remove('valid', 'invalid');
            return;
        }

        if (!isNaN(value) && (isNaN(min) || value >= min) && (isNaN(max) || value <= max)) {
            input.classList.add('valid');
            input.classList.remove('invalid');
        } else {
            input.classList.add('invalid');
            input.classList.remove('valid');
        }
    }
}

// ============================================
// RESULT PAGE ANIMATIONS
// ============================================
class ResultAnimation {
    constructor() {
        this.init();
    }

    init() {
        this.animateBatteryLevel();
        this.animateCountUp();
    }

    animateBatteryLevel() {
        const batteryLevel = document.querySelector('.battery-level');
        if (batteryLevel) {
            const targetWidth = batteryLevel.dataset.level || 75;
            setTimeout(() => {
                batteryLevel.style.width = targetWidth + '%';
            }, 500);
        }
    }

    animateCountUp() {
        const resultValue = document.querySelector('.result-value');
        if (resultValue) {
            const target = parseFloat(resultValue.dataset.value);
            if (!isNaN(target)) {
                this.countUp(resultValue, target);
            }
        }
    }

    countUp(element, target, duration = 1500) {
        const start = 0;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * easeProgress;

            element.textContent = current.toFixed(2);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-animate]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                (entries) => this.handleIntersection(entries),
                { threshold: 0.1 }
            );

            this.elements.forEach(el => observer.observe(el));
        }
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }
}

// ============================================
// TYPING ANIMATION
// ============================================
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }

    start() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.start(), this.speed);
        }
    }
}

// ============================================
// MOUSE TRAIL EFFECT (Welcome page)
// ============================================
class MouseTrail {
    constructor() {
        this.coords = { x: 0, y: 0 };
        this.circles = [];
        this.colors = ['#6366f1', '#22d3ee', '#f472b6'];
        
        if (document.body.classList.contains('welcome-page')) {
            this.init();
        }
    }

    init() {
        for (let i = 0; i < 20; i++) {
            const circle = document.createElement('div');
            circle.style.cssText = `
                position: fixed;
                width: ${20 - i * 0.8}px;
                height: ${20 - i * 0.8}px;
                border-radius: 50%;
                background: ${this.colors[i % this.colors.length]};
                pointer-events: none;
                z-index: 9999;
                opacity: ${0.3 - i * 0.015};
                transition: transform 0.1s ease;
            `;
            document.body.appendChild(circle);
            this.circles.push(circle);
        }

        window.addEventListener('mousemove', (e) => {
            this.coords.x = e.clientX;
            this.coords.y = e.clientY;
        });

        this.animate();
    }

    animate() {
        let x = this.coords.x;
        let y = this.coords.y;

        this.circles.forEach((circle, index) => {
            circle.style.left = x - parseFloat(circle.style.width) / 2 + 'px';
            circle.style.top = y - parseFloat(circle.style.height) / 2 + 'px';
            circle.style.transform = `scale(${1 - index * 0.03})`;

            const nextCircle = this.circles[index + 1] || this.circles[0];
            x += (parseFloat(nextCircle.style.left) - x) * 0.35;
            y += (parseFloat(nextCircle.style.top) - y) * 0.35;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// TILT EFFECT FOR CARDS
// ============================================
class TiltEffect {
    constructor(elements) {
        this.elements = document.querySelectorAll(elements);
        this.init();
    }

    init() {
        this.elements.forEach(el => {
            el.addEventListener('mousemove', (e) => this.handleMove(e, el));
            el.addEventListener('mouseleave', (e) => this.handleLeave(e, el));
        });
    }

    handleMove(e, el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    handleLeave(e, el) {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
}

// ============================================
// SMOOTH PAGE TRANSITIONS
// ============================================
class PageTransitions {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href]').forEach(link => {
            if (link.hostname === window.location.hostname && !link.hasAttribute('data-no-transition')) {
                link.addEventListener('click', (e) => this.handleClick(e, link));
            }
        });
    }

    handleClick(e, link) {
        e.preventDefault();
        const href = link.getAttribute('href');
        
        document.body.classList.add('page-exit');
        
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    }
}

// ============================================
// INITIALIZE ON DOM LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particles
    const particleContainer = document.querySelector('.particles');
    if (particleContainer) {
        new ParticleSystem(particleContainer, 40);
    }

    // Initialize form handling
    const form = document.querySelector('.prediction-form');
    if (form) {
        new PredictionForm(form);
    }

    // Initialize result animations
    if (document.querySelector('.result-container')) {
        new ResultAnimation();
    }

    // Initialize scroll animations
    new ScrollAnimations();

    // Initialize tilt effect
    new TiltEffect('.feature-card, .parameter-card');

    // Initialize page transitions
    new PageTransitions();

    // Initialize mouse trail on welcome page
    new MouseTrail();

    // Add page load animation
    document.body.classList.add('page-loaded');
});

// Page exit animation styles
const style = document.createElement('style');
style.textContent = `
    body {
        opacity: 1;
        transition: opacity 0.3s ease;
    }
    body.page-exit {
        opacity: 0;
    }
`;
document.head.appendChild(style);
