/**
 * ============================================================================
 * FIREWORKS & CONFETTI MODULE — Grand Reveal & Celebration Canvas
 * ============================================================================
 */

window.GiftFireworks = (function () {
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let sparks = [];
  let confetti = [];
  let rafId = null;
  let loopTimer = null;
  let isActive = false;

  const colors = ["#F4CF79", "#F29BC2", "#FFF5FA", "#B983FF", "#7CE8FF"];
  const goldColors = ["#F4CF79", "#FFF5FA", "#FFD97D"];

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createFirework(x, y, goldenOnly = false) {
    if (prefersReducedMotion || !ctx) return;
    const palette = goldenOnly ? goldColors : colors;
    const color = palette[Math.floor(Math.random() * palette.length)];
    const count = window.innerWidth < 768 ? 36 : 58;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 4.8 + 1.8;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.014 + 0.012,
        radius: Math.random() * 2.2 + 1.4,
        color
      });
    }
  }

  function spawnConfetti(count = 70) {
    if (prefersReducedMotion || !ctx) return;
    for (let i = 0; i < count; i++) {
      confetti.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.5,
        vy: Math.random() * 2.8 + 1.8,
        w: Math.random() * 8 + 5,
        h: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.15,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function tick() {
    if (!ctx || document.hidden || (!isActive && sparks.length === 0 && confetti.length === 0)) {
      rafId = null;
      if (ctx && !isActive && sparks.length === 0 && confetti.length === 0) {
        ctx.clearRect(0, 0, width, height);
      }
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.985;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.rot += c.vRot;
      if (c.y > height + 30) {
        confetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    rafId = requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (!rafId && ctx) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function launchGrandReveal() {
    resize();
    isActive = true;
    spawnConfetti(window.innerWidth < 768 ? 55 : 95);
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        if (!isActive) return;
        createFirework(
          width * (0.2 + Math.random() * 0.6),
          height * (0.18 + Math.random() * 0.35),
          false
        );
        ensureLoop();
      }, i * 320);
    }
    ensureLoop();
  }

  function startCelebrationLoop(goldenOnly = false) {
    resize();
    isActive = true;
    if (loopTimer) clearInterval(loopTimer);
    loopTimer = setInterval(() => {
      if (document.hidden || !isActive) return;
      createFirework(
        width * (0.15 + Math.random() * 0.7),
        height * (0.15 + Math.random() * 0.4),
        goldenOnly
      );
      ensureLoop();
    }, 1800);
    ensureLoop();
  }

  function stop() {
    isActive = false;
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    sparks = [];
    confetti = [];
    if (ctx) ctx.clearRect(0, 0, width, height);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isActive) ensureLoop();
  });

  return {
    launchGrandReveal,
    startCelebrationLoop,
    stop
  };
})();
