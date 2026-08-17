const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const yearNode = document.getElementById('year');
const contactForm = document.querySelector('.contact-form');
const pageName = document.body.dataset.page;

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (mainNav) {
  const navLinks = mainNav.querySelectorAll('[data-page-link]');
  navLinks.forEach((link) => {
    if (link.dataset.pageLink === pageName) {
      link.classList.add('is-current');
      link.setAttribute('aria-current', 'page');
    }
  });
}

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('active');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button');

    if (button) {
      const originalText = button.textContent;
      button.textContent = 'Request sent';
      button.disabled = true;

      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        contactForm.reset();
      }, 1800);
    }
  });
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-right, .slide-in-left').forEach((el) => {
  observer.observe(el);
});

// Stagger animation observer
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll(':scope > *');
      children.forEach((child) => {
        child.style.opacity = '1';
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-stagger').forEach((el) => {
  staggerObserver.observe(el);
});

// Hero slider
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');
const dots = document.querySelectorAll('.dot');

if (slider && slides.length > 0) {
  let currentSlide = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
        dots[i].classList.add('active');
      }
    });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  };

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });

  // Auto-advance slider every 8 seconds
  setInterval(nextSlide, 8000);
}

// FAQ accordion
const faqTriggers = document.querySelectorAll('.faq-trigger');

faqTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const faqItem = trigger.parentElement;
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';
    const content = faqItem.querySelector('.faq-content');

    // Close all other FAQs
    document.querySelectorAll('.faq-trigger').forEach((t) => {
      if (t !== trigger) {
        t.setAttribute('aria-expanded', 'false');
        t.parentElement.querySelector('.faq-content').classList.remove('open');
      }
    });

    // Toggle current FAQ
    if (isOpen) {
      trigger.setAttribute('aria-expanded', 'false');
      content.classList.remove('open');
    } else {
      trigger.setAttribute('aria-expanded', 'true');
      content.classList.add('open');
    }
  });
})
