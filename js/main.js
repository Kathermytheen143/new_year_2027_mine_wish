/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER — Magical Gift Box (New Year 2027)
 * ============================================================================
 */

(function () {
  const cfg = window.GIFT_CONFIG;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Helpers
  const $ = (id) => document.getElementById(id);

  function formatTemplate(str) {
    return (str || "")
      .replace(/\{recipient\}/g, cfg.recipientName || "Friend")
      .replace(/\{sender\}/g, cfg.senderName || "With Love")
      .replace(/\{year\}/g, cfg.year || "2027");
  }

  // Typing utility with cancel handle
  let wishTimer = null;
  let letterTimer = null;

  function typeText(el, text, speed, onComplete, timerRefSetter) {
    if (!el) return;
    if (prefersReducedMotion) {
      el.textContent = text;
      if (onComplete) onComplete();
      return;
    }
    el.textContent = "";
    let index = 0;
    const step = () => {
      if (index < text.length) {
        el.textContent += text.charAt(index);
        index += 1;
        const id = setTimeout(step, speed);
        timerRefSetter(id);
      } else if (onComplete) {
        onComplete();
      }
    };
    step();
  }

  // --------------------------------------------------------------------------
  // Hydrate Static Text from config.js
  // --------------------------------------------------------------------------
  function hydrateContent() {
    if ($("welcome-heading")) $("welcome-heading").textContent = cfg.welcome.heading;
    if ($("welcome-subtitle")) $("welcome-subtitle").textContent = cfg.welcome.subtitle;
    if ($("touch-message")) $("touch-message").textContent = cfg.welcome.instruction;

    if ($("celebration-banner")) $("celebration-banner").textContent = cfg.celebration.bannerText;
    if ($("celebration-greeting")) {
      $("celebration-greeting").textContent = formatTemplate(cfg.celebration.greetingTemplate);
    }

    const toGalleryBtn = $("to-gallery-btn");
    if (toGalleryBtn && toGalleryBtn.querySelector("span")) {
      toGalleryBtn.querySelector("span").textContent = cfg.celebration.ctaButtonText;
    }

    if ($("gallery-title")) $("gallery-title").textContent = cfg.gallery.title;
    if ($("gallery-subtitle")) $("gallery-subtitle").textContent = cfg.gallery.subtitle;

    if ($("letter-title")) $("letter-title").textContent = cfg.letter.title;
    if ($("letter-prompt")) $("letter-prompt").textContent = cfg.letter.tapPrompt;
    if ($("skip-typing-btn")) $("skip-typing-btn").textContent = cfg.letter.skipTypingLabel;

    if ($("make-wish-title")) $("make-wish-title").textContent = cfg.makeAWish.title;
    if ($("make-wish-instruction")) $("make-wish-instruction").textContent = cfg.makeAWish.instruction;

    if ($("ending-title")) $("ending-title").textContent = cfg.ending.title;
    if ($("ending-lines")) {
      $("ending-lines").innerHTML = (cfg.ending.lines || [])
        .map((line) => `<p>${line}</p>`)
        .join("");
    }
    if ($("ending-signature")) {
      $("ending-signature").textContent = formatTemplate(cfg.ending.signatureTemplate);
    }
    if ($("replay-btn")) $("replay-btn").textContent = cfg.ending.replayButtonText;
    if ($("share-btn")) $("share-btn").textContent = cfg.ending.shareButtonText;
  }

  // --------------------------------------------------------------------------
  // Secret Letter (Wax Seal Envelope + Rose Petals)
  // --------------------------------------------------------------------------
  let envelopeOpened = false;

  function spawnRosePetals() {
    const container = $("petals-container");
    if (!container || prefersReducedMotion) return;
    container.innerHTML = "";
    const count = window.innerWidth < 768 ? 14 : 24;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${4.5 + Math.random() * 3.5}s`;
      petal.style.animationDelay = `${Math.random() * 2.2}s`;
      container.appendChild(petal);
    }
  }

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    const envelope = $("envelope");
    const letterText = $("letter-text");
    const skipBtn = $("skip-typing-btn");
    const fullLetter = formatTemplate(cfg.letter.body);

    envelope?.classList.add("is-open");
    window.GiftAudio?.playEnvelope();
    spawnRosePetals();

    if (skipBtn && !prefersReducedMotion) {
      skipBtn.hidden = false;
      skipBtn.onclick = (e) => {
        e.stopPropagation();
        clearTimeout(letterTimer);
        if (letterText) letterText.textContent = fullLetter;
        skipBtn.hidden = true;
      };
    }

    typeText(
      letterText,
      fullLetter,
      cfg.animations?.letterTypingSpeedMs || 22,
      () => {
        if (skipBtn) skipBtn.hidden = true;
      },
      (id) => {
        letterTimer = id;
      }
    );
  }

  function setupEnvelope() {
    const envelope = $("envelope");
    if (!envelope) return;
    envelope.addEventListener("click", openEnvelope);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  // --------------------------------------------------------------------------
  // Five Mini Surprise Gift Boxes
  // --------------------------------------------------------------------------
  function renderMiniGifts() {
    const grid = $("mini-gifts-grid");
    if (!grid) return;
    grid.innerHTML = "";

    (cfg.surpriseGifts || []).forEach((gift) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mini-gift-card";
      card.setAttribute("data-anim", gift.animation || "pop-spin");
      card.style.setProperty("--mini-color", gift.color || "#F4CF79");
      card.style.setProperty("--mini-accent", gift.accent || "#663399");
      card.setAttribute("aria-label", `Open ${gift.title} gift box`);

      card.innerHTML = `
        <div class="mini-box-icon" aria-hidden="true">
          <div class="mini-box-lid"></div>
          <div class="mini-box-body"></div>
        </div>
        <h3 class="mini-gift-title">${gift.title}</h3>
        <span class="mini-gift-tap">Tap to open</span>
        <p class="mini-gift-message">${gift.message}</p>
      `;

      card.addEventListener("click", () => {
        if (card.classList.contains("is-opened")) return;
        card.classList.add("is-opened");
        window.GiftAudio?.playTap(3);
        const rect = card.getBoundingClientRect();
        window.GiftParticles?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, "gold", 16);
      });

      grid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // Make a Wish Interactive Star
  // --------------------------------------------------------------------------
  function setupMakeAWish() {
    const starBtn = $("interactive-star");
    const msgEl = $("wish-granted-msg");
    const layer = $("shooting-star-layer");
    if (!starBtn) return;

    starBtn.addEventListener("click", () => {
      window.GiftAudio?.playOpen();
      const rect = starBtn.getBoundingClientRect();
      window.GiftParticles?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, "gold", 30);

      if (layer && !prefersReducedMotion) {
        const meteor = document.createElement("span");
        meteor.className = "shooting-star";
        meteor.style.top = `${35 + Math.random() * 25}%`;
        meteor.style.left = "0";
        layer.appendChild(meteor);
        setTimeout(() => meteor.remove(), 1400);
      }

      if (msgEl) {
        msgEl.textContent = cfg.makeAWish.wishGrantedMessage;
        msgEl.classList.add("visible");
      }
    });
  }

  // --------------------------------------------------------------------------
  // Reveal Experience, Replay & Share
  // --------------------------------------------------------------------------
  function revealSurpriseExperience() {
    const surpriseEl = $("surprise-experience");
    if (!surpriseEl) return;

    surpriseEl.hidden = false;
    surpriseEl.setAttribute("aria-hidden", "false");

    window.GiftFireworks?.startCelebrationLoop(false);

    const celebrationEl = $("celebration-section");
    celebrationEl?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });

    typeText(
      $("celebration-wish"),
      cfg.celebration.wishMessage,
      cfg.animations?.typingSpeedMs || 32,
      null,
      (id) => {
        wishTimer = id;
      }
    );
  }

  function replaySurprise() {
    clearTimeout(wishTimer);
    clearTimeout(letterTimer);
    window.GiftFireworks?.stop();
    window.GiftGallery?.closeLightbox();

    const surpriseEl = $("surprise-experience");
    if (surpriseEl) {
      surpriseEl.hidden = true;
      surpriseEl.setAttribute("aria-hidden", "true");
    }

    if ($("celebration-wish")) $("celebration-wish").textContent = "";

    // Reset Envelope
    envelopeOpened = false;
    $("envelope")?.classList.remove("is-open");
    if ($("letter-text")) $("letter-text").textContent = "";
    if ($("skip-typing-btn")) $("skip-typing-btn").hidden = true;
    if ($("petals-container")) $("petals-container").innerHTML = "";

    // Reset Mini Gifts & Wish Star
    renderMiniGifts();
    if ($("wish-granted-msg")) {
      $("wish-granted-msg").textContent = "";
      $("wish-granted-msg").classList.remove("visible");
    }

    // Reset 5-touch Gift Box & scroll back to top
    window.GiftBoxController?.reset();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function showToast(message) {
    const toast = $("share-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  async function shareGift() {
    const shareData = {
      title: cfg.ending.shareTitle || "A Little Surprise, Just For You 🎁",
      text: cfg.ending.shareText || "Touch the gift to discover your New Year surprise!",
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Gift link copied! Share it on WhatsApp or anywhere.");
        return;
      } catch (_) {}
    }

    showToast("Copy the page URL from your browser address bar to share!");
  }

  // --------------------------------------------------------------------------
  // Initialize All Modules
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    window.GiftParticles?.init();
    window.GiftGallery?.init();
    window.GiftBoxController?.init(revealSurpriseExperience);
    setupEnvelope();
    renderMiniGifts();
    setupMakeAWish();

    $("to-gallery-btn")?.addEventListener("click", () => {
      $("gallery-section")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    $("replay-btn")?.addEventListener("click", replaySurprise);
    $("share-btn")?.addEventListener("click", shareGift);
  });
})();
