/**
 * Gagan G Sonar — Personal Portfolio Interactivity
 * Pure Vanilla JavaScript + Bootstrap 5 UI helpers
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const PROJECTS_DATA = {
    workshop: {
      title: 'Full Stack Development Workshop',
      image: 'assets/images/project-workshop.svg',
      summary:
        'Public GitHub repository documenting a 3-day Full-Stack Development workshop completed in December 2026.',
      problem:
        'Bridging classroom Computer Science theory with practical, end-to-end web development workflows and version control.',
      features: [
        'Structured 3-day full-stack learning track',
        'Hands-on exploration of web architecture and developer workflow',
        'Publicly versioned and tracked via Git and GitHub'
      ],
      tags: ['Full-Stack Development', 'Git', 'GitHub', '3-Day Workshop'],
      url: 'https://github.com/GAGAN-SONAR/Full_Stack_Development_workshop',
      ctaLabel: 'View GitHub Repository'
    },
    portfolio: {
      title: 'Personal Developer Portfolio',
      image: 'assets/images/project-portfolio.svg',
      summary:
        'A modern, responsive personal portfolio website crafted with HTML5, CSS3 glassmorphism, Bootstrap 5, and Vanilla JavaScript.',
      problem:
        'Presenting verified academic credentials, skills, GitHub work, and startup goals to recruiters in a fast, zero-build static site.',
      features: [
        'Dark default developer aesthetic with Light/Dark theme toggle',
        'Interactive project category filtering and detail modal',
        'Accessible navigation, print-ready resume, and validated contact form'
      ],
      tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'Vanilla JavaScript', 'Bootstrap Icons'],
      url: 'https://github.com/GAGAN-SONAR',
      ctaLabel: 'Visit GitHub Profile'
    },
    upcoming: {
      title: 'Next Real-World Build (In Progress)',
      image: 'assets/images/project-upcoming.svg',
      summary:
        'Active project exploration slot reflecting ongoing full-stack experimentation and upcoming hackathon builds.',
      problem:
        'Applying Java fundamentals and full-stack concepts to solve practical everyday problems.',
      features: [
        'Currently ideating and prototyping new full-stack concepts',
        'Built to grow alongside hackathon participation',
        'Easy-to-update card ready for the next live GitHub repo'
      ],
      tags: ['Java', 'Full-Stack', 'Hackathon Prep', 'In Progress'],
      url: 'https://github.com/GAGAN-SONAR',
      ctaLabel: 'Follow Progress on GitHub'
    }
  };

  initThemeToggle();
  initScrollEffects();
  initMobileNavCollapse();
  initRoleRotator();
  initScrollReveal();
  initProjectFilters();
  initProjectModal(PROJECTS_DATA);
  initCopyEmail();
  initContactForm();
  initFooterYear();
});

/**
 * Toggle dark/light theme and persist user preference.
 */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const storageKey = 'gagan-portfolio-theme';

  if (!toggleBtn || !icon) return;

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    toggleBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  };

  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else {
    applyTheme('dark');
  }

  toggleBtn.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem(storageKey, nextTheme);
  });
}

/**
 * Update scroll progress bar and Back-to-Top button visibility.
 */
function initScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const percent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${percent}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollTop > 420);
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/**
 * Close mobile Bootstrap navbar collapse when a link is clicked.
 */
function initMobileNavCollapse() {
  const navCollapse = document.getElementById('navbarContent');
  if (!navCollapse || typeof bootstrap === 'undefined') return;

  const navLinks = navCollapse.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        const instance = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        instance.hide();
      }
    });
  });
}

/**
 * Cycle hero role subtitle gently without hurting readability.
 */
function initRoleRotator() {
  const target = document.getElementById('heroRoleText');
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const roles = [
    'Full Stack Developer',
    'B.E. Computer Science Student',
    'Java & Logic Builder',
    'Future Startup Founder'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  const tick = () => {
    const current = roles[roleIdx];

    if (deleting) {
      charIdx -= 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 40);
    } else {
      charIdx += 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2100);
        return;
      }
      setTimeout(tick, 70);
    }
  };

  setTimeout(tick, 2200);
}

/**
 * Reveal sections smoothly on scroll using IntersectionObserver.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Filter project cards by category tag.
 */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  if (!filterBtns.length || !projectItems.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');

      projectItems.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

/**
 * Populate and open the Bootstrap project detail modal.
 */
function initProjectModal(projectsData) {
  const modalEl = document.getElementById('projectModal');
  const detailButtons = document.querySelectorAll('.view-project-btn');

  if (!modalEl || !detailButtons.length || typeof bootstrap === 'undefined') return;

  const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
  const titleEl = document.getElementById('projectModalLabel');
  const imgEl = document.getElementById('modalProjectImage');
  const summaryEl = document.getElementById('modalProjectSummary');
  const problemEl = document.getElementById('modalProjectProblem');
  const featuresEl = document.getElementById('modalProjectFeatures');
  const tagsEl = document.getElementById('modalProjectTags');
  const linkEl = document.getElementById('modalProjectLink');

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const data = projectsData[projectId];
      if (!data) return;

      titleEl.textContent = data.title;
      imgEl.src = data.image;
      imgEl.alt = `${data.title} preview`;
      summaryEl.textContent = data.summary;
      problemEl.textContent = data.problem;

      featuresEl.innerHTML = '';
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        featuresEl.appendChild(li);
      });

      tagsEl.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'mini-tag';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });

      linkEl.href = data.url;
      linkEl.innerHTML = `<i class="bi bi-github me-1"></i> ${data.ctaLabel}`;

      modalInstance.show();
    });
  });
}

/**
 * Copy email address to clipboard and show toast notification.
 */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  const toastEl = document.getElementById('copyToast');
  const toastMsg = document.getElementById('toastMessage');

  if (!copyButtons.length) return;

  const showToast = (message) => {
    if (!toastEl || !toastMsg || typeof bootstrap === 'undefined') return;
    toastMsg.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2600 }).show();
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard!`);
      } catch (_err) {
        showToast(`Email: ${email}`);
      }
    });
  });
}

/**
 * Validate contact form and send via Formspree (if configured) or mailto fallback.
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (!form || !feedback || !submitBtn) return;

  const showAlert = (type, message) => {
    feedback.className = `alert alert-${type} mt-3`;
    feedback.textContent = message;
    feedback.classList.remove('d-none');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      showAlert('danger', 'Please complete all required fields accurately before sending.');
      return;
    }

    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    const endpoint = (form.getAttribute('data-formspree-endpoint') || '').trim();

    if (endpoint) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }

        form.reset();
        form.classList.remove('was-validated');
        showAlert('success', 'Thank you! Your message has been sent successfully.');
      } catch (_err) {
        showAlert('warning', 'Could not send via form service. Please email gsonargagan@gmail.com directly.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-send-fill"></i><span>Send Message</span>';
      }
      return;
    }

    // Mailto fallback for static hosting without backend
    const mailtoBody = `Hi Gagan,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    const mailtoHref = `mailto:gsonargagan@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

    showAlert('success', 'Validation passed! Opening your default email client to send the message to gsonargagan@gmail.com.');
    window.location.href = mailtoHref;
  });
}

/**
 * Keep footer copyright year up to date.
 */
function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
