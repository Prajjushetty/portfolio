// ===== Mobile nav toggle =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navToggle.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
    });
  });
}

// ===== Hero parallax (mouse move, desktop only) =====
const heroVisual = document.getElementById("heroVisual");
const heroPhoto = document.getElementById("heroPhoto");
const halo = document.getElementById("halo");
const hero = document.getElementById("hero");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const isDesktop = window.matchMedia("(min-width: 861px)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

if (!prefersReducedMotion && isDesktop && hasFinePointer && hero) {
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x;
    targetY = y;
  });

  hero.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  function animateParallax() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;

    if (heroPhoto) {
      heroPhoto.style.transform = `translate(${currentX * -16}px, ${currentY * -12}px) rotate(${currentX * 1.5}deg)`;
    }
    if (halo) {
      halo.style.transform = `translate(${currentX * 24}px, ${currentY * 18}px)`;
    }

    requestAnimationFrame(animateParallax);
  }

  animateParallax();
}

// ===== Footer year =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Contact form (Formspree) =====
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector(".form-submit");
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formNote.textContent = "";
    formNote.className = "form-note";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        formNote.textContent = "Thanks! Your message has been sent.";
        formNote.classList.add("success");
        contactForm.reset();
      } else {
        formNote.textContent = "Something went wrong. Please try again or email me directly.";
        formNote.classList.add("error");
      }
    } catch (err) {
      formNote.textContent = "Network error. Please email me directly.";
      formNote.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}
