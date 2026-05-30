// ===================================
// PORTFOLIO WEBSITE - COMPLETE JAVASCRIPT
// ==================================== 

// ===== GLOBAL VARIABLES =====
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');
const scrollToTopBtn = document.getElementById('scrollToTop');
const scrollProgress = document.getElementById('scrollProgress');
const loadingScreen = document.getElementById('loadingScreen');
const particlesContainer = document.getElementById('particlesContainer');
const contactForm = document.getElementById('contactForm');
const typingEffect = document.getElementById('typingEffect');

// ===== TYPING EFFECT =====
const roles = ['Web Developer', 'CSE Student', 'Problem Solver', 'Creative Coder'];
let currentRole = 0;
let currentChar = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = roles[currentRole];
    
    if (!isDeleting && currentChar < currentText.length) {
        typingEffect.textContent += currentText.charAt(currentChar);
        currentChar++;
        setTimeout(typeText, typingSpeed);
    } else if (isDeleting && currentChar > 0) {
        typingEffect.textContent = currentText.substring(0, currentChar - 1);
        currentChar--;
        setTimeout(typeText, 50);
    } else if (currentChar === currentText.length) {
        isDeleting = true;
        setTimeout(typeText, 2000);
    } else if (currentChar === 0 && isDeleting) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
        setTimeout(typeText, 500);
    }
}

// ===== LOADING SCREEN =====
function hideLoadingScreen() {
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.pointerEvents = 'none';
        }, 1500);
    }
}

// ===== PARTICLES BACKGROUND =====
function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 20 + 10 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// ===== HAMBURGER MENU TOGGLE =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== THEME TOGGLE (DARK/LIGHT MODE) =====
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    // Update icon
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    
    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ===== SCROLL TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }

    // Update scroll progress
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all revealable elements
document.querySelectorAll('.skill-card, .project-card, .about-info, .timeline-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 30; // 30 frames
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when counter is in view
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                counterObserver.unobserve(counter);
            }
        }, { threshold: 0.5 });
        
        counterObserver.observe(counter);
    });
}

// ===== PROJECT FILTERING =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.classList.remove('hide');
                card.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// ===== CONTACT FORM VALIDATION =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateName(name) {
    return name.trim().length >= 2;
}

function validateForm() {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const subjectInput = document.getElementById('subjectInput');
    const messageInput = document.getElementById('messageInput');
    
    let isValid = true;

    // Validate name
    if (!validateName(nameInput.value)) {
        showError('nameError', 'Name must be at least 2 characters');
        isValid = false;
    } else {
        hideError('nameError');
    }

    // Validate email
    if (!validateEmail(emailInput.value)) {
        showError('emailError', 'Please enter a valid email');
        isValid = false;
    } else {
        hideError('emailError');
    }

    // Validate subject
    if (subjectInput.value.trim().length < 3) {
        showError('subjectError', 'Subject must be at least 3 characters');
        isValid = false;
    } else {
        hideError('subjectError');
    }

    // Validate message
    if (messageInput.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    } else {
        hideError('messageError');
    }

    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        // Here you would send the form data to a server
        // For now, we'll just show a success message
        const nameInput = document.getElementById('nameInput');
        const successMsg = document.getElementById('formSuccess');
        successMsg.textContent = `Thank you, ${nameInput.value}! I'll get back to you soon.`;
        successMsg.classList.add('show');

        // Reset form
        setTimeout(() => {
            contactForm.reset();
            successMsg.classList.remove('show');
        }, 3000);
    }
});

// ===== RESUME DOWNLOAD =====
document.getElementById('resumeBtn').addEventListener('click', (e) => {
    e.preventDefault();
    // Replace with your actual resume URL
    const resumeUrl = 'resume.pdf'; // Place your resume file in the same directory
    
    // Check if file exists before downloading
    fetch(resumeUrl, { method: 'HEAD' })
        .then(response => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = 'Madhuri_Resume.pdf';
                link.click();
            } else {
                alert('Resume file not found. Please check back later!');
            }
        })
        .catch(() => {
            alert('Resume download unavailable. Please contact directly.');
        });
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Start animations
    hideLoadingScreen();
    createParticles();
    loadTheme();
    typeText();
    animateCounters();

    // Add fade-in animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// ===== WINDOW RESIZE HANDLER =====
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reposition particles on resize
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
        });
    }, 250);
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Dark mode toggle with 'D' key
    if (e.key === 'd' || e.key === 'D') {
        if (e.ctrlKey) {
            e.preventDefault();
            themeToggle.click();
        }
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== PREVENT MEMORY LEAKS =====
window.addEventListener('beforeunload', () => {
    // Clean up event listeners
    document.querySelectorAll('.nav-link').forEach(link => {
        link.removeEventListener('click', null);
    });
});

console.log('Portfolio loaded successfully! 🚀');
