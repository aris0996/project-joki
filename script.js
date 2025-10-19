// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70; // Account for navbar height
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Tab functionality for impact section
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

// Accordion functionality
function toggleAccordion(header) {
    const accordionItem = header.parentElement;
    const content = accordionItem.querySelector('.accordion-content');
    const toggle = header.querySelector('.accordion-toggle');
    
    // Close all other accordion items
    const allItems = document.querySelectorAll('.accordion-item');
    allItems.forEach(item => {
        if (item !== accordionItem) {
            item.classList.remove('active');
            const otherContent = item.querySelector('.accordion-content');
            const otherToggle = item.querySelector('.accordion-toggle');
            if (otherContent) {
                otherContent.style.display = 'none';
            }
            if (otherToggle) {
                otherToggle.textContent = '+';
            }
        }
    });
    
    // Toggle current accordion item
    accordionItem.classList.toggle('active');
    
    if (accordionItem.classList.contains('active')) {
        content.style.display = 'block';
        toggle.textContent = '−';
        // Animate the content
        content.style.opacity = '0';
        content.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            content.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 10);
    } else {
        content.style.display = 'none';
        toggle.textContent = '+';
    }
}

// BMI Calculator
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const resultDiv = document.getElementById('bmi-result');
    
    if (!weight || !height || weight <= 0 || height <= 0) {
        resultDiv.innerHTML = `
            <div style="background: #fef2f2; color: #dc2626; padding: 1rem; border-radius: 0.5rem;">
                ⚠️ Mohon masukkan nilai berat dan tinggi badan yang valid
            </div>
        `;
        return;
    }
    
    // Convert height from cm to m
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category, color, bgColor, advice;
    
    if (bmi < 18.5) {
        category = 'Underweight (Berat Badan Kurang)';
        color = '#dc2626';
        bgColor = '#fef2f2';
        advice = 'Disarankan untuk meningkatkan asupan kalori dan konsultasi dengan ahli gizi.';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal';
        color = '#16a34a';
        bgColor = '#f0fdf4';
        advice = 'Pertahankan pola makan sehat dan aktivitas fisik teratur.';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight (Berat Badan Berlebih)';
        color = '#d97706';
        bgColor = '#fffbeb';
        advice = 'Disarankan untuk mengurangi asupan kalori dan meningkatkan aktivitas fisik.';
    } else {
        category = 'Obesitas';
        color = '#dc2626';
        bgColor = '#fef2f2';
        advice = 'Sangat disarankan untuk konsultasi dengan dokter dan ahli gizi.';
    }
    
    resultDiv.innerHTML = `
        <div style="background: ${bgColor}; color: ${color}; padding: 1.5rem; border-radius: 0.75rem; border-left: 4px solid ${color};">
            <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">
                BMI: ${bmi.toFixed(1)}
            </div>
            <div style="font-weight: 600; margin-bottom: 0.75rem;">
                ${category}
            </div>
            <div style="font-size: 0.9rem; opacity: 0.8;">
                ${advice}
            </div>
        </div>
    `;
    
    // Animate the result
    resultDiv.style.opacity = '0';
    resultDiv.style.transform = 'translateY(10px)';
    setTimeout(() => {
        resultDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        resultDiv.style.opacity = '1';
        resultDiv.style.transform = 'translateY(0)';
    }, 10);
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.content-card, .cause-card, .prevention-card, .consultation-card, .accordion-item');
    animateElements.forEach(el => observer.observe(el));
}

// Parallax effect for hero section
function initParallax() {
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${parallax}px)`;
        }
    });
}

// Smooth reveal animations for sections
function initSectionAnimations() {
    const sections = document.querySelectorAll('.content-section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
}

// Add hover effects to interactive elements
function initHoverEffects() {
    const cards = document.querySelectorAll('.content-card, .cause-card, .prevention-card, .consultation-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Typing effect for hero title
function initTypingEffect() {
    const heroText = document.querySelector('.hero-text');
    if (!heroText) return;
    
    const text = heroText.textContent;
    heroText.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
}

// Add loading animation
function initLoadingAnimation() {
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Animate hero elements
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-stats, .cta-button');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    });
}

// Add scroll progress indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2563eb, #10b981);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Add floating action button for quick navigation
function initFloatingActionButton() {
    const fab = document.createElement('button');
    fab.innerHTML = '↑';
    fab.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #2563eb;
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        transition: all 0.3s ease;
        opacity: 0;
        transform: translateY(100px);
        z-index: 1000;
    `;
    
    fab.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    fab.addEventListener('mouseenter', () => {
        fab.style.transform = 'translateY(0) scale(1.1)';
        fab.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.4)';
    });
    
    fab.addEventListener('mouseleave', () => {
        fab.style.transform = 'translateY(0) scale(1)';
        fab.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
    });
    
    document.body.appendChild(fab);
    
    // Show/hide FAB based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            fab.style.opacity = '1';
            fab.style.transform = 'translateY(0)';
        } else {
            fab.style.opacity = '0';
            fab.style.transform = 'translateY(100px)';
        }
    });
}

// Add keyboard navigation support
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Press 'h' to go to home
        if (e.key === 'h' && !e.ctrlKey && !e.metaKey) {
            scrollToSection('home');
        }
        
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Add search functionality (basic)
function initSearch() {
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        border-radius: 1rem;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        display: none;
        min-width: 300px;
    `;
    
    searchContainer.innerHTML = `
        <input type="text" placeholder="Cari topik..." style="
            width: 100%;
            padding: 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 0.5rem;
            font-size: 1rem;
            margin-bottom: 1rem;
        ">
        <div id="search-results"></div>
        <button onclick="closeSearch()" style="
            background: #6b7280;
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            cursor: pointer;
            float: right;
        ">Tutup</button>
    `;
    
    document.body.appendChild(searchContainer);
    
    // Add search trigger (Ctrl/Cmd + K)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchContainer.style.display = 'block';
            searchContainer.querySelector('input').focus();
        }
    });
    
    window.closeSearch = () => {
        searchContainer.style.display = 'none';
    };
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initScrollAnimations();
    initParallax();
    initSectionAnimations();
    initHoverEffects();
    initLoadingAnimation();
    initScrollProgress();
    initFloatingActionButton();
    initKeyboardNavigation();
    initSearch();
    
    // Set initial styles for hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-stats, .cta-button');
    heroElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});

// Add resize handler for responsive behavior
window.addEventListener('resize', () => {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Add error handling for BMI calculator
document.addEventListener('DOMContentLoaded', () => {
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    
    if (weightInput && heightInput) {
        // Add input validation
        [weightInput, heightInput].forEach(input => {
            input.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                if (value < 0) {
                    e.target.value = '';
                }
            });
            
            // Calculate BMI on Enter key
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    calculateBMI();
                }
            });
        });
    }
});

// Add accessibility improvements
function initAccessibility() {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #2563eb;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1001;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.id = 'main-content';
    }
    
    // Improve focus management
    const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(el => {
        el.addEventListener('focus', () => {
            el.style.outline = '2px solid #2563eb';
            el.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', () => {
            el.style.outline = '';
            el.style.outlineOffset = '';
        });
    });
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', initAccessibility);

// Add print styles support
function initPrintSupport() {
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        @media print {
            .navbar, .hamburger, .scroll-indicator, .floating-action-button {
                display: none !important;
            }
            
            .hero {
                min-height: auto;
                padding: 2rem 0;
            }
            
            .content-section {
                break-inside: avoid;
                page-break-inside: avoid;
            }
            
            .accordion-content {
                display: block !important;
            }
            
            body {
                font-size: 12pt;
                line-height: 1.4;
            }
            
            h1, h2, h3 {
                page-break-after: avoid;
            }
        }
    `;
    
    document.head.appendChild(printStyles);
}

document.addEventListener('DOMContentLoaded', initPrintSupport);