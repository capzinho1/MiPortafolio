// MAPEO DE ICONOS (Asegúrate de que los archivos existan en images/tech/)
const techIcons = {
    "Next.js": "images/tech/next.png",
    "Next.js 14": "images/tech/next.png",
    "React": "images/tech/React.png",
    "TypeScript": "images/tech/typescript.png",
    "CSS Modules": "images/tech/css.png",
    "Tailwind CSS": "images/tech/Tailwind_CSS_Logo.svg.png",
    "Node.js": "images/tech/nodejs.png",
    "Express": "images/tech/express.png", // Usa nodejs.png si no tienes express
    "Flutter": "images/tech/flutter.png",
    "PostgreSQL": "images/tech/postgresql.png",
    "Python": "images/tech/python.png",
    "Docker": "images/tech/docker.png",
    "Git": "images/tech/git.png",
    "Supabase": "images/tech/supabase.png",
    "Nginx": "images/tech/nginx.png",
    "JWT": "images/tech/jwt.png",
    "OAuth 2.0": "images/tech/Oauth.png",
    "YouTube Data API v3": "images/tech/youtubeapi.png",
    "DeepSeek API": "images/tech/deepSeek.png",
    "Row Level Security": "images/tech/rls.png",
    "Responsive Design": "images/tech/Responsive.png",
    "Web Panel": "images/tech/web-panel.png",
    "Mobile App": "images/tech/mobile-app.png",
    "Project Preview": "images/tech/project-preview.png",
    "OpenStreetMap": "images/tech/openstreetmap.png",
    "autotube": "images/tech/autotube.png",
    "citas": "images/tech/citas.png",
    "georu_app": "images/tech/georu_app.png",
    "georu_landing": "images/tech/georu_landing.png",
    "georu_web": "images/tech/georu_web.png",
    "georu_mobile": "images/tech/georu_mobile.png",
    "georu_dashboard": "images/tech/georu_dashboard.png",
    "georu_reports": "images/tech/georu_reports.png",
    "argos": "images/tech/argos.png",
    "html": "images/tech/html.png",
    "css": "images/tech/css.png",
    "js": "images/tech/js.png",
    "tailwind": "images/tech/tailwind.png",
};

// DATA DE PROYECTOS
const projectsData = {
    "autotube": {
        title: "AutoTubeAI",
        subtitle: "YouTube SEO Optimizer",
        description: "AutoTubeAI es una aplicación web orientada a creadores de contenido que automatiza la optimización y publicación de videos en YouTube mediante inteligencia artificial. El proyecto se enfoca en mejorar el posicionamiento SEO y optimizar el flujo de trabajo de publicación.<br><br>La plataforma genera automáticamente títulos, descripciones y etiquetas optimizadas, permite edición manual y previsualización en tiempo real, e integra autenticación segura con la API de YouTube.",
        tech: ["Next.js", "React", "TypeScript", "CSS Modules", "DeepSeek API", "YouTube Data API v3", "OAuth 2.0"],
        mockupType: "laptop",
        image: "images/projects/autotube.png", // Asegúrate de tener esta imagen
        demoLink: "https://auto-tube-ai.vercel.app/",
        githubLink: "https://github.com/capzinho1/AutoTubeAI.git"
    },
    "citas": {
        title: "Sistema de Gestión de Citas Médicas",
        subtitle: "Administración Clínica Integral",
        description: "Aplicación web full stack para la administración de citas médicas en clínicas y centros de salud. Centraliza la gestión de pacientes, doctores y consultas, con flujos diferenciados por rol y dashboards informativos para el control diario.<br><br>El sistema prioriza la seguridad de la información y la eficiencia operativa mediante autenticación, autorización por roles y políticas de acceso a nivel de base de datos.",
        tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Row Level Security"],
        mockupType: "laptop",
        image: "images/projects/Citas.png",
        demoLink: "https://administrador-de-citas-medicas.vercel.app",
        githubLink: "https://github.com/capzinho1/AdministradorDeCitasMedicas.git"
    },
    "georu_app": {
        title: "GeoRu App",
        subtitle: "Aplicación de Transporte Rural",
        description: "GeoRu es una aplicación móvil y web para el seguimiento de buses rurales en tiempo real, diseñada para mejorar la planificación de viajes y la eficiencia operativa del transporte rural.<br><br>El sistema conecta pasajeros, conductores y administradores mediante gestión de rutas, reportes de usuarios, calificaciones de conductores y un panel administrativo con métricas en tiempo real, considerando entornos de conectividad limitada.",
        tech: ["Node.js", "Express", "Flutter", "Supabase", "PostgreSQL", "JWT", "Docker", "Nginx", "OpenStreetMap"],
        mockupType: "dual", // DUAL MOCKUP
        imageLaptop: "images/projects/georu-web.png", 
        imageMobile: "images/projects/georu-app.jpg",
        demoLink: null,
        githubLink: "https://github.com/capzinho1/TransporteRural.git"
    },
    "georu_landing": {
        title: "GeoRu Landing Page",
        subtitle: "Plataforma Informativa",
        description: "Landing page informativa desarrollada para comunicar el propósito, funcionamiento e impacto social del proyecto GeoRu. Está orientada a usuarios finales, instituciones y evaluadores, presentando de forma clara el problema del transporte rural y la solución propuesta.<br><br>La página destaca la investigación previa, los objetivos del proyecto y el valor social de la aplicación, utilizando un diseño moderno, responsive y enfocado en la experiencia del usuario.",
        tech: ["React", "TypeScript", "CSS Modules", "Responsive Design"],
        mockupType: "laptop",
        image: "images/projects/georu-landing.png",
        demoLink: "https://georu.vercel.app/",
        githubLink: "https://github.com/capzinho1/georu-landing.git"
    },
    "argos": {
        title: "Argos Landing Page",
        subtitle: "Plataforma Informativa",
        description: "Landing page corporativa desarrollada para presentar los servicios de un estudio de defensa penal de alta complejidad. Está orientada a potenciales clientes que requieren respaldo legal inmediato, comunicando seguridad, discreción y profesionalismo desde el primer impacto.<br><br>La página destaca la metodología de trabajo y las áreas de práctica del estudio, utilizando un diseño elegante y minimalista en tonos oscuros para proyectar autoridad. Su estructura responsive prioriza la claridad de la información y el acceso rápido a los canales de contacto seguro.",
        tech: ["html", "js", "CSS Modules", "Responsive Design","tailwind"],
        mockupType: "laptop",
        image: "images/projects/argos.png",
        demoLink: "https://argos-sigma.vercel.app/",
        githubLink: "https://github.com/capzinho1/ArgosRepo.git"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('projectModal');
    const modalBody = document.querySelector('.modal-body');
    const closeBtn = document.querySelector('.close-modal');
    const cards = document.querySelectorAll('.project-card');

    // Función para generar iconos o texto
    function getTechBadges(techList) {
        return techList.map(tech => {
            let iconPath = null;
            // Buscar coincidencia exacta o parcial
            for (const [key, path] of Object.entries(techIcons)) {
                if (tech.includes(key)) {
                    iconPath = path;
                    break;
                }
            }

            if (iconPath) {
                return `
                    <div class="tech-icon-wrapper">
                        <img src="${iconPath}" alt="${tech}" class="tech-icon-img">
                        <span class="tech-icon-name">${tech}</span>
                    </div>
                `;
            } else {
                return `<span class="tech-tag-text">${tech}</span>`;
            }
        }).join('');
    }

    // Función para generar Mockup HTML
    function getMockupHTML(data) {
        if (data.mockupType === 'dual') {
            return `
                <div class="dual-mockup-container">
                    <div class="laptop-frame dual-laptop">
                        <div class="laptop-screen">
                            <img src="${data.imageLaptop}" class="mockup-img" onerror="this.src='https://placehold.co/800x450/101010/FFF?text=Web+Panel'">
                        </div>
                    </div>
                    <div class="dual-mobile">
                        <div class="mobile-screen">
                            <img src="${data.imageMobile}" class="mockup-img" onerror="this.src='https://placehold.co/300x600/101010/FFF?text=Mobile+App'">
                        </div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="laptop-frame">
                    <div class="laptop-screen">
                        <img src="${data.image}" class="mockup-img" onerror="this.src='https://placehold.co/800x450/101010/FFF?text=Project+Preview'">
                    </div>
                </div>
            `;
        }
    }

    // Click Event
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            const data = projectsData[id];
            if (!data) return;

            modalBody.innerHTML = `
                <div class="modal-grid">
                    <div class="modal-visuals">
                        ${getMockupHTML(data)}
                    </div>
                    <div class="modal-info">
                        <h2 class="modal-title">${data.title}</h2>
                        <p class="modal-subtitle">${data.subtitle}</p>
                        
                        <div class="tech-stack-title">Descripción</div>
                        <p class="modal-desc">${data.description}</p>
                        
                        <div class="tech-stack-title">Stack Tecnológico</div>
                        <div class="modal-techs">
                            ${getTechBadges(data.tech)}
                        </div>

                        <div style="margin-top: auto; display: flex; gap: 15px;">
                            ${data.demoLink ? `<a href="${data.demoLink}" target="_blank" class="view-btn">Ver Demo</a>` : ''}
                            
                            ${data.githubLink ? `<a href="${data.githubLink}" target="_blank" class="view-btn" style="background:transparent;">Código</a>` : ''}
                        </div>
                    </div>
                </div>
            `;
            
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('show'), 10);
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});