// --- Lógica de la Portada: Big Bang ---
const introTextFragments = document.getElementById('intro-text-fragments');
const videoBg = document.getElementById('video-bg');
const audioControlBtn = document.getElementById('audio-control');
const keywords = ["CREACIÓN", "VISIÓN", "INNOVACIÓN", "FUTURO", "IMPACTO"];

let fragmentInterval;

// Función para mostrar una frase aleatoria.
function showRandomFragment() {
    if (document.querySelector('.active-module').id !== 'home-module') {
        // Detiene los fragmentos si no estamos en el home para ahorrar recursos.
        clearInterval(fragmentInterval);
        fragmentInterval = null; // Resetea la variable.
        return;
    }
    const word = keywords[Math.floor(Math.random() * keywords.length)];
    const fragment = document.createElement('span');
    fragment.textContent = word;
    fragment.style.position = 'absolute';
    fragment.style.top = `${Math.random() * 100}vh`;
    fragment.style.left = `${Math.random() * 100}vw`;
    fragment.style.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    fragment.style.fontSize = `${Math.random() * 3 + 1}rem`;
    fragment.style.opacity = 0;
    introTextFragments.appendChild(fragment);

    gsap.to(fragment, {
        opacity: 1, duration: 0.5, y: -20, onComplete: () => {
            gsap.to(fragment, { opacity: 0, duration: 1.5, delay: 0.5, onComplete: () => fragment.remove() });
        }
    });
}

// Lógica para el control del audio.
audioControlBtn.addEventListener('click', () => {
    const isMuted = videoBg.muted;
    videoBg.muted = !isMuted;
    audioControlBtn.textContent = isMuted ? '🔊' : '🔈';
    audioControlBtn.classList.toggle('audio-on', !isMuted);
    audioControlBtn.classList.toggle('audio-off', isMuted);
});

// --- Lógica de la Sección de Servicios ---
const serviceNodes = document.querySelectorAll('.service-node');
const serviceTitle = document.getElementById('service-title');
const serviceDescription = document.getElementById('service-description');
const serviceFeatures = document.getElementById('service-features');

const servicesData = {
    estrategia: {
        title: "Estrategia Creativa",
        description: "Diseñamos el mapa de tu marca para guiarla al éxito y la relevancia en el mercado actual. Nos centramos en entender tu ADN y transformarlo en una narrativa impactante.",
        features: ["Análisis de mercado", "Posicionamiento de marca", "Planificación de contenido", "Estrategia digital"]
    },
    video: {
        title: "Producción de Video",
        description: "Creamos narrativas visuales que capturan emociones y cuentan historias memorables. Desde cortometrajes a videos publicitarios, cada proyecto es una obra de arte cinematográfica.",
        features: ["Videos corporativos", "Cortometrajes", "Publicidad para redes", "Animación 2D/3D"]
    },
    audio: {
    title: "Desarrollo Web",
    description: "Creamos sitios web modernos, rápidos y adaptativos que transmiten la identidad de tu marca y ofrecen experiencias únicas a los usuarios.",
    features: ["Diseño responsivo", "Front-end interactivo", "Optimización SEO", "Integración con sistemas"]
},

    marketing: {
        title: "Marketing Digital",
        description: "Llevamos tu mensaje a la galaxia digital, creando conexiones que perduran. Optimizamos tu presencia en línea y te ayudamos a construir una comunidad fiel.",
        features: ["Redes sociales", "Email marketing", "SEO avanzado", "Campañas publicitarias"]
    }
};

function displayServiceDetails(service) {
    const data = servicesData[service];
    gsap.to([serviceTitle, serviceDescription, serviceFeatures], {
        opacity: 0, y: -10, duration: 0.3, onComplete: () => {
            serviceTitle.textContent = data.title;
            serviceDescription.textContent = data.description;
            serviceFeatures.innerHTML = data.features.map(feature => `<div class="feature">${feature}</div>`).join('');
            gsap.to([serviceTitle, serviceDescription, serviceFeatures], { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 });
        }
    });
}

serviceNodes.forEach(node => {
    node.addEventListener('click', () => {
        serviceNodes.forEach(n => n.classList.remove('active-node'));
        node.classList.add('active-node');
        const service = node.dataset.service;
        displayServiceDetails(service);
    });
});

// --- Lógica del Formulario de Contacto ---
const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formResponse.style.display = 'block';
            formResponse.textContent = "⚠️ Por favor completa todos los campos.";
            formResponse.style.color = "#FF4444";
            return;
        }

        // 🚨 Reemplaza con tu número de WhatsApp en formato internacional
        const phoneNumber = "573196793174"; // Ejemplo para Colombia sin el '+'

        // Mensaje formateado para WhatsApp
        const whatsappMessage = `👤 Nombre: ${name}\n📧 Correo: ${email}\n💬 Mensaje: ${message}`;
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Abrir WhatsApp
        window.open(whatsappURL, "_blank");

        // Mostrar confirmación
        formResponse.style.display = 'block';
        formResponse.textContent = `✅ ¡Gracias, ${name}! Estamos redirigiéndote a WhatsApp...`;
        formResponse.style.color = "#00FF00";

        // Resetear formulario
        contactForm.reset();

        setTimeout(() => {
            gsap.to(formResponse, { opacity: 0, duration: 1, onComplete: () => {
                formResponse.style.display = 'none';
                formResponse.style.opacity = 1;
            }});
        }, 5000);
    });
}


// Función para animar elementos dentro de un módulo.
function animateModuleElements(selector) {
    // Aseguramos que los elementos sean visibles antes de la animación
    gsap.set(selector, { opacity: 0, y: 20, scale: 0.9 });
    gsap.to(selector, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.5 // Un pequeño retraso para que se vea después de la transición del módulo
    });
}

// --- Lógica de Navegación ---
function initializeNavigation() {
    const modules = document.querySelectorAll('.module');
    const navItems = document.querySelectorAll('.nav-item');
    const backButtons = document.querySelectorAll('.back-button');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.dataset.target;
            const targetModule = document.getElementById(targetId);
            const currentModule = document.querySelector('.active-module');

            if (currentModule && currentModule !== targetModule) {
                gsap.to(currentModule, {
                    opacity: 0, scale: 0.9, duration: 0.5, onComplete: () => {
                        currentModule.classList.remove('active-module');
                        targetModule.classList.add('active-module');
                        gsap.fromTo(targetModule, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1 });

                        // Lógica de animación específica para cada módulo
                        if (targetId === 'team-module') {
                            animateModuleElements('.team-member-card');
                        } else if (targetId === 'portfolio-module') {
                            animateModuleElements('.portfolio-item');
                        } else if (targetId === 'services-module') {
                            const defaultNode = document.querySelector('.service-node.active-node');
                            if (defaultNode) {
                                displayServiceDetails(defaultNode.dataset.service);
                            }
                        }
                    }
                });
            }
        });
    });

    backButtons.forEach(button => {
        button.addEventListener('click', () => {
            const currentModule = document.querySelector('.active-module');
            if (currentModule) {
                gsap.to(currentModule, {
                    opacity: 0, scale: 0.9, duration: 0.5, onComplete: () => {
                        currentModule.classList.remove('active-module');
                        const homeModule = document.getElementById('home-module');
                        homeModule.classList.add('active-module');
                        gsap.fromTo(homeModule, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1 });
                        
                        // Reinicia el intervalo de fragmentos si no está activo
                        if (!fragmentInterval) {
                           fragmentInterval = setInterval(showRandomFragment, 500);
                        }
                    }
                });
            }
        });
    });
}

// Se ejecuta cuando la página ha terminado de cargar.
window.addEventListener('load', () => {
    initializeNavigation();
    displayServiceDetails('estrategia'); // Muestra el servicio por defecto
    fragmentInterval = setInterval(showRandomFragment, 500); // Inicia la animación de la portada
});

// ¡LA LLAVE DE CIERRE EXTRA FUE ELIMINADA DE AQUÍ!