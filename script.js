(function () {
  "use strict";

  // Helper function for delays
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Sets the current year in the footer
  const setYear = () => {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  };

  // IntersectionObserver for reveal-on-scroll animations
  const setupRevealAnimations = () => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  };

  // Typing animation for quotes
  const typeQuotes = async () => {
    const typingEl = document.getElementById("quoteTyping");
    if (!typingEl) return;

    const quotes = [
      "“Believe you can and you're halfway there.” — Theodore Roosevelt",
      "“Opportunities don’t happen. You create them.” — Chris Grosser",
      "“Success is not final; failure is not fatal: It is the courage to continue that counts.” — Winston Churchill",
      "“Act as if what you do makes a difference. It does.” — William James",
      "“The future belongs to those who learn more skills and combine them in creative ways.” — Robert Greene",
    ];

    const typingSpeed = 80;
    const deletingSpeed = 40;
    const pauseBetweenQuotes = 1500;
    let quoteIndex = 0;

    while (true) {
      const quote = quotes[quoteIndex];
      // Typing
      for (let i = 0; i <= quote.length; i++) {
        typingEl.textContent = quote.slice(0, i);
        await sleep(typingSpeed);
      }
      await sleep(pauseBetweenQuotes);
      // Deleting
      for (let i = quote.length; i >= 0; i--) {
        typingEl.textContent = quote.slice(0, i);
        await sleep(deletingSpeed);
      }
      await sleep(400);
      quoteIndex = (quoteIndex + 1) % quotes.length;
    }
  };

  // Modal functionality
  const setupModal = () => {
    const modalOverlay = document.getElementById("modalOverlay");
    if (!modalOverlay) return;

    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalSubtitle = document.getElementById("modalSubtitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalLink = document.getElementById("modalLink");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    const openModal = ({ title, img, subtitle, desc, link }) => {
      modalTitle.textContent = title || "";
      modalImage.src = img || "";
      modalImage.alt = title || "Preview";
      modalSubtitle.textContent = subtitle || "";
      modalDescription.textContent = desc || "";

      if (link && link !== "#") {
        modalLink.href = link;
        modalLink.style.display = "inline-flex";
      } else {
        modalLink.style.display = "none";
      }
      modalOverlay.classList.add("show");
      document.body.classList.add("modal-open");
    };

    const closeModal = () => {
      modalOverlay.classList.remove("show");
      document.body.classList.remove("modal-open");
    };

    document.querySelectorAll(".project-card, .cert-card").forEach((card) => {
      card.addEventListener("click", () => {
        openModal({
          title: card.dataset.title,
          img: card.dataset.img,
          subtitle: card.dataset.tech || card.dataset.org,
          desc: card.dataset.desc,
          link: card.dataset.link,
        });
      });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  };

  // Initialize all functionalities once the DOM is loaded
  document.addEventListener("DOMContentLoaded", () => {
    setYear();
    setupRevealAnimations();
    typeQuotes();
    setupModal();
  });
})();
