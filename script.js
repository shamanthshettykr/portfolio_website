document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME SWITCHER
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark-theme';
    body.className = savedTheme;

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('portfolio-theme', 'light-theme');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('portfolio-theme', 'dark-theme');
        }
    });

    // ==========================================================================
    // HAMBURGER MENU
    // ==========================================================================
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter-text');
    const words = [
        "Aspiring Software Engineer",
        "Backend Developer",
        "Python Specialist",
        "Data Structures Enthusiast",
        "AI/ML Practitioner"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            delay = 50; // faster deletion
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            delay = 120; // normal typing
        }

        // Word finished typing
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            delay = 2000; // hold word on screen
        } 
        // Word finished deleting
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 500; // pause before next word
        }

        setTimeout(type, delay);
    }

    if (typewriterElement) {
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // SCROLL PROGRESS & HEADER SHRINK & ACTIVE NAV SECTION
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');

    function handleScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Update Scroll Progress Bar
        if (docHeight > 0) {
            const pct = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${pct}%`;
        }

        // Shrink Header
        if (scrollTop > 50) {
            header.classList.add('scroll-active');
        } else {
            header.classList.remove('scroll-active');
        }

        // Active Navigation Links Highlighting
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // offset for nav header
            const sectionId = section.getAttribute('id');
            const activeLink = document.querySelector(`.nav-link[href*=${sectionId}]`);

            if (scrollTop > sectionTop && scrollTop <= sectionTop + sectionHeight) {
                if (activeLink) {
                    navLinks.forEach(link => link.classList.remove('active-link'));
                    activeLink.classList.add('active-link');
                }
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    // Initial call to set states
    handleScroll();

    // ==========================================================================
    // SCROLL TRIGGERS & ANIMATIONS (IntersectionObserver)
    // ==========================================================================
    
    // Skill Fill Progress Bars
    const skillsSection = document.getElementById('skills');
    const skillFills = document.querySelectorAll('.skill-fill');
    
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillFills.forEach(fill => {
                    const classList = fill.className;
                    let targetWidth = '0%';
                    if (classList.contains('fill-python')) targetWidth = '90%';
                    else if (classList.contains('fill-c')) targetWidth = '75%';
                    else if (classList.contains('fill-sql')) targetWidth = '80%';
                    else if (classList.contains('fill-django')) targetWidth = '85%';
                    else if (classList.contains('fill-flask')) targetWidth = '80%';
                    else if (classList.contains('fill-web')) targetWidth = '70%';
                    else if (classList.contains('fill-supervised')) targetWidth = '85%';
                    else if (classList.contains('fill-neural')) targetWidth = '80%';
                    else if (classList.contains('fill-preprocessing')) targetWidth = '85%';
                    
                    fill.style.width = targetWidth;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // Number Count-Up Animation
    const countUps = document.querySelectorAll('.count-up');
    
    const countUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'), 10);
                let current = 0;
                const increment = Math.ceil(target / 40); // divide total steps
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = current;
                    }
                }, 25);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    countUps.forEach(counter => countUpObserver.observe(counter));

    // Card Fade-in On Scroll
    const fadeCards = document.querySelectorAll('.card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.05 });

    fadeCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(25px)';
        card.style.transition = 'opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        fadeObserver.observe(card);
    });

    // ==========================================================================
    // PROJECTS GRID FILTER
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state on button
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const filterValue = e.target.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Add scale down animation effect
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8) translateY(15px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================================================
    // CONTACT FORM VALIDATION & SUBMIT (MOCK API CALL)
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate inputs
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const subjectInput = document.getElementById('subject').value.trim();
            const messageInput = document.getElementById('message').value.trim();

            if (!nameInput || !emailInput || !subjectInput || !messageInput) {
                showFeedback('All fields are required.', 'error');
                return;
            }

            // Mock Submission Loading state
            submitBtn.disabled = true;
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = `
                <span class="btn-text">Sending...</span>
                <i class="fa-solid fa-circle-notch spinner btn-icon"></i>
            `;

            // Mock Server Latency (1.5 seconds)
            setTimeout(() => {
                // Success feedback
                showFeedback(`Thank you, ${nameInput}! Your message was sent successfully.`, 'success');
                contactForm.reset();
                
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            }, 1500);
        });
    }

    function showFeedback(message, type) {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback'; // reset
        
        const icon = document.createElement('i');
        if (type === 'success') {
            formFeedback.classList.add('success');
            icon.className = 'fa-solid fa-circle-check';
        } else {
            formFeedback.classList.add('error');
            icon.className = 'fa-solid fa-circle-exclamation';
        }
        
        const textSpan = document.createElement('span');
        textSpan.textContent = message;
        
        formFeedback.appendChild(icon);
        formFeedback.appendChild(textSpan);
        formFeedback.classList.remove('hidden');

        // Hide success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formFeedback.classList.add('hidden');
            }, 5000);
        }
    }

    // ==========================================================================
    // DYNAMIC COPYRIGHT YEAR
    // ==========================================================================
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});
