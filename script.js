document.addEventListener("DOMContentLoaded", () => {
  // 1. Clean Smooth Scroll WITHOUT adding #hash to the browser URL
  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetKey = link.getAttribute("data-scroll");
      if (targetKey === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const targetEl = document.getElementById(targetKey);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      }
      // Keep the address bar strictly clean
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  // 2. Header background transition on scroll
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // 3. Interactive Lightbox (Enlarge Images on Click)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".lightbox-close");
  const zoomTriggers = document.querySelectorAll("[data-lightbox]");

  zoomTriggers.forEach((item) => {
    item.addEventListener("click", () => {
      const imgSrc = item.getAttribute("data-lightbox");
      const caption = item.getAttribute("data-caption") || "";
      lightboxImg.src = imgSrc;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // 4. Interactive Reader & Code Modals
  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
      }
    });
  });

  document.querySelectorAll(".text-modal").forEach((modal) => {
    const closeModalBtn = modal.querySelector(".text-modal-close");
    closeModalBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox.classList.contains("open")) closeLightbox();
      document.querySelectorAll(".text-modal.open").forEach((m) => {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      });
    }
  });

  // 5. Interactive Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 6. Copy Email Interaction
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const email = copyBtn.getAttribute("data-email");
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Copied to clipboard ✓";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2200);
      });
    });
  }
});
