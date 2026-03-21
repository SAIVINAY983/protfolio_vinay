document.addEventListener('DOMContentLoaded', () => {
    // Open CV using JavaScript
    const btns = document.querySelectorAll('.view-cv-trigger');
    const pdfPath = 'assets/cv.pdf';

    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(pdfPath, '_blank');
        });
    });

    // Scroll Spy for Navigation
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (section.getAttribute('id') && scrollPosition >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Typing Animation
    const typingText = document.querySelector('.typing-text');
    const words = ["Full Stack Developer", "Computer Science Engineering Student"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        if (!typingText) return;
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex--);
            typeSpeed = 50;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex++);
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentWord.length + 1) {
            isDeleting = true;
            typeSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    if (typingText) {
        type();
    }

    // Skills Filtering Logic
    const filterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillSections = document.querySelectorAll('.skill-section');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            skillSections.forEach(section => {
                const category = section.getAttribute('data-category');
                
                if (filter === 'all' || category === filter || category === 'all') {
                    section.classList.remove('hidden');
                    setTimeout(() => {
                        section.classList.add('active');
                    }, 100);
                } else {
                    section.classList.add('hidden');
                }
            });
        });
    });

    // Contact Form Validation & Feedback
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            let isValid = true;

            [name, email, message].forEach(input => {
                if (input && !input.value.trim()) {
                    input.classList.add('error');
                    isValid = false;
                } else if (input) {
                    input.classList.remove('error');
                }
            });

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailRegex.test(email.value)) {
                email.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Sent Successfully!';
                    submitBtn.style.background = '#10B981';
                    contactForm.reset();
                    
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                    }, 3000);
                }, 1500);
            }
        });
    }

    // Projects Filtering Logic
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.classList.add('active');
                    }, 100);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleIcon = themeToggle ? themeToggle.querySelector('i') : null;
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        if (themeToggleIcon) themeToggleIcon.className = 'fas fa-sun';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            const isLight = body.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            if (themeToggleIcon) {
                themeToggleIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
            }
        });
    }

    // Reveal Animation on Scroll
    const reveals = document.querySelectorAll('[class*="reveal"]');

    function reveal() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', reveal);
    reveal();

    // Mouse Parallax for Hero Image
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        document.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }

    // Project Modals Data
    const projectData = {
        'grama-vidya': {
            title: 'Grama Vidya - Rural Education',
            image: 'images/projects/grama_vidya.png',
            tags: ['React', 'Node.js', 'MongoDB', 'Express'],
            description: 'A mission-driven MERN stack platform bridging the digital divide for 1,000+ students in underserved areas. Features a dedicated AI Assistant for instant query resolution, multilingual support, and low-bandwidth optimization for 2G networks.',
            features: [
                'AI-Powered Learning Assistant',
                'Multilingual Support (Hindi/English)',
                'Low Bandwidth Optimization',
                'Teacher & Student Dashboards',
                'Resource Sharing Portal'
            ],
            live: 'https://grama-vidya.vercel.app/',
            github: 'https://github.com/SAIVINAY983/Grama-vidya.git'
        },
        'crypto-chatbot': {
            title: 'Cryptocurrency Chatbot',
            image: 'images/projects/crypto_tracker.png',
            tags: ['React', 'Python', 'Tailwind', 'CoinGecko API'],
            description: 'An AI-powered cryptocurrency intelligence hub featuring real-time market tracking for top digital assets. Engineered with automated AI trend analysis to identify market shifts, personalized watchlists, and custom price alerts.',
            features: [
                'Real-time Market Data Tracking',
                'AI-Driven Trend Analysis',
                'Personalized User Watchlists',
                'Custom Price Alerts',
                'Portfolio Performance Metrics'
            ],
            live: 'https://crypto-tracker-git-main-saivinay983s-projects.vercel.app',
            github: 'https://github.com/SAIVINAY983/crypto-pal-oracle-bot'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalDetails = document.getElementById('modal-project-details');
    const projectBtns = document.querySelectorAll('.view-project-btn');
    const closeBtns = document.querySelectorAll('.close-modal');

    function openProjectModal(id) {
        const data = projectData[id];
        if (!data || !projectModal || !modalDetails) return;

        modalDetails.innerHTML = `
            <img src="${data.image}" alt="${data.title}" class="modal-header-img">
            <div style="padding: 20px 40px;">
                <h2 class="modal-title">${data.title}</h2>
                <div class="modal-tags">
                    ${data.tags.map(tag => `<span class="tech-badge">${tag}</span>`).join('')}
                </div>
                <h3 class="modal-section-title"><i class="fas fa-info-circle"></i> Overview</h3>
                <p class="modal-description">${data.description}</p>
                <h3 class="modal-section-title"><i class="fas fa-star"></i> Key Features</h3>
                <ul class="modal-features">
                    ${data.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
                <div class="modal-footer-links">
                    <a href="${data.live}" target="_blank" class="btn btn-primary">Live Demo</a>
                    <a href="${data.github}" target="_blank" class="btn btn-outline">Source Code</a>
                </div>
            </div>
        `;

        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    projectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });

    function closeModal() {
        if (projectModal) projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (closeBtns) {
        closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
    }
    window.addEventListener('click', (e) => {
        if (e.target === projectModal) closeModal();
    });

});