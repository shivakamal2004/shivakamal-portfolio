
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // Mobile navigation
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("navmenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");

      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("bi-list");
        icon.classList.toggle("bi-x");
      }
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");

        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("bi-list");
          icon.classList.remove("bi-x");
        }
      });
    });
  }

  // Scroll animations
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 70
    });
  }

  // Back to top button
  const backToTop = document.querySelector(".back-to-top");

  function updateBackToTop() {
    if (backToTop) {
      backToTop.classList.toggle("visible", window.scrollY > 350);
    }
  }

  window.addEventListener("scroll", updateBackToTop);
  updateBackToTop();

  // Active navigation link
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a");

  function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 160) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + currentSection
      );
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Automatically update copyright year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
