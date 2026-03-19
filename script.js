// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    setupNavigation();
    setupAnimations();
    hideLoading();
    setupForm();
    setupMusic();
});

// Create animated background particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 3 + 3;
        const animationDelay = Math.random() * 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${animationDelay}s`;

        particlesContainer.appendChild(particle);
    }
}

// Setup smooth scrolling navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(navLink => navLink.classList.remove('active'));

            targetSection.classList.add('active');
            this.classList.add('active');

            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Handle CTA button clicks
    const ctaButtons = document.querySelectorAll('.btn[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            const correspondingNavLink = document.querySelector(`[href="#${targetId}"]`);

            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(navLink => navLink.classList.remove('active'));

            targetSection.classList.add('active');
            if (correspondingNavLink) {
                correspondingNavLink.classList.add('active');
            }

            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Setup scroll animations and skill bars
function setupAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');

    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                if (skillsSection.classList.contains('active')) {
                    animateSkillBars();
                }
            }
        });
    });

    observer.observe(skillsSection, { attributes: true });

    function animateSkillBars() {
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            }, index * 200);
        });
    }

    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) scale(1)';
        });
    });
}

// Hide loading screen
function hideLoading() {
    setTimeout(() => {
        const loading = document.getElementById('loading');
        loading.classList.add('hidden');
    }, 1500);
}

// Setup contact form
function setupForm() {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        submitButton.innerHTML = '<span>Sending...</span><span>⏳</span>';
        submitButton.disabled = true;

        setTimeout(() => {
            submitButton.innerHTML = '<span>Message Sent!</span><span>✅</span>';

            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                this.reset();
            }, 2000);
        }, 2000);
    });
}

// Setup background music (plays on first click)
function setupMusic() {
    const audio = document.getElementById('bg-music');
    function playMusic() {
        audio.play();
        document.removeEventListener('click', playMusic);
    }
    document.addEventListener('click', playMusic);
}

// Scroll-based navigation updates
let isScrolling = false;

window.addEventListener('scroll', function() {
    if (!isScrolling) {
        window.requestAnimationFrame(function() {
            updateActiveNavigation();
            isScrolling = false;
        });
        isScrolling = true;
    }
});

function updateActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            sections.forEach(s => s.classList.remove('active'));
            navLinks.forEach(link => link.classList.remove('active'));

            section.classList.add('active');
            const activeNavLink = document.querySelector(`[href="#${sectionId}"]`);
            if (activeNavLink) {
                activeNavLink.classList.add('active');
            }
        }
    });
}

// Mouse parallax effect on particles
document.addEventListener('mousemove', function(e) {
    const cursor = { x: e.clientX, y: e.clientY };
    const particles = document.querySelectorAll('.particle');

    particles.forEach((particle, index) => {
        if (index % 5 === 0) {
            const rect = particle.getBoundingClientRect();
            const particleCenter = {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2
            };

            const distance = Math.sqrt(
                Math.pow(cursor.x - particleCenter.x, 2) +
                Math.pow(cursor.y - particleCenter.y, 2)
            );

            if (distance < 100) {
                const angle = Math.atan2(cursor.y - particleCenter.y, cursor.x - particleCenter.x);
                const force = (100 - distance) / 100;
                const moveX = Math.cos(angle) * force * 10;
                const moveY = Math.sin(angle) * force * 10;

                particle.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
                particle.style.opacity = 0.6;
            } else {
                particle.style.transform = 'translate(0, 0)';
                particle.style.opacity = 0.1;
            }
        }
    });
});

// Keyboard navigation (arrow keys)
document.addEventListener('keydown', function(e) {
    const sectionIds = ['about', 'skills', 'projects', 'contact'];
    const currentActive = document.querySelector('.section.active');
    const currentIndex = sectionIds.indexOf(currentActive.id);

    let nextIndex = currentIndex;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % sectionIds.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIndex = currentIndex === 0 ? sectionIds.length - 1 : currentIndex - 1;
    }

    if (nextIndex !== currentIndex) {
        const targetSection = document.getElementById(sectionIds[nextIndex]);
        const targetNavLink = document.querySelector(`[href="#${sectionIds[nextIndex]}"]`);

        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

        targetSection.classList.add('active');
        targetNavLink.classList.add('active');

        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
});
