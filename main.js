/**
 * main.js — Portfolio JavaScript
 * Sanjana M D — Personal Portfolio
 *
 * Features:
 *  - Smooth scroll for all anchor links
 *  - Mobile hamburger menu toggle
 *  - Navbar background change on scroll (.scrolled class)
 *  - IntersectionObserver for .animate-on-scroll → .visible
 *  - Active nav link highlight based on scroll position
 *  - Contact form submit handler (client-side alert only)
 */

(function () {
  'use strict';

  /* --------------------------------------------------------
     DOM references
  -------------------------------------------------------- */
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks   = document.querySelectorAll('.nav-link');
  const allNavLinks = document.querySelectorAll('a[href^="#"]');
  const sections   = document.querySelectorAll('section[id]');
  const contactForm = document.getElementById('contact-form');

  /* --------------------------------------------------------
     1. Navbar scroll — adds .scrolled when page > 20px
  -------------------------------------------------------- */
  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run once on load

  /* --------------------------------------------------------
     2. Hamburger / mobile menu toggle
  -------------------------------------------------------- */
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll when menu is open on small screens
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  // Close on any mobile nav link click
  mobileMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close on resize if viewport grows past mobile breakpoint
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) {
      closeMobileMenu();
    }
  });

  /* --------------------------------------------------------
     3. Smooth scroll for all anchor links
  -------------------------------------------------------- */
  function smoothScrollTo(targetId) {
    var target = document.getElementById(targetId);
    if (!target) return;

    var navHeight = navbar ? navbar.offsetHeight : 70;
    var top = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        var targetId = href.substring(1);
        smoothScrollTo(targetId);
        closeMobileMenu();
      }
    });
  });

  /* --------------------------------------------------------
     4. Active nav link highlight based on scroll position
  -------------------------------------------------------- */
  function updateActiveLink() {
    var scrollPos = window.scrollY + (navbar ? navbar.offsetHeight : 70) + 60;
    var current = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink(); // run once on load

  /* --------------------------------------------------------
     5. IntersectionObserver — fade in on scroll
  -------------------------------------------------------- */
  var animateElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Once visible, unobserve to save resources
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately in older browsers
    animateElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* --------------------------------------------------------
     6. Contact form handler (client-side only)
  -------------------------------------------------------- */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      var name    = contactForm.querySelector('#name').value.trim();
      var email   = contactForm.querySelector('#email').value.trim();
      var subject = contactForm.querySelector('#subject').value.trim();
      var message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !subject || !message) {
        alert('Please fill in all fields before sending.');
        return;
      }

      // Simple email format check
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Show success feedback
      alert("Message sent! I'll get back to you soon. \u2764\ufe0f");
      contactForm.reset();
    });
  }

  /* --------------------------------------------------------
     7. Subtle parallax for hero orbs on mouse move
  -------------------------------------------------------- */
  var hero = document.getElementById('home');
  if (hero) {
    document.addEventListener('mousemove', function (e) {
      var orbs = hero.querySelectorAll('.orb');
      var mx = (e.clientX / window.innerWidth  - 0.5) * 2; // -1 to 1
      var my = (e.clientY / window.innerHeight - 0.5) * 2;

      orbs.forEach(function (orb, i) {
        var depth = (i + 1) * 6;
        var tx = mx * depth;
        var ty = my * depth;
        orb.style.transform = 'translate(' + tx + 'px, ' + ty + 'px)';
      });
    });
  }

  /* --------------------------------------------------------
     8. Add stagger delay to grid children dynamically
        (supplements CSS nth-child rules for larger sets)
  -------------------------------------------------------- */
  document.querySelectorAll('.skills-grid, .info-grid').forEach(function (grid) {
    var children = grid.querySelectorAll('.animate-on-scroll');
    children.forEach(function (child, index) {
      child.style.transitionDelay = (index * 0.1) + 's';
    });
  });

})();
