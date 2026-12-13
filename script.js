
/* =========================================
   GOVIND KUMAR - PREMIUM PORTFOLIO
   Complete JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. DARK / LIGHT THEME
  // =====================================

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const body = document.body;

  const THEME_KEY = "govind-portfolio-theme";

  function applyTheme(theme) {
    const isLight = theme === "light";

    body.classList.toggle("light-theme", isLight);

    if (themeIcon) {
      themeIcon.textContent = isLight ? "☾" : "☀";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );

      themeToggle.setAttribute(
        "title",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }
  }

  // Load previously selected theme
  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  } catch (error) {
    savedTheme = "dark";
  }

  applyTheme(savedTheme);

  // Change theme when button is clicked
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const newTheme = body.classList.contains("light-theme")
        ? "dark"
        : "light";

      applyTheme(newTheme);
    });
  }


  // =====================================
  // 2. MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");

  function closeMobileMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu after clicking any navigation link
    navItems.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });

    // Close mobile menu when switching to desktop size
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMobileMenu();
      }
    });
  }


  // =====================================
  // 3. PROJECT FILTER
  // =====================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

      // Remove active class from all buttons
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      // Activate selected button
      button.classList.add("active");

      const selectedFilter = button.dataset.filter;

      projectCards.forEach((card) => {
        const projectCategory = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          projectCategory === selectedFilter;

        card.classList.toggle("hide", !shouldShow);
      });

    });
  });


  // =====================================
  // 4. SCROLL REVEAL ANIMATIONS
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {
          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
          }
        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {

    // Show content if animations are unsupported or disabled
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

  }


  // =====================================
  // 5. SCROLL PROGRESS BAR
  // =====================================

  const progressBar = document.getElementById("progressBar");

  function updateScrollProgress() {

    if (!progressBar) return;

    const scrollTop =
      window.scrollY || document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, {
    passive: true
  });

  updateScrollProgress();


  // =====================================
  // 6. ACTIVE NAVIGATION ON SCROLL
  // =====================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navItems.forEach((link) => {

              const linkId = link.getAttribute("href");

              link.classList.toggle(
                "active",
                linkId === `#${currentId}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });

  }


  // =====================================
  // 7. CURRENT YEAR IN FOOTER
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // 8. INITIAL PAGE SETUP
  // =====================================

  // Set all project cards visible on first load
  projectCards.forEach((card) => {
    card.classList.remove("hide");
  });

  // Default filter is All Projects
  filterButtons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "all"
    );
  });

  console.log("Govind Kumar Portfolio loaded successfully.");

});
/* =========================================
   BACK TO TOP BUTTON
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const backToTop = document.createElement("button");

    backToTop.id = "backToTop";
    backToTop.type = "button";
    backToTop.innerHTML = "↑";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.setAttribute("title", "Back to top");

    document.body.appendChild(backToTop);

    function toggleBackToTop() {

        if (window.scrollY > 450) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", toggleBackToTop, {
        passive: true
    });

    backToTop.addEventListener("click", () => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });

    });

    toggleBackToTop();

});

// =========================================
// FREELANCE CLIENT ENQUIRY FORM
// =========================================

const freelanceForm = document.getElementById("freelanceEnquiryForm");

if (freelanceForm) {
  freelanceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const type = document.getElementById("projectType").value;
    const budget = document.getElementById("projectBudget").value || "Not specified";
    const deadline = document.getElementById("projectDeadline").value || "Not specified";
    const details = document.getElementById("projectDetails").value.trim();

    const message = `
Hello Govind! I want to discuss a freelance project.

Name: ${name}
Email: ${email}
Project Type: ${type}
Budget: ${budget}
Timeline: ${deadline}

Project Details:
${details}
    `;

    const whatsappURL =
      "https://wa.me/916299136160?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  });
}
