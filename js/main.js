(() => {
  "use strict";

  // Smooth scroll with header offset (sticky header).
  const header = document.querySelector(".site-header");
  const getHeaderHeight = () => (header ? header.offsetHeight : 0);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - getHeaderHeight() + 1;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", href);
    });
  });

  // Reveal on scroll.
  const revealTargets = document.querySelectorAll(
    "section .section-title, .concern__list li, .egf-card, .product-card, .steps__list li, .features__grid li, .final-card, .concept__image, .concept__text, .hero-product__image, .hero-product__text, .botanical__image, .botanical__text"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Ensure only one FAQ is open at a time (optional nicety).
  const faqs = document.querySelectorAll(".faq__item");
  faqs.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqs.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
