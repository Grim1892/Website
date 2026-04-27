import { STORAGE_KEYS } from "./storage.js";
import { createVisualizer } from "./visualizer.js";

export function initAudio(dom, { isReducedMotion }) {
  const {
    bgMusic,
    musicToggle,
    musicIcon,
    musicProgress,
    musicVolume,
    currentTimeEl,
    durationEl,
    musicVisualizer,
  } = dom;

  const visualizer = createVisualizer(musicVisualizer);
  visualizer.build();

  if (!bgMusic) {
    return {
      tryPlay: async () => false,
      syncMotionPreference() {},
      updateIcon() {},
    };
  }

  let savedVolume = Number(localStorage.getItem(STORAGE_KEYS.musicVolume));
  if (!Number.isFinite(savedVolume)) savedVolume = 0.35;

  let audioContext = null;
  let analyser = null;
  let sourceNode = null;
  let frequencyData = null;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function updateIcon() {
    if (!musicIcon) return;
    musicIcon.className = bgMusic.paused
      ? "fa-solid fa-play"
      : "fa-solid fa-pause";
  }

  function shouldAnimateVisualizer() {
    return !isReducedMotion() && !bgMusic.paused;
  }

  async function setupAnalyser() {
    if (analyser) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioContext = new AudioContextClass();
    sourceNode = audioContext.createMediaElementSource(bgMusic);
    analyser = audioContext.createAnalyser();

    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    sourceNode.connect(analyser);
    analyser.connect(audioContext.destination);

    frequencyData = new Uint8Array(analyser.frequencyBinCount);
  }

  async function tryPlay() {
    try {
      await setupAnalyser();

      if (audioContext?.state === "suspended") {
        await audioContext.resume();
      }

      await bgMusic.play();
      updateIcon();

      if (analyser && frequencyData) {
        visualizer.start(analyser, frequencyData, shouldAnimateVisualizer);
      }

      return true;
    } catch {
      updateIcon();
      return false;
    }
  }

  function syncMotionPreference() {
    if (isReducedMotion()) {
      visualizer.stop();
      return;
    }

    if (!bgMusic.paused && analyser && frequencyData) {
      visualizer.start(analyser, frequencyData, shouldAnimateVisualizer);
    }
  }

  bgMusic.volume = savedVolume;

  if (musicVolume) {
    musicVolume.value = String(savedVolume);
  }

  bgMusic.addEventListener("loadedmetadata", () => {
    if (durationEl) {
      durationEl.textContent = formatTime(bgMusic.duration);
    }
  });

  bgMusic.addEventListener("timeupdate", () => {
    if (currentTimeEl) {
      currentTimeEl.textContent = formatTime(bgMusic.currentTime);
    }

    if (musicProgress && bgMusic.duration) {
      musicProgress.value = String((bgMusic.currentTime / bgMusic.duration) * 100);
    }
  });

  ["play", "pause", "ended"].forEach((eventName) => {
    bgMusic.addEventListener(eventName, () => {
      updateIcon();

      if (eventName === "play") {
        if (analyser && frequencyData && !isReducedMotion()) {
          visualizer.start(analyser, frequencyData, shouldAnimateVisualizer);
        }
      } else {
        visualizer.stop();
      }
    });
  });

  musicToggle?.addEventListener("click", async () => {
    if (bgMusic.paused) {
      await tryPlay();
    } else {
      bgMusic.pause();
      updateIcon();
    }
  });

  musicProgress?.addEventListener("input", () => {
    if (!bgMusic.duration) return;
    bgMusic.currentTime = (Number(musicProgress.value) / 100) * bgMusic.duration;
  });

  musicVolume?.addEventListener("input", () => {
    const nextVolume = Number(musicVolume.value);
    bgMusic.volume = nextVolume;
    localStorage.setItem(STORAGE_KEYS.musicVolume, String(nextVolume));
  });

  return {
    tryPlay,
    syncMotionPreference,
    updateIcon,
  };
}