(function (global) {
  "use strict";

  let audioCtx = null;
  let isMuted = false;

  function ensureContext() {
    if (isMuted) return null;
    const AudioContextClass = global.AudioContext || global.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, volume, type) {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playTap() {
    playTone(440, 0, 0.08, 0.08, "sine");
  }

  function playCorrect() {
    // Gentle C-major pentatonic chime
    playTone(523.25, 0, 0.2, 0.14, "triangle");
    playTone(659.25, 0.11, 0.22, 0.14, "triangle");
    playTone(783.99, 0.22, 0.34, 0.15, "triangle");
  }

  function playTryAgain() {
    // Soft, warm wooden marimba-like note (never harsh)
    playTone(329.63, 0, 0.16, 0.09, "sine");
    playTone(293.66, 0.1, 0.22, 0.08, "sine");
  }

  function playComplete() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, idx * 0.1, 0.35, 0.14, "triangle");
    });
  }

  function getHindiVoice() {
    if (!("speechSynthesis" in global)) return null;
    const voices = global.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === "hi-in") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("hi")) ||
      null
    );
  }

  function speak(text) {
    if (isMuted) return;
    if (!("speechSynthesis" in global)) return;

    try {
      global.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "hi-IN";
      const hindiVoice = getHindiVoice();
      if (hindiVoice) {
        utterance.voice = hindiVoice;
      }
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.9;
      global.speechSynthesis.speak(utterance);
    } catch (_) {
      // Speech is strictly optional; ignore if blocked or unavailable.
    }
  }

  function stopSpeech() {
    if ("speechSynthesis" in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function setMuted(muted) {
    isMuted = Boolean(muted);
    if (isMuted) {
      stopSpeech();
    } else {
      ensureContext();
    }
  }

  function getMuted() {
    return isMuted;
  }

  global.SunnyGarden = global.SunnyGarden || {};
  global.SunnyGarden.Audio = {
    unlock: ensureContext,
    playTap,
    playCorrect,
    playTryAgain,
    playComplete,
    speak,
    stopSpeech,
    setMuted,
    getMuted
  };
})(window);
