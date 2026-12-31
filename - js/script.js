
/* =====================================================
   A.R. HOSIERY
   Premium Corporate Website JavaScript
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* 01. AUTOMATIC COPYRIGHT YEAR */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* 02. HEADER SCROLL EFFECT */

  const header = document.querySelector(".header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* 03. MOBILE NAVIGATION */

  const menuButton = document.querySelector(".menu-toggle");

  const navigation = document.querySelector(".nav-links");

  function closeMenu() {

    if (!menuButton || !navigation) return;

    navigation.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.setAttribute("aria-label", "Open navigation");

    menuButton.textContent = "☰";

    document.body.classList.remove("menu-open");

  }

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuButton.textContent = isOpen ? "✕" : "☰";

      document.body.classList.toggle("menu-open", isOpen);

    });


    /* Close navigation after selecting a page section */

    navigation.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {
        closeMenu();
      });

    });


    /* Close navigation with Escape */

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });


    /* Close navigation after clicking outside */

    document.addEventListener("click", function (event) {

      const clickedInside =
        navigation.contains(event.target) ||
        menuButton.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }

    });

  }


  /* 04. ACTIVE NAVIGATION HIGHLIGHT */

  const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const sections = document.querySelectorAll(
    "section[id]"
  );

  function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 160;

    sections.forEach(function (section) {

      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id;
      }

    });

    navLinks.forEach(function (link) {

      const target = link.getAttribute("href");

      link.classList.toggle(
        "active",
        target === "#" + currentSection
      );

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  updateActiveNavigation();


  /* 05. SMOOTH SCROLLING */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  /* 06. SCROLL REVEAL ANIMATIONS */

  const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-grid, " +
    ".capability-card, " +
    ".composition-card, " +
    ".fabric-card, " +
    ".process-card, " +
    ".quality-point, " +
    ".contact-inner"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {

    const revealObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }

    );

    revealElements.forEach(function (element) {

      element.classList.add("reveal");

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("visible");

    });

  }


  /* 07. PRODUCT CARD INTERACTIONS */

  const productCards = document.querySelectorAll(
    ".fabric-card, .composition-card"
  );

  productCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

      card.classList.add("product-hover");

    });

    card.addEventListener("mouseleave", function () {

      card.classList.remove("product-hover");

    });

  });


  /* 08. CONTACT LINK VALIDATION */

  const contactLinks = document.querySelectorAll(
    'a[href^="mailto:"], a[href^="tel:"]'
  );

  contactLinks.forEach(function (link) {

    link.setAttribute("rel", "noopener");

  });


  /* 09. WEBSITE INITIALIZATION */

  console.log(
    "A.R. Hosiery | Corporate Website Initialized Successfully."
  );

});

