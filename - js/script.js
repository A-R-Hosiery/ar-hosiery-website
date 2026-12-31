
/* =====================================================
   A.R. HOSIERY
   Premium Corporate Website JavaScript
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* 01. AUTOMATIC COPYRIGHT YEAR */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* 02. HEADER SCROLL EFFECT */

  const header = document.querySelector(".header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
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

  function openMenu() {
    if (!menuButton || !navigation) return;

    navigation.classList.add("open");

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");

    menuButton.textContent = "✕";

    document.body.classList.add("menu-open");
  }

  if (menuButton && navigation) {

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    /* Close menu after clicking a navigation link */

    navigation.querySelectorAll('a[href^="#"]').forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    /* Close menu with Escape key */

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    /* Close menu when clicking outside */

    document.addEventListener("click", function (event) {

      const clickedInside =
        navigation.contains(event.target) ||
        menuButton.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }

    });

    /* Close mobile menu when screen becomes desktop size */

    window.addEventListener("resize", function () {

      if (window.innerWidth > 760) {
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

    if (!navLinks.length || !sections.length) return;

    let currentSection = "";

    const scrollPosition = window.scrollY + 160;

    sections.forEach(function (section) {

      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id;
      }

    });

    navLinks.forEach(function (link) {

      const target = link.getAttribute("href");

      const isActive = target === "#" + currentSection;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  window.addEventListener("load", updateActiveNavigation);

  updateActiveNavigation();


  /* 05. SMOOTH SCROLLING */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      let targetElement;

      try {

        targetElement = document.querySelector(targetId);

      } catch (error) {

        return;

      }

      if (targetElement) {

        event.preventDefault();

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        targetElement.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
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


  /* 07. BUSINESS ENQUIRY FORM */

  const enquiryForm = document.getElementById(
    "businessEnquiryForm"
  );

  const whatsappButton = document.getElementById(
    "whatsappEnquiry"
  );

  const formStatus = document.getElementById(
    "formStatus"
  );

  const businessEmail = "sales@ar-hosiery.com";

  const businessWhatsApp = "918882957140";


  /* Read form field values safely */

  function getFormValue(form, fieldName) {

    const field = form.elements.namedItem(fieldName);

    return field && typeof field.value === "string"
      ? field.value.trim()
      : "";

  }


  /* Build enquiry message */

  function buildEnquiryMessage(form) {

    const fields = [

      ["Name", getFormValue(form, "name")],

      ["Company", getFormValue(form, "company")],

      ["Phone", getFormValue(form, "phone")],

      ["Email", getFormValue(form, "email")],

      [
        "Product category",
        getFormValue(form, "product") ||
        getFormValue(form, "productCategory")
      ],

      ["GSM", getFormValue(form, "gsm")],

      ["Fabric width", getFormValue(form, "width")],

      ["Quantity", getFormValue(form, "quantity")],

      ["Colour", getFormValue(form, "colour")],

      [
        "Delivery location",
        getFormValue(form, "deliveryLocation")
      ],

      ["Message", getFormValue(form, "message")]

    ];

    return fields

      .filter(function (item) {
        return item[1] !== "";
      })

      .map(function (item) {
        return item[0] + ": " + item[1];
      })

      .join("\n");

  }


  /* Display form status */

  function showFormStatus(message) {

    if (formStatus) {

      formStatus.textContent = message;

      formStatus.setAttribute("role", "status");

      formStatus.setAttribute("aria-live", "polite");

    }

  }


  /* Validate form */

  function isFormValid(form) {

    if (!form.checkValidity()) {

      form.reportValidity();

      showFormStatus(
        "Please complete the required fields before continuing."
      );

      return false;

    }

    return true;

  }


  /* 08. EMAIL ENQUIRY */

  if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!isFormValid(enquiryForm)) return;

      const message = buildEnquiryMessage(enquiryForm);

      const subject = "Business Enquiry - A.R. Hosiery";

      if (!message) {

        showFormStatus(
          "Please enter your enquiry details."
        );

        return;

      }

      const mailtoUrl =

        "mailto:" + businessEmail +

        "?subject=" + encodeURIComponent(subject) +

        "&body=" + encodeURIComponent(message);


      showFormStatus(
        "Your email application will open. Please review and send your enquiry."
      );

      window.location.href = mailtoUrl;

    });

  }


  /* 09. WHATSAPP ENQUIRY */

  if (whatsappButton) {

    whatsappButton.addEventListener("click", function () {

      if (!enquiryForm) {

        window.open(
          "https://wa.me/" + businessWhatsApp,
          "_blank",
          "noopener,noreferrer"
        );

        return;

      }

      if (!isFormValid(enquiryForm)) return;

      const message = buildEnquiryMessage(enquiryForm);

      if (!message) {

        showFormStatus(
          "Please enter your enquiry details."
        );

        return;

      }

      const whatsappUrl =

        "https://wa.me/" + businessWhatsApp +

        "?text=" + encodeURIComponent(

          "Hello A.R. Hosiery,\n\n" +

          "I would like to enquire about your products.\n\n" +

          message

        );


      window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

      showFormStatus(
        "WhatsApp has opened. Please review and send your enquiry."
      );

    });

  }


  /* 10. CONTACT LINK ATTRIBUTES */

  document.querySelectorAll(
    'a[href^="mailto:"], a[href^="tel:"]'
  ).forEach(function (link) {

    link.setAttribute("rel", "noopener");

  });


  /* 11. WEBSITE INITIALIZATION */

  console.log(
    "A.R. Hosiery | Corporate Website Initialized Successfully."
  );

});
