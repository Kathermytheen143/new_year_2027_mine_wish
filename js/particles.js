/**
 * ============================================================================
 * PARTICLES MODULE — Ambient Stars, Gold Sparkles & Floating Hearts
 * ============================================================================
 */

window.GiftParticles = (function () {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const cfg = window.GIFT_CONFIG.animations || {};

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;
  const baseCount = prefersReducedMotion
    ? 8
    : isMobile
      ? (cfg.particleCountMobile || 26)
      : (cfg.particleCountDesktop || 55);

  let width = 0;
  let height = 0;
  let ambientParticles = [];
  let burstParticles = [];
  let rafId = null;
  let intensity = 1;

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createAmbient() {
    const colors = ["#F4CF79", "#FFF5FA", "#F29BC2"];
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.65 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function burst(x, y, type = "gold", count = 20) {
    if (prefersReducedMotion || !ctx) return;
    const palette =
      type === "heart"
        ? ["#F29BC2", "#FF8DA1", "#FFF5FA"]
        : ["#F4CF79", "#FFF5FA", "#F29BC2"];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 3.4 + 1.2;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === "heart" ? 1.5 : 0.4),
        size: type === "heart" ? Math.random() * 6 + 7 : Math.random() * 3 + 1.8,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        type,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function drawHeart(x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.6, 0, s * 1.4);
    ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.4, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    if (!ctx || document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Ambient floating stars/dust
    for (let i = 0; i < ambientParticles.length; i++) {
      const p = ambientParticles[i];
      p.x += p.vx * intensity;
      p.y += p.vy * intensity;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Burst particles (gold / hearts)
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.type === "heart" ? -0.02 : 0.04;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      if (b.type === "heart") {
        drawHeart(b.x, b.y, b.size, b.color, b.alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!ctx || rafId) return;
    rafId = requestAnimationFrame(tick);
  }

  function init() {
    if (!canvas || !ctx) return;
    resize();
    ambientParticles = Array.from({ length: baseCount }, createAmbient);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) start();
    });
    start();
  }

  return {
    init,
    burst,
    setIntensity: (val) => {
      intensity = val;
    }
  };
})();
