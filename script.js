// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
});

function animCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a, button, .place-card, .food-item, .tip-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '18px';
        cursor.style.height = '18px';
        ring.style.borderColor = 'var(--warm2)';
        ring.style.transform = 'translate(-50%,-50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        ring.style.borderColor = 'var(--warm)';
        ring.style.transform = 'translate(-50%,-50%) scale(1)';
    });
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// SCROLL REVEAL
const revealItems = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});
revealItems.forEach(el => io.observe(el));

// COUNTER ANIMATION
function animateCounter(el, target, suffix) {
    let current = 0;
    const isDecimal = target.toString().includes('.');
    const step = target / 60;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = isDecimal ? current.toFixed(0) + suffix : Math.floor(current) + suffix;
    }, 25);
}

const statNums = document.querySelectorAll('.stat-num');
const statData = [
    ['300', '+'],
    ['3', ''],
    ['48', '°C'],
    ['12', 'M+']
];
let counted = false;
const statsObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
        counted = true;
        statNums.forEach((el, i) => {
            const [num, suf] = statData[i];
            animateCounter(el, parseInt(num), suf);
        });
    }
}, {
    threshold: 0.5
});
if (document.querySelector('.stats')) statsObs.observe(document.querySelector('.stats'));

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id === '#') return;
        e.preventDefault();
        const target = document.querySelector(id);
        if (target) target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});