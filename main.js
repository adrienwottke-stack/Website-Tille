/* ==========================================================================
   GLOBAL JAVASCRIPT - MOTORGERÄTE TILLE PROTOTYPE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons if available
  initIcons();

  // 2. Setup Active Page Link in Navigation
  setupActiveNavigation();

  // 3. Setup Mobile Navigation Menu Toggle
  setupMobileMenu();

  // 4. Setup Scroll Behavior for Sticky Header and Mobile CTA
  setupScrollEffects();

  // 5. Setup Form Handling (Contact and Request Forms)
  setupForms();
});

/**
 * Initialize Lucide icons on the page.
 */
function initIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons({
      attrs: {
        class: 'lucide-icon'
      }
    });
  }
}

/**
 * Detect the current URL path and set the active class on corresponding nav links.
 */
function setupActiveNavigation() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    
    // Check if the current path matches or contains the link's href
    if (href === currentPath || 
        (href === '/' && (currentPath === '' || currentPath === '/index.html')) ||
        (href !== '/' && currentPath.includes(href))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Toggle mobile navigation menu overlay.
 */
function setupMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!toggleBtn || !navMenu) return;
  
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle('open');
    
    // Update toggle icon representation
    const iconSpan = toggleBtn.querySelector('i');
    if (iconSpan) {
      if (isOpen) {
        iconSpan.setAttribute('data-lucide', 'x');
      } else {
        iconSpan.setAttribute('data-lucide', 'menu');
      }
      initIcons();
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== toggleBtn) {
      navMenu.classList.remove('open');
      const iconSpan = toggleBtn.querySelector('i');
      if (iconSpan) {
        iconSpan.setAttribute('data-lucide', 'menu');
        initIcons();
      }
    }
  });
}

/**
 * Toggle visibility of mobile CTA bar and style changes to header on scroll.
 */
function setupScrollEffects() {
  const header = document.querySelector('.site-header');
  const mobileCta = document.querySelector('.sticky-mobile-cta');
  
  if (!header && !mobileCta) return;

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Header shadow styling on scroll
    if (header) {
      if (currentScrollY > 10) {
        header.style.boxShadow = 'var(--shadow-sm)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      } else {
        header.style.boxShadow = 'none';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
      }
    }

    // Mobile sticky CTA bar show/hide
    if (mobileCta) {
      if (currentScrollY > 250) {
        mobileCta.classList.add('visible');
      } else {
        mobileCta.classList.remove('visible');
      }
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

/**
 * Handle contact and request forms submission with styled modal feedback.
 */
function setupForms() {
  const forms = document.querySelectorAll('form.contact-form, form.request-form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation
      const emailInput = form.querySelector('input[type="email"]');
      const telInput = form.querySelector('input[type="tel"]');
      const privacyCheck = form.querySelector('.checkbox-input');
      
      if (emailInput && !emailInput.value) {
        alert('Bitte geben Sie Ihre E-Mail-Adresse ein.');
        return;
      }
      
      if (privacyCheck && !privacyCheck.checked) {
        alert('Bitte stimmen Sie der Datenschutzerklärung zu.');
        return;
      }

      // Collect data (for prototype display/logs)
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });
      console.log('Form submission received:', data);

      // Create and display success modal
      showSuccessModal(data);
      
      // Reset the form
      form.reset();
    });
  });
}

/**
 * Display a premium overlay modal indicating request success.
 */
function showSuccessModal(data) {
  // Remove existing modal if any
  const existingModal = document.getElementById('success-feedback-modal');
  if (existingModal) existingModal.remove();

  // Create modal markup
  const modal = document.createElement('div');
  modal.id = 'success-feedback-modal';
  modal.className = 'success-modal';
  
  // Custom message based on inquiry type if selected
  let detailsText = 'Wir werden Ihre Anfrage prüfen und uns in Kürze mit Ihnen in Verbindung setzen.';
  if (data.anliegen) {
    if (data.anliegen === 'service') {
      detailsText = 'Unser Werkstatt-Team wird sich schnellstmöglich mit Ihnen in Verbindung setzen, um einen Servicetermin zu besprechen.';
    } else if (data.anliegen === 'miete') {
      detailsText = 'Wir prüfen die Verfügbarkeit Ihres gewünschten Mietgeräts und kontaktieren Sie umgehend.';
    } else if (data.anliegen === 'kauf') {
      detailsText = 'Unsere Verkaufsberater prüfen Ihre Anfrage und melden sich bezüglich eines individuellen Angebots bei Ihnen.';
    }
  }

  modal.innerHTML = `
    <div class="success-modal-content animate-fade-in">
      <div class="success-modal-icon">
        <i data-lucide="check-circle-2" style="width: 64px; height: 64px; stroke-width: 1.5px; color: var(--color-accent);"></i>
      </div>
      <h3 style="margin-bottom: var(--space-md);">Vielen Dank für Ihre Anfrage!</h3>
      <p style="margin-bottom: var(--space-xl); color: var(--color-body-light);">${detailsText}</p>
      <button class="btn btn-primary close-modal-btn">Schließen</button>
    </div>
  `;

  document.body.appendChild(modal);
  
  // Re-run icons on the new modal content
  initIcons();

  // Animate open
  setTimeout(() => {
    modal.classList.add('open');
  }, 50);

  // Close event listener
  const closeBtn = modal.querySelector('.close-modal-btn');
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.remove();
    }, 300);
  });

  // Close when clicking overlay background
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      setTimeout(() => {
        modal.remove();
      }, 300);
    }
  });
}
