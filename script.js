
document.addEventListener('DOMContentLoaded', () => {
    const generalView = document.getElementById('general-view');
    const detailView = document.getElementById('detail-view');
    const timelineContainer = document.querySelector('.timeline');
    const detailTitle = document.getElementById('detail-title');
    const carouselInner = document.querySelector('.carousel-inner');
    const backBtn = document.getElementById('back-btn');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let currentSection = 0;
    let currentSlide = 0;

    // Generar timeline
    config.sections.forEach((section, index) => {
        const point = document.createElement('div');
        point.classList.add('timeline-point');
        point.innerHTML = `
            <h3>${section.title}</h3>
            <div class="date">${section.date}</div>
        `;
        point.addEventListener('click', () => showDetail(index));
        timelineContainer.appendChild(point);
    });

    function showDetail(index) {
        currentSection = index;
        currentSlide = 0;
        detailTitle.textContent = config.sections[index].title;
        renderCarousel(config.sections[index].items);
        generalView.classList.remove('active');
        detailView.classList.add('active');
        launchHeartConfetti();
    }

    function renderCarousel(items) {
        carouselInner.innerHTML = '';
        items.forEach(item => {
            const slide = document.createElement('div');
            slide.classList.add('carousel-item');
            slide.innerHTML = `
                <img src="${item.photo}" alt="Momento especial">
                <p>${item.text}</p>
            `;
            carouselInner.appendChild(slide);
        });
        updateCarousel();
    }

    function updateCarousel() {
        carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide > 0) ? currentSlide - 1 : config.sections[currentSection].items.length - 1;
        updateCarousel();
        launchBasicConfetti();
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide < config.sections[currentSection].items.length - 1) ? currentSlide + 1 : 0;
        updateCarousel();
        launchBasicConfetti();
    });

    backBtn.addEventListener('click', () => {
        detailView.classList.remove('active');
        generalView.classList.add('active');
    });

    // Partículas de corazones flotantes
    const particlesContainer = document.querySelector('.background-particles');
    const hearts = ['❤️', '💗', '💞', '💓', '💕'];
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 8 + 8) + 's';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particlesContainer.appendChild(particle);
    }
});

// --- Música de fondo ---
const music = document.getElementById('bg-music');
const toggleBtn = document.getElementById('music-toggle');

toggleBtn.addEventListener('click', () => {
    if (music.muted || music.paused) {
        music.muted = false;
        music.play().catch(e => console.log("Autoplay bloqueado, interactúa primero"));
        toggleBtn.textContent = '🎵';
        toggleBtn.classList.add('active');
    } else {
        music.pause();
        toggleBtn.textContent = '🔇';
        toggleBtn.classList.remove('active');
    }
});

// Intenta reproducir en muted al cargar (más probable que funcione)
music.volume = 0.3; // Volumen suave
music.muted = true;
music.play().catch(() => {});

// --- Contador de días juntos ---
function calculateDaysTogether() {
    const startDate = new Date(config.startDate); // ej: "2023-05-15"
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const counter = document.getElementById('days-counter');
    counter.innerHTML = `Juntos desde hace <strong>${diffDays}</strong> días 💕`;
}

// Llama a la función al cargar
calculateDaysTogether();
// Contador hacia el próximo aniversario
function calculateDaysToAnniversary() {
    if (!config.nextAnniversary) return;
    
    const targetDate = new Date(config.nextAnniversary);
    const today = new Date();
    const diffTime = targetDate - today;
    
    if (diffTime <= 0) {
        document.getElementById('anniversary-counter').innerHTML = 
            "¡Hoy es nuestro aniversario! 🥂❤️";
        return;
    }
    
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    document.getElementById('anniversary-counter').innerHTML = 
        `Faltan <strong>${diffDays}</strong> días para nuestro próximo aniversario 💍`;
}

// Llamar a la función
calculateDaysToAnniversary();
// Función para lanzar confeti de corazones
function launchHeartConfetti() {
    confetti({
        particleCount: 80,
        angle: 90,
        spread: 55,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#db7093', '#ffb6c1', '#ff69b4'],
        shapes: ['heart'],
        zIndex: 1000
    });
}

// Función para confeti normal (estrellas, círculos)
function launchBasicConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}
const fullscreenBtn = document.getElementById('fullscreen-btn');

fullscreenBtn.addEventListener('click', () => {
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
    }
    
    // Opcional: entrar directamente al modo slideshow automático
    startSlideshow();
});

// Slideshow automático (cada 6 segundos cambia de sección)
let slideshowInterval = null;

function startSlideshow() {
    let current = 0;
    slideshowInterval = setInterval(() => {
        if (current < config.sections.length) {
            showDetail(current);
            current++;
        } else {
            clearInterval(slideshowInterval);
            // Opcional: salir de fullscreen después de terminar
            if (document.exitFullscreen) document.exitFullscreen();
        }
    }, 6000); // 6 segundos por sección
}
// Función para efecto typewriter
function typeWriter(element, text, speed = 40) {
    element.innerHTML = '';
    let i = 0;
    const interval = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

// Modificar renderCarousel para aplicar el efecto
function renderCarousel(items) {
    carouselInner.innerHTML = '';
    items.forEach(item => {
        const slide = document.createElement('div');
        slide.classList.add('carousel-item');
        
        const img = document.createElement('img');
        img.src = item.photo;
        img.alt = "Momento especial";
        
        const p = document.createElement('p');
        p.classList.add('typewriter-text');
        slide.appendChild(img);
        slide.appendChild(p);
        
        carouselInner.appendChild(slide);
        
        // Aplicar efecto cuando la slide sea visible
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                typeWriter(p, item.text);
                observer.disconnect();
            }
        });
        observer.observe(slide);
    });
    updateCarousel();
}
const welcomeScreen = document.getElementById('welcome-screen');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', () => {
    welcomeScreen.classList.remove('active');
    // Opcional: lanzar confeti al empezar
    launchHeartConfetti();
});


// Luego en script:
document.getElementById('dedication-name').textContent = config.personalDedication?.name || "Mi amor";
document.getElementById('couple-photo').src = config.personalDedication?.photo || "img/inicio.jpeg";