/**
 * ============================================================================
 * GALLERY MODULE — Memory Gallery & Full-Screen Lightbox
 * ============================================================================
 */

window.GiftGallery = (function () {
  const cfg = window.GIFT_CONFIG.gallery || {};
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  let lastFocusedEl = null;

  function openLightbox(photo, triggerEl) {
    if (!lightbox || !lightboxImg) return;
    lastFocusedEl = triggerEl || null;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt || photo.caption || "Memory photo";
    if (lightboxCaption) {
      lightboxCaption.textContent = photo.caption || "";
    }
    lightbox.hidden = false;
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function render() {
    if (!grid) return;
    grid.innerHTML = "";

    const photos = cfg.photos || [];
    photos.forEach((photo) => {
      const card = document.createElement("figure");
      const styleClass = photo.style ? `style-${photo.style}` : "style-polaroid";
      card.className = `memory-card ${styleClass}`;
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View memory: ${photo.caption || photo.alt || "Photo"}`);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.caption || "New Year memory";
      img.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.className = "memory-caption";
      caption.textContent = photo.caption || "";

      card.appendChild(img);
      card.appendChild(caption);

      card.addEventListener("click", () => openLightbox(photo, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(photo, card);
        }
      });

      grid.appendChild(card);
    });
  }

  function init() {
    render();

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  return { init, render, closeLightbox };
})();
