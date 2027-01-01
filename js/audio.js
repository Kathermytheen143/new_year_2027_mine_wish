/**
 * ============================================================================
 * AUDIO MODULE — Background Music on First Interaction + SFX
 * ============================================================================
 * Plays assets/audio/background-music.mp3 on the first valid user gesture
 * (click, touchend, or keydown) so it works reliably on mobile & desktop.
 * Falls back to Web Audio API chimes if local SFX files are absent.
 */

window.GiftAudio = (function () {
  const cfg = window.GIFT_CONFIG.audio || {};
  let isEnabled = false;
  let hasUnlocked = false;
  let audioCtx = null;
  let musicEl = null;
  let musicAvailable = false;
  let padInterval = null;

  const toggleBtn = document.getElementById("audio-toggle");
  const labelEl = toggleBtn ? toggleBtn.querySelector(".audio-label") : null;

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function initMusicElement() {
    if (musicEl || !cfg.backgroundMusic) return;
    const audio = new Audio();
    audio.loop = true;
    audio.volume = cfg.musicVolume ?? 0.35;
    audio.preload = "auto";
    audio.playsInline = true;

    audio.addEventListener("canplaythrough", () => {
      musicAvailable = true;
    });
    audio.addEventListener("error", () => {
      musicAvailable = false;
    });

    audio.src = cfg.backgroundMusic;
    musicEl = audio;
  }

  function playSynthTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
    if (!isEnabled) return;
    ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function startAmbientPad() {
    if (padInterval || musicAvailable) return;
    const chords = [
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66]
    ];
    let idx = 0;
    const playChord = () => {
      if (!isEnabled || musicAvailable) return;
      const chord = chords[idx % chords.length];
      chord.forEach((f, i) => playSynthTone(f, 2.8, "sine", 0.022, i * 0.08));
      idx++;
    };
    playChord();
    padInterval = setInterval(playChord, 3400);
  }

  function stopAmbientPad() {
    if (padInterval) {
      clearInterval(padInterval);
      padInterval = null;
    }
  }

  function tryPlayFile(path, fallbackFn) {
    if (!isEnabled) return;
    if (!path) {
      fallbackFn();
      return;
    }
    try {
      const sfx = new Audio(path);
      sfx.volume = cfg.sfxVolume ?? 0.55;
      sfx.play().catch(() => {
        fallbackFn();
      });
    } catch (_) {
      fallbackFn();
    }
  }

  function updateUI() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", String(isEnabled));
    if (labelEl) {
      labelEl.textContent = isEnabled ? "Sound On" : "Sound Off";
    }
  }

  function attachInteractionListeners() {
    document.addEventListener("touchend", handleFirstInteraction, true);
    document.addEventListener("click", handleFirstInteraction, true);
    document.addEventListener("keydown", handleFirstInteraction, true);
  }

  function removeInteractionListeners() {
    document.removeEventListener("touchend", handleFirstInteraction, true);
    document.removeEventListener("click", handleFirstInteraction, true);
    document.removeEventListener("keydown", handleFirstInteraction, true);
  }

  function enable() {
    if (document.hidden) return;
    isEnabled = true;
    ensureContext();
    initMusicElement();
    if (musicEl) {
      const playPromise = musicEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            hasUnlocked = true;
            musicAvailable = true;
            stopAmbientPad();
            removeInteractionListeners();
          })
          .catch(() => {
            // Keep listeners active if blocked by browser policy so next tap succeeds
          });
      }
    } else {
      hasUnlocked = true;
      startAmbientPad();
      removeInteractionListeners();
    }
    updateUI();
  }

  function disable() {
    isEnabled = false;
    if (musicEl) {
      musicEl.pause();
    }
    stopAmbientPad();
    updateUI();
  }

  function pauseForBackground() {
    if (musicEl && !musicEl.paused) {
      musicEl.pause();
    }
    stopAmbientPad();
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }
  }

  function resumeFromBackground() {
    if (!isEnabled || document.hidden) return;
    ensureContext();
    if (musicEl) {
      const playPromise = musicEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {
          // If browser blocks auto-resume without gesture, next tap will resume
          attachInteractionListeners();
        });
      }
    } else {
      startAmbientPad();
    }
  }

  function toggle() {
    if (isEnabled) {
      disable();
    } else {
      enable();
      playTap(1);
    }
  }

  function handleFirstInteraction() {
    if (hasUnlocked && musicEl && !musicEl.paused) return;
    enable();
  }

  // Start background music on the first valid user gesture (touchend / click / keydown)
  initMusicElement();
  attachInteractionListeners();

  // Pause audio whenever the user leaves the page/tab, switches apps, or locks screen
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseForBackground();
    } else {
      resumeFromBackground();
    }
  });
  window.addEventListener("pagehide", pauseForBackground);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted || !document.hidden) {
      resumeFromBackground();
    }
  });

  function playTap(step = 1) {
    if (!isEnabled) return;
    const baseNotes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const freq = baseNotes[Math.min(step - 1, baseNotes.length - 1)] || 523.25;
    tryPlayFile(cfg.tapSound, () => {
      playSynthTone(freq, 0.35, "triangle", 0.09, 0);
      playSynthTone(freq * 1.5, 0.4, "sine", 0.05, 0.05);
    });
  }

  function playOpen() {
    if (!isEnabled) return;
    tryPlayFile(cfg.openSound, () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playSynthTone(f, 0.55, "sine", 0.08, i * 0.07);
      });
    });
  }

  function playCelebration() {
    if (!isEnabled) return;
    tryPlayFile(cfg.celebrationSound, () => {
      const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      fanfare.forEach((f, i) => {
        playSynthTone(f, 0.8, "triangle", 0.09, i * 0.09);
      });
    });
  }

  function playEnvelope() {
    if (!isEnabled) return;
    tryPlayFile(cfg.envelopeSound, () => {
      playSynthTone(440, 0.45, "sine", 0.06, 0);
      playSynthTone(659.25, 0.65, "sine", 0.06, 0.08);
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggle);
  }

  return {
    toggle,
    enable,
    disable,
    isEnabled: () => isEnabled,
    playTap,
    playOpen,
    playCelebration,
    playEnvelope
  };
})();
