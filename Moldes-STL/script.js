// Performance Optimized Background Animation
let PARTICLE_NUM = 300; // Slightly reduced for performance
let PARTICLE_BASE_RADIUS = 0.5;
let FL = 500;
let DEFAULT_SPEED = 2;
let BOOST_SPEED = 15;

let canvas, context;
let canvasWidth, canvasHeight;
let centerX, centerY;
let mouseX, mouseY;
let speed = DEFAULT_SPEED;
let targetSpeed = DEFAULT_SPEED;
let particles = [];
let rafId;

function initBackground() {
    canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const resize = () => {
        canvasWidth = canvas.width = window.innerWidth;
        canvasHeight = canvas.height = window.innerHeight;
        centerX = canvasWidth * 0.5;
        centerY = canvasHeight * 0.5;
        context = canvas.getContext('2d', { alpha: false }); // Optimization for static backgrounds
        context.fillStyle = 'rgba(255, 255, 255, 0.8)';
    };

    window.addEventListener('resize', () => {
        cancelAnimationFrame(rafId);
        resize();
        requestAnimationFrame(loop);
    }, { passive: true });
    
    resize();

    mouseX = centerX;
    mouseY = centerY;

    for (let i = 0; i < PARTICLE_NUM; i++) {
        particles[i] = randomizeParticle(new Particle());
        particles[i].z -= 500 * Math.random();
    }

    // Passive mouse move for better scroll performance
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }, { passive: true });

    document.addEventListener('mousedown', () => targetSpeed = BOOST_SPEED, { passive: true });
    document.addEventListener('mouseup', () => targetSpeed = DEFAULT_SPEED, { passive: true });

    requestAnimationFrame(loop);
}

function loop() {
    if (!context) return;
    
    // Efficient clearing
    context.fillStyle = '#07070a';
    context.fillRect(0, 0, canvasWidth, canvasHeight);

    speed += (targetSpeed - speed) * 0.05; // Slightly faster transition

    context.beginPath();
    context.fillStyle = 'rgba(255, 255, 255, 0.6)';

    for (let i = 0; i < PARTICLE_NUM; i++) {
        let p = particles[i];
        p.pastZ = p.z;
        p.z -= speed;

        if (p.z <= 0) {
            randomizeParticle(p);
            continue;
        }

        let cx = centerX - (mouseX - centerX) * 0.5;
        let cy = centerY - (mouseY - centerY) * 0.5;
        let rx = p.x - cx;
        let ry = p.y - cy;

        let f = FL / p.z;
        let x = cx + rx * f;
        let y = cy + ry * f;
        let r = PARTICLE_BASE_RADIUS * f;

        let pf = FL / p.pastZ;
        let px = cx + rx * pf;
        let py = cy + ry * pf;

        // Simplified line drawing for better performance
        context.moveTo(px, py);
        context.lineTo(x, y);
    }
    context.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    context.stroke();
    
    rafId = requestAnimationFrame(loop);
}

function randomizeParticle(p) {
    p.x = Math.random() * canvasWidth;
    p.y = Math.random() * canvasHeight;
    p.z = Math.random() * 1500 + 500;
    return p;
}

function Particle(x, y, z) {
    this.x = x || 0;
    this.y = y || 0;
    this.z = z || 0;
    this.pastZ = 0;
}

// Optimization: Run code when DOM is ready, but before full load
document.addEventListener('DOMContentLoaded', () => {
    initBackground();

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    // Carousel with dynamic loading
    const carouselTopImages = ['img 1.webp', 'img 2.webp', 'img 3.webp', 'img 4.webp', 'img 5.webp', 'img 6.webp', 'img 7.webp', 'img 8.webp', 'img 9.webp', 'img 10.webp', 'img 11.webp'];
    const carouselBottomImages = ['img 12.webp', 'img 13.webp', 'img 14.webp', 'img 15.webp', 'img16.webp', 'img17.webp', 'img 18.webp', 'img 19.webp', 'img 20.webp', 'img 21.webp', 'img 22.webp'];

    const generateCarouselItems = (images) => {
        const doubled = [...images, ...images];
        return doubled.map(src => `<div class="carousel-item"><img src="${src}" alt="Molde 3D" loading="lazy"></div>`).join('');
    };

    const trackTop = document.getElementById('carousel-track-top');
    const trackBottom = document.getElementById('carousel-track-bottom');
    if(trackTop) trackTop.innerHTML = generateCarouselItems(carouselTopImages);
    if(trackBottom) trackBottom.innerHTML = generateCarouselItems(carouselBottomImages);

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // Counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.counter').forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    let current = 0;
                    const increment = target / 40;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = '+' + Math.ceil(current).toLocaleString('pt-BR');
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = '+' + target.toLocaleString('pt-BR');
                        }
                    };
                    updateCounter();
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const numbersSection = document.querySelector('.numbers-section');
    if (numbersSection) counterObserver.observe(numbersSection);

    // UPSELL Logic
    const basicBtn = document.getElementById('basic-plan-btn');
    const overlay = document.getElementById('upsell-overlay');
    const BASIC_URL = 'https://ggcheckout.app/checkout/v2/xxa3p95QcDHKWuCWkqOF';

    const closeAndGoBasic = () => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        window.open(BASIC_URL, '_blank');
    };

    if (basicBtn) basicBtn.addEventListener('click', (e) => {
        e.preventDefault();
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    if (document.getElementById('upsell-close')) document.getElementById('upsell-close').addEventListener('click', closeAndGoBasic);
    if (document.getElementById('upsell-skip')) document.getElementById('upsell-skip').addEventListener('click', closeAndGoBasic);
    if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) closeAndGoBasic(); });
});
