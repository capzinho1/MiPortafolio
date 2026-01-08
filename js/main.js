document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. HERO BLUR EFFECT --- */
    const heroImage = document.getElementById('heroImage');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (heroImage && scrollY < window.innerHeight) {
            const newBlur = 3 + (scrollY / 60);
            const newOpacity = 0.5 - (scrollY / 1000); 
            heroImage.style.filter = `blur(${newBlur}px)`;
            heroImage.style.opacity = Math.max(0, newOpacity); 
        }
    });

    /* --- 2. TABS ABOUT ME --- */
    window.switchTab = function(tabName) {
        const tabs = document.querySelectorAll('.tab-btn');
        const contents = document.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => tab.classList.remove('active'));
        contents.forEach(content => content.classList.remove('active'));
        
        document.getElementById(tabName).classList.add('active');
        // Hack para resaltar el botón clickeado si se pasa el evento,
        // o iterar sobre botones si tienen un data-target.
        // Aquí asumimos el evento global o búsqueda:
        const activeBtn = Array.from(tabs).find(btn => btn.getAttribute('onclick').includes(tabName));
        if(activeBtn) activeBtn.classList.add('active');
    }

    /* --- 3. SCROLL SPY & HEADER --- */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const dotItems = document.querySelectorAll('.dot-nav-item');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;

        // Header glass effect
        if (scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');

        // Detect active section
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 300)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) link.classList.add('active');
        });

        dotItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === current) item.classList.add('active');
        });
    });

    /* --- 4. DOT CLICK --- */
    dotItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({ top: targetSection.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });
    /* --- 5. TEXT REVEAL ANIMATION --- */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Solo animar una vez
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Se activa cuando el 15% del elemento es visible
        rootMargin: "0px 0px -50px 0px" // Un pequeño margen para que no se active justo al borde
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- 6. TYPEWRITER EFFECT --- */
    const textToType = "Nicolás Muñoz.";
    const typeWriterElement = document.getElementById('typewriter');
    const typingSpeed = 100; // Velocidad en milisegundos (más bajo = más rápido)
    const startDelay = 1000; // Tiempo de espera antes de empezar (1 segundo)

    let charIndex = 0;

    function typeWriter() {
        if (charIndex < textToType.length) {
            typeWriterElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        }
    }

    // Iniciar el tipeo después del delay
    if (typeWriterElement) {
        setTimeout(typeWriter, startDelay);
    }
    /* --- 7. CONTACT TYPEWRITER (SCROLL TRIGGER) --- */
    const contactText = "próximo proyecto"; // El texto a escribir
    const contactElement = document.getElementById('typewriter-contact');
    let contactIndex = 0;
    let isContactTyping = false; // Para asegurar que solo corra una vez

    function typeContactWriter() {
        if (contactIndex < contactText.length) {
            contactElement.textContent += contactText.charAt(contactIndex);
            contactIndex++;
            setTimeout(typeContactWriter, 100); // Velocidad de tipeo
        }
    }

    // Crear un observador específico para esta sección
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el elemento es visible y no ha empezado a escribir
            if (entry.isIntersecting && !isContactTyping) {
                isContactTyping = true;
                setTimeout(typeContactWriter, 200); // Pequeño retraso al llegar
            }
        });
    }, { threshold: 0.5 }); // Se activa cuando el 50% del título es visible

    if (contactElement) {
        // Observamos el padre (H2) para disparar la animación
        contactObserver.observe(contactElement.parentElement);
    }
});