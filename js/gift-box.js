/**
 * ============================================================================
 * GIFT BOX MODULE — Five-Touch Gift Unlock System
 * ============================================================================
 * Tracks 0 -> 5 touches, prevents duplicate touch/click events, animates each
 * stage, and triggers the Grand Reveal only on the 5th interaction.
 */

window.GiftBoxController = (function () {
  const cfg = window.GIFT_CONFIG;
  const maxTouches = cfg.welcome?.maxTouches || 5;

  const giftBox = document.getElementById("gift-box");
  const touchMessage = document.getElementById("touch-message");
  const magicRings = document.getElementById("magic-rings");
  const dotsContainer = document.getElementById("progress-dots");
  const screenFlash = document.getElementById("screen-flash");
  const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll(".dot")) : [];

  let touchCount = 0;
  let isRevealing = false;
  let isOpened = false;
  let lastTapTime = 0;
  let onRevealCallback = null;

  function getBoxCenter() {
    if (!giftBox) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const rect = giftBox.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }

  function updateDots(count) {
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx < count);
    });
    if (dotsContainer) {
      dotsContainer.setAttribute("aria-label", `Unlock progress: ${count} of ${maxTouches}`);
    }
    if (giftBox) {
      giftBox.setAttribute(
        "aria-label",
        `Gift box, touch or press Enter ${maxTouches} times to open. ${count} of ${maxTouches} touches completed.`
      );
    }
  }

  function setMessage(text) {
    if (!touchMessage) return;
    touchMessage.style.opacity = "0";
    setTimeout(() => {
      touchMessage.textContent = text;
      touchMessage.style.opacity = "1";
    }, 120);
  }

  function triggerTransientClass(cls, duration = 650) {
    if (!giftBox) return;
    giftBox.classList.remove(cls);
    void giftBox.offsetWidth;
    giftBox.classList.add(cls);
    setTimeout(() => giftBox.classList.remove(cls), duration);
  }

  function handleTouch(e) {
    if (e && e.type === "keydown") {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
    }

    // Prevent duplicate rapid events or clicks after reveal started
    const now = Date.now();
    if (isRevealing || isOpened || now - lastTapTime < 180) return;
    lastTapTime = now;

    touchCount += 1;
    updateDots(touchCount);

    const center = getBoxCenter();
    const messages = cfg.touchMessages || [];

    if (touchCount === 1) {
      triggerTransientClass("shake-1", 600);
      window.GiftAudio?.playTap(1);
      setMessage(messages[0] || "Hey! Someone left a little surprise for you.");
    } else if (touchCount === 2) {
      giftBox?.classList.add("glow-2");
      triggerTransientClass("bounce-2", 700);
      window.GiftAudio?.playTap(2);
      window.GiftParticles?.burst(center.x, center.y, "gold", 22);
      setMessage(messages[1] || "Curious to know what's inside?");
    } else if (touchCount === 3) {
      giftBox?.classList.add("ribbon-glow-3");
      magicRings?.classList.add("active");
      window.GiftAudio?.playTap(3);
      window.GiftParticles?.burst(center.x, center.y, "heart", 18);
      setMessage(
        messages[2] || "Some gifts are not about what's inside, but who they're meant for."
      );
    } else if (touchCount === 4) {
      giftBox?.classList.add("heartbeat-4");
      document.body.classList.add("dim-stage");
      window.GiftAudio?.playTap(4);
      window.GiftParticles?.setIntensity(1.5);
      setMessage(
        messages[3] || "Just one more touch... Something beautiful is waiting for you."
      );
    } else if (touchCount >= maxTouches) {
      runGrandReveal(center);
    }
  }

  function runGrandReveal(center) {
    isRevealing = true;
    giftBox?.classList.remove("heartbeat-4");
    document.body.classList.remove("dim-stage");
    giftBox?.classList.add("is-opening");

    window.GiftAudio?.playOpen();
    window.GiftParticles?.burst(center.x, center.y, "gold", 42);
    window.GiftParticles?.burst(center.x, center.y, "heart", 24);

    if (screenFlash) {
      screenFlash.classList.remove("active");
      void screenFlash.offsetWidth;
      screenFlash.classList.add("active");
    }

    setTimeout(() => {
      window.GiftAudio?.playCelebration();
      window.GiftFireworks?.launchGrandReveal();
    }, 380);

    setTimeout(() => {
      isRevealing = false;
      isOpened = true;
      if (typeof onRevealCallback === "function") {
        onRevealCallback();
      }
    }, 1150);
  }

  function reset() {
    touchCount = 0;
    isRevealing = false;
    isOpened = false;
    lastTapTime = 0;

    giftBox?.classList.remove(
      "shake-1",
      "glow-2",
      "bounce-2",
      "ribbon-glow-3",
      "heartbeat-4",
      "is-opening"
    );
    magicRings?.classList.remove("active");
    document.body.classList.remove("dim-stage");
    screenFlash?.classList.remove("active");
    window.GiftParticles?.setIntensity(1);

    updateDots(0);
    setMessage(cfg.welcome?.instruction || "Touch the gift to discover your surprise.");
  }

  function init(onReveal) {
    onRevealCallback = onReveal;
    updateDots(0);
    if (giftBox) {
      giftBox.addEventListener("click", handleTouch);
      giftBox.addEventListener("keydown", handleTouch);
    }
  }

  return {
    init,
    reset,
    getTouchCount: () => touchCount
  };
})();
