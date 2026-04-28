let currentLang = 'zh';

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Toast system
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <span class="material-symbols-outlined" style="color: var(--primary);">auto_awesome</span>
            <span style="font-weight: 700; text-transform: uppercase; font-size: 14px;">${message}</span>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Language Toggle
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    const elements = document.querySelectorAll('[data-en]');
    
    elements.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });
    
    document.getElementById('lang-switch').textContent = currentLang === 'en' ? 'ZH / EN' : 'EN / ZH';
    
    showToast(currentLang === 'en' ? 'Language Switched! ✨' : '語言已切換! ✨');
}

// Cart logic
let cartItems = 0;
function addToCart(itemName) {
    cartItems++;
    document.getElementById('cart-count').textContent = cartItems;
    
    // Animate cart count & icon
    const badge = document.getElementById('cart-count');
    const icon = document.querySelector('.cart-icon');
    
    badge.style.transform = 'scale(1.5)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);
    
    icon.classList.add('bounce');
    setTimeout(() => icon.classList.remove('bounce'), 400);
    
    const translatedName = document.querySelector(`[data-en="${itemName}"]`) ? 
        document.querySelector(`[data-en="${itemName}"]`).getAttribute(`data-${currentLang}`) : itemName;

    showToast(currentLang === 'en' ? `${translatedName} added! Slay! ✨` : `${translatedName} 已加入! 閃耀! ✨`);
}

// Flight Effects Logic
function createCloud() {
    const container = document.getElementById('cloud-container');
    if (!container) return;
    const cloud = document.createElement('div');
    cloud.className = 'cloud';
    const size = Math.random() * 200 + 100;
    cloud.style.width = size + 'px';
    cloud.style.height = size + 'px';
    cloud.style.top = Math.random() * 100 + 'vh';
    cloud.style.opacity = Math.random() * 0.2;
    container.appendChild(cloud);
    setTimeout(() => cloud.remove(), 10000);
}

function createSpeedLine() {
    const container = document.getElementById('speed-lines-container');
    if (!container) return;
    const line = document.createElement('div');
    line.className = 'speed-line';
    line.style.width = (Math.random() * 200 + 50) + 'px';
    line.style.top = Math.random() * 100 + 'vh';
    line.style.left = '100vw';
    container.appendChild(line);
    setTimeout(() => line.remove(), 500);
}

setInterval(createCloud, 1000);
setInterval(createSpeedLine, 100);

// Floating Stickers Logic
const emojis = ['💅', '✨', '🫦', '🦄', '✈️', '☁️', '💎', '💖'];
function createSticker() {
    const container = document.getElementById('sticker-container');
    if (!container) return;
    const sticker = document.createElement('div');
    sticker.className = 'floating-emoji';
    sticker.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    sticker.style.left = Math.random() * 100 + 'vw';
    sticker.style.animationDuration = (Math.random() * 5 + 5) + 's';
    sticker.style.fontSize = (Math.random() * 20 + 20) + 'px';
    
    container.appendChild(sticker);
    
    setTimeout(() => sticker.remove(), 10000);
}

setInterval(createSticker, 2000);

// Parallax Hero Effect
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    
    hero.style.backgroundPosition = `${x}px ${y}px`;
});

console.log("Flop Air Script Initialized. Stay Iconic! ✈️");
