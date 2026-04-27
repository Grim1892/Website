import { getDom } from "./modules/dom.js";
import { initPanels } from "./modules/panels.js";
import { initAudio } from "./modules/audio.js";
import { initTilt } from "./modules/tilt.js";
import { initSocialsDock } from "./modules/socialsDock.js";
import { initStatusGlow } from "./modules/statusGlow.js";
import { initPreferences } from "./modules/preferences.js";
import { initProjectCases } from "./modules/projectCases.js";
import { initCommandPalette } from "./modules/commandPalette.js";

document.addEventListener("DOMContentLoaded", () => {
  const dom = getDom();

  const isReducedMotion = () => dom.body.classList.contains("reduce-motion");

  const panels = initPanels(dom, { isReducedMotion });
  const audio = initAudio(dom, { isReducedMotion });
  const tilt = initTilt(dom, {
    isReducedMotion,
    getCurrentPanelId: panels.getCurrentPanelId,
  });

  initSocialsDock(dom, { isReducedMotion });
  initStatusGlow();
  initProjectCases();

  initPreferences(dom, {
    panels,
    audio,
    tilt,
  });

  initCommandPalette(dom, { panels });

  panels.show("home");
  audio.updateIcon();

  initIntro(dom, {
    tryPlayMusic: audio.tryPlay,
    isReducedMotion,
  });
});

function initIntro(dom, { tryPlayMusic, isReducedMotion }) {
  const { body, introScreen } = dom;
  if (!introScreen) return;

  function hideIntroScreen() {
    introScreen.classList.add("is-hidden");
    body.classList.remove("intro-active");

    window.setTimeout(() => {
      introScreen.hidden = true;
    }, isReducedMotion() ? 0 : 700);
  }

  async function enterSite() {
    if (introScreen.classList.contains("is-hidden")) return;
    await tryPlayMusic();
    hideIntroScreen();
  }

  introScreen.addEventListener("click", enterSite);

  introScreen.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    enterSite();
  });
}