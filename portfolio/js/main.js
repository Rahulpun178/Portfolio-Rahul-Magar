(function() {
    'use strict';

    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    
    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            primaryNav.classList.toggle('active');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        const navLinks = primaryNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                primaryNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    const header = document.querySelector('.site-header');
    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({ preventScroll: true });
            }
        });
    });

    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            clearErrors();
            let isValid = true;
            
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            }
            
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'Please enter your email address');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            const service = document.getElementById('service');
            if (!service.value) {
                showError(service, 'Please select a service');
                isValid = false;
            }
            
            const message = document.getElementById('message');
            if (!message.value.trim()) {
                showError(message, 'Please enter a message');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError(message, 'Message must be at least 10 characters');
                isValid = false;
            }
            
            if (isValid) {
                const successDiv = document.getElementById('form-success');
                successDiv.style.display = 'block';
                contactForm.reset();
                
                setTimeout(() => {
                    successDiv.style.display = 'none';
                }, 5000);
                
                successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                const errorElement = document.getElementById(this.id + '-error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
                this.removeAttribute('aria-invalid');
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        let errorMessage = '';
        
        switch(field.id) {
            case 'name':
                if (!value) errorMessage = 'Please enter your name';
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) errorMessage = 'Please enter your email address';
                else if (!emailRegex.test(value)) errorMessage = 'Please enter a valid email address';
                break;
            case 'service':
                if (!field.value) errorMessage = 'Please select a service';
                break;
            case 'message':
                if (!value) errorMessage = 'Please enter a message';
                else if (value.length < 10) errorMessage = 'Message must be at least 10 characters';
                break;
        }
        
        if (errorMessage) {
            showError(field, errorMessage);
        }
    }

    function showError(field, message) {
        const errorElement = document.getElementById(field.id + '-error');
        if (errorElement) {
            errorElement.textContent = message;
        }
        field.setAttribute('aria-invalid', 'true');
        field.focus();
    }

    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(el => el.textContent = '');
        
        const inputs = document.querySelectorAll('[aria-invalid="true"]');
        inputs.forEach(input => input.removeAttribute('aria-invalid'));
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-card, .project-card, .value-card, .timeline-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && primaryNav && primaryNav.classList.contains('active')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            primaryNav.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.focus();
        }
    });

})();
