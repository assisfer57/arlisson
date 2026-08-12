const CONTACT_URL =
  "https://api.whatsapp.com/message/VNDXA6H7645ZI1?autoload=1&app_absent=0&utm_source=ig";

document.querySelectorAll(".contact-link").forEach((link) => {
  link.href = CONTACT_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");

function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hero = document.querySelector(".hero");
const heroImage = hero?.querySelector(".hero-photo img");
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

if (hero && heroImage && hasFinePointer && !prefersReducedMotion) {
  let animationFrame = 0;
  let lastTime = performance.now();
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;

  const renderParallax = (time) => {
    const elapsed = Math.min(time - lastTime, 40);
    const smoothing = 1 - Math.exp(-elapsed / 145);
    lastTime = time;

    currentX += (targetX - currentX) * smoothing;
    currentY += (targetY - currentY) * smoothing;

    heroImage.style.transform =
      `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.015)`;

    if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
      animationFrame = requestAnimationFrame(renderParallax);
    } else {
      currentX = targetX;
      currentY = targetY;
      animationFrame = 0;
    }
  };

  const startParallax = () => {
    if (animationFrame) return;
    lastTime = performance.now();
    animationFrame = requestAnimationFrame(renderParallax);
  };

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    targetX = horizontal * 6;
    targetY = vertical * 4;
    startParallax();
  });

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    startParallax();
  });
}

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px" },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

const faqItems = document.querySelectorAll(".faq-list details");
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.open = false;
    });
  });
});
