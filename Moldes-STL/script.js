// 3D Particles Animation Background
var PARTICLE_NUM = 400;
var PARTICLE_BASE_RADIUS = 0.5;
var FL = 500;
var DEFAULT_SPEED = 2;
var BOOST_SPEED = 15;

var canvas;
var canvasWidth, canvasHeight;
var context;
var centerX, centerY;
var mouseX, mouseY;
var speed = DEFAULT_SPEED;
var targetSpeed = DEFAULT_SPEED;
var particles = [];

window.addEventListener('load', function() {
    canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    var resize = function() {
        canvasWidth  = canvas.width = window.innerWidth;
        canvasHeight = canvas.height = window.innerHeight;
        centerX = canvasWidth * 0.5;
        centerY = canvasHeight * 0.5;
        context = canvas.getContext('2d');
        context.fillStyle = 'rgba(255, 255, 255, 0.8)';
    };

    window.addEventListener('resize', resize);
    resize();

    mouseX = centerX;
    mouseY = centerY;

    for (var i = 0, p; i < PARTICLE_NUM; i++) {
        particles[i] = randomizeParticle(new Particle());
        particles[i].z -= 500 * Math.random();
    }

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }, false);

    document.addEventListener('mousedown', function(e) {
        targetSpeed = BOOST_SPEED;
    }, false);

    document.addEventListener('mouseup', function(d) {
        targetSpeed = DEFAULT_SPEED;
    }, false);

    setInterval(loop, 1000 / 60);
}, false);

function loop() {
    if (!context) return;
    context.save();
    // Dark background matching the page
    context.fillStyle = 'rgba(7, 7, 10, 1)'; 
    context.fillRect(0, 0, canvasWidth, canvasHeight);
    context.restore();

    speed += (targetSpeed - speed) * 0.01;

    var p;
    var cx, cy;
    var rx, ry;
    var f, x, y, r;
    var pf, px, py, pr;
    var a, a1, a2;

    var halfPi = Math.PI * 0.5;
    var atan2  = Math.atan2;
    var cos    = Math.cos;
    var sin    = Math.sin;

    context.beginPath();
    for (var i = 0; i < PARTICLE_NUM; i++) {
        p = particles[i];

        p.pastZ = p.z;
        p.z -= speed;

        if (p.z <= 0) {
            randomizeParticle(p);
            continue;
        }

        cx = centerX - (mouseX - centerX) * 1.25;
        cy = centerY - (mouseY - centerY) * 1.25;

        rx = p.x - cx;
        ry = p.y - cy;

        f = FL / p.z;
        x = cx + rx * f;
        y = cy + ry * f;
        r = PARTICLE_BASE_RADIUS * f;

        pf = FL / p.pastZ;
        px = cx + rx * pf;
        py = cy + ry * pf;
        pr = PARTICLE_BASE_RADIUS * pf;

        a  = atan2(py - y, px - x);
        a1 = a + halfPi;
        a2 = a - halfPi;

        context.moveTo(px + pr * cos(a1), py + pr * sin(a1));
        context.arc(px, py, pr, a1, a2, true);
        context.lineTo(x + r * cos(a2), y + r * sin(a2));
        context.arc(x, y, r, a2, a1, true);
        context.closePath();
    }
    context.fill();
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

document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    // Apply the observer to all elements with the .scroll-reveal class
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Populate the continuous carousel with local images
    const carouselTopImages = [
        'img 1.webp', 'img 2.webp', 'img 3.webp', 'img 4.webp', 'img 5.webp',
        'img 6.webp', 'img 7.webp', 'img 8.webp', 'img 9.webp', 'img 10.webp', 'img 11.webp'
    ];
    
    const carouselBottomImages = [
        'img 12.webp', 'img 13.webp', 'img 14.webp', 'img 15.webp', 'img16.webp',
        'img17.webp', 'img 18.webp', 'img 19.webp', 'img 20.webp', 'img 21.webp', 'img 22.webp'
    ];

    const generateCarouselItems = (images) => {
        // Double the array to ensure smooth infinite scroll
        const doubled = [...images, ...images];
        return doubled.map(src => `
            <div class="carousel-item">
                <img src="${src}" alt="Molde 3D Impresso">
            </div>
        `).join('');
    };

    const trackTop = document.getElementById('carousel-track-top');
    const trackBottom = document.getElementById('carousel-track-bottom');

    if(trackTop) trackTop.innerHTML = generateCarouselItems(carouselTopImages);
    if(trackBottom) trackBottom.innerHTML = generateCarouselItems(carouselBottomImages);

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(faq => faq.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // Number Counters Animation
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    let current = 0;
                    const increment = target / 40; // Adjust speed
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
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const numbersSection = document.querySelector('.numbers-section');
    if (numbersSection) {
        counterObserver.observe(numbersSection);
    }

    // ===== POP-UP UPSELL =====
    const basicBtn = document.getElementById('basic-plan-btn');
    const overlay  = document.getElementById('upsell-overlay');
    const closeBtn = document.getElementById('upsell-close');
    const skipBtn  = document.getElementById('upsell-skip');

    const BASIC_URL  = 'https://ggcheckout.app/checkout/v2/xxa3p95QcDHKWuCWkqOF';

    function openUpsell(e) {
        e.preventDefault();
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeAndGoBasic() {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        window.open(BASIC_URL, '_blank');
    }

    function closeOnly() {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }

    if (basicBtn) basicBtn.addEventListener('click', openUpsell);

    // Botão X: fecha e vai para checkout básico
    if (closeBtn) closeBtn.addEventListener('click', closeAndGoBasic);

    // "Não, prefiro o plano básico": fecha e vai para checkout básico
    if (skipBtn) skipBtn.addEventListener('click', closeAndGoBasic);

    // Clicar fora do modal: fecha e vai para checkout básico
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) closeAndGoBasic();
        });
    }
});
