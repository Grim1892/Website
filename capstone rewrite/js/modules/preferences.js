import { STORAGE_KEYS, readStoredBoolean } from "./storage.js";

export function initPreferences(dom, { panels, audio, tilt }) {
  const {
    body,
    bgVideo,
    reduceMotionToggle,
    lightModeToggle,
  } = dom;

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const lightModeQuery = window.matchMedia("(prefers-color-scheme: light)");

  let reduceMotionEnabled =
    readStoredBoolean(STORAGE_KEYS.reduceMotion) ?? reduceMotionQuery.matches;

  let lightModeEnabled =
    readStoredBoolean(STORAGE_KEYS.lightMode) ?? lightModeQuery.matches;

  function applyPreferences() {
    body.classList.toggle("reduce-motion", reduceMotionEnabled);
    body.classList.toggle("light-mode", lightModeEnabled);

    if (reduceMotionToggle) {
      reduceMotionToggle.checked = reduceMotionEnabled;
    }

    if (lightModeToggle) {
      lightModeToggle.checked = lightModeEnabled;
    }

    if (bgVideo) {
      if (reduceMotionEnabled) {
        bgVideo.pause();
      } else {
        bgVideo.play().catch(() => {});
      }
    }

    audio.syncMotionPreference();
  }

  reduceMotionToggle?.addEventListener("change", () => {
    reduceMotionEnabled = reduceMotionToggle.checked;
    localStorage.setItem(
      STORAGE_KEYS.reduceMotion,
      String(reduceMotionEnabled)
    );

    applyPreferences();
    panels.show(panels.getCurrentPanelId());
    tilt.reset();
  });

  lightModeToggle?.addEventListener("change", () => {
    lightModeEnabled = lightModeToggle.checked;
    localStorage.setItem(STORAGE_KEYS.lightMode, String(lightModeEnabled));
    applyPreferences();
  });

  reduceMotionQuery.addEventListener?.("change", (event) => {
    if (readStoredBoolean(STORAGE_KEYS.reduceMotion) !== null) return;

    reduceMotionEnabled = event.matches;
    applyPreferences();
    panels.show(panels.getCurrentPanelId());
    tilt.reset();
  });

  lightModeQuery.addEventListener?.("change", (event) => {
    if (readStoredBoolean(STORAGE_KEYS.lightMode) !== null) return;

    lightModeEnabled = event.matches;
    applyPreferences();
  });

  applyPreferences();

  return {
    isReducedMotion() {
      return reduceMotionEnabled;
    },
    isLightMode() {
      return lightModeEnabled;
    },
  };
}