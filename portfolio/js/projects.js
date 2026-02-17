(function() {
    'use strict';

    const projectsData = [
        {
            id: 1,
            title: "Custom Repair Tracking System",
            description: "A Python-based application for tracking repair jobs, customer information, and inventory. Features automated status updates and reporting dashboard.",
            category: "python",
            tech: ["Python", "SQLite", "Tkinter"],
            image: "assets/images/repair-tracking-project.png",
            github: "#",
            demo: "#"
        },
        {
            id: 2,
            title: "Inventory Management Dashboard",
            description: "Web-based dashboard for real-time inventory tracking, order management, and supplier coordination. Responsive design for mobile and desktop use.",
            category: "web",
            tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
            image: "Dashboard Preview",
            github: "#",
            demo: "#"
        },
        {
            id: 3,
            title: "Diagnostic Automation Scripts",
            description: "Collection of Python scripts for automated device diagnostics, including battery health checks, storage analysis, and system performance testing.",
            category: "automation",
            tech: ["Python", "Bash", "ADB"],
            image: "Script Interface",
            github: "#",
            demo: null
        },
        {
            id: 4,
            title: "Personal Portfolio Website",
            description: "This website - a responsive, accessible portfolio built with semantic HTML5, modern CSS, and vanilla JavaScript. Features dynamic content loading and form validation.",
            category: "web",
            tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
            image: "Website Preview",
            github: "#",
            demo: "#"
        }
    ];

    function loadProjects() {
        const container = document.getElementById('projects-container');
        const errorDiv = document.getElementById('projects-error');
        
        if (!container) return;

        setTimeout(() => {
            try {
                renderProjects(projectsData);
                if (errorDiv) errorDiv.style.display = 'none';
            } catch (error) {
                console.error('Error loading projects:', error);
                if (errorDiv) errorDiv.style.display = 'block';
                container.innerHTML = '';
            }
        }, 800);
    }

    function renderProjects(projects) {
        const container = document.getElementById('projects-container');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <article class="project-card" data-category="${project.category}" data-id="${project.id}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title} screenshot" loading="lazy">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        ${project.github ? `
                            <a href="${project.github}" class="project-link" target="_blank" rel="noopener noreferrer">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                                Code
                            </a>
                        ` : ''}
                        ${project.demo ? `
                            <a href="${project.demo}" class="project-link" target="_blank" rel="noopener noreferrer">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                                Live Demo
                            </a>
                        ` : ''}
                    </div>
                </div>
            </article>
        `).join('');

        if (window.observer) {
            document.querySelectorAll('.project-card').forEach(el => {
                el.classList.add('fade-in');
                window.observer.observe(el);
            });
        }
    }

    function initFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-pressed', 'false');
                });
                this.classList.add('active');
                this.setAttribute('aria-pressed', 'true');

                const filter = this.getAttribute('data-filter');

                projectCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'flex';
                        card.classList.add('fade-in-visible');
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function() {
        loadProjects();
        setTimeout(initFilters, 1000);
    });

    window.loadProjects = loadProjects;

})();
