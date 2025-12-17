// ===================================
// DARK MODE FUNCTIONALITY
// ===================================

class DarkModeManager {
  constructor() {
    this.darkModeToggle = document.getElementById('darkModeToggle');
    this.sunIcon = document.getElementById('sunIcon');
    this.moonIcon = document.getElementById('moonIcon');
    this.init();
  }

  init() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      this.enableDarkMode();
    } else {
      this.enableLightMode();
    }

    // Add event listener to toggle button
    this.darkModeToggle.addEventListener('click', () => this.toggleDarkMode());

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        e.matches ? this.enableDarkMode() : this.enableLightMode();
      }
    });
  }

  toggleDarkMode() {
    if (document.documentElement.classList.contains('dark')) {
      this.enableLightMode();
    } else {
      this.enableDarkMode();
    }
  }

  enableDarkMode() {
    document.documentElement.classList.add('dark');
    this.sunIcon.classList.remove('hidden');
    this.moonIcon.classList.add('hidden');
    localStorage.setItem('theme', 'dark');
    this.animateToggle();
  }

  enableLightMode() {
    document.documentElement.classList.remove('dark');
    this.sunIcon.classList.add('hidden');
    this.moonIcon.classList.remove('hidden');
    localStorage.setItem('theme', 'light');
    this.animateToggle();
  }

  animateToggle() {
    this.darkModeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      this.darkModeToggle.style.transform = 'rotate(0deg)';
    }, 300);
  }
}

// ===================================
// SMOOTH SCROLLING
// ===================================

class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#' && href !== '') {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

class ScrollAnimations {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
          this.observer.unobserve(entry.target);
        }
      });
    }, options);

    // Observe all cards and sections
    const elements = document.querySelectorAll('.doc-card, .feature-card, .stat-card, .tech-card');
    elements.forEach(el => {
      el.style.opacity = '0';
      this.observer.observe(el);
    });
  }
}

// ===================================
// NAVIGATION ACTIVE STATE
// ===================================

class NavigationManager {
  constructor() {
    this.sections = document.querySelectorAll('section[id]');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.updateActiveLink());
  }

  updateActiveLink() {
    let current = '';
    const scrollPosition = window.scrollY + 100;

    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
}

// ===================================
// PARALLAX EFFECT
// ===================================

class ParallaxEffect {
  constructor() {
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.hero-section');
      
      parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  }
}

// ===================================
// CARD HOVER EFFECTS
// ===================================

class CardEffects {
  constructor() {
    this.init();
  }

  init() {
    const cards = document.querySelectorAll('.doc-card, .feature-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        this.createRipple(e, card);
      });
    });
  }

  createRipple(event, card) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(99, 102, 241, 0.3)';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.style.opacity = '1';
    
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(ripple);
    
    setTimeout(() => {
      ripple.style.transform = 'translate(-50%, -50%) scale(20)';
      ripple.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
}

// ===================================
// TYPING EFFECT
// ===================================

class TypingEffect {
  constructor(element, text, speed = 50) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.index = 0;
  }

  type() {
    if (this.index < this.text.length) {
      this.element.textContent += this.text.charAt(this.index);
      this.index++;
      setTimeout(() => this.type(), this.speed);
    }
  }
}

// ===================================
// PERFORMANCE MONITORING
// ===================================

class PerformanceMonitor {
  constructor() {
    this.init();
  }

  init() {
    if ('performance' in window) {
      window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page Load Time: ${pageLoadTime}ms`);
      });
    }
  }
}

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

class AccessibilityManager {
  constructor() {
    this.init();
  }

  init() {
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });

    // Add ARIA labels to interactive elements
    this.addAriaLabels();
  }

  addAriaLabels() {
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
      const text = button.textContent.trim();
      if (text) {
        button.setAttribute('aria-label', text);
      }
    });
  }
}

// ===================================
// INITIALIZE ALL FEATURES
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all managers
  const darkMode = new DarkModeManager();
  const smoothScroll = new SmoothScroll();
  const scrollAnimations = new ScrollAnimations();
  const navigation = new NavigationManager();
  const parallax = new ParallaxEffect();
  const cardEffects = new CardEffects();
  const performance = new PerformanceMonitor();
  const accessibility = new AccessibilityManager();

  console.log('🚀 DevPortal initialized successfully!');
  console.log('✨ All features loaded');
  console.log('🎨 Theme:', localStorage.getItem('theme') || 'system');
});

// ===================================
// ERROR HANDLING
// ===================================

window.addEventListener('error', (e) => {
  console.error('❌ Error occurred:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('❌ Unhandled promise rejection:', e.reason);
});

// ===================================
// EXPORT FOR TESTING
// ===================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DarkModeManager,
    SmoothScroll,
    ScrollAnimations,
    NavigationManager,
    ParallaxEffect,
    CardEffects,
    PerformanceMonitor,
    AccessibilityManager
  };
}
