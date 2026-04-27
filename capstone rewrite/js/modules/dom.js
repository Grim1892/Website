export function getDom() {
  return {
    body: document.body,
    layout: document.getElementById("layout"),
    introScreen: document.getElementById("introScreen"),
    bgVideo: document.querySelector(".bg-video"),

    tabs: [...document.querySelectorAll(".tab")],
    panels: [...document.querySelectorAll(".panel")],

    reduceMotionToggle: document.getElementById("reduceMotionToggle"),
    lightModeToggle: document.getElementById("lightModeToggle"),

    bgMusic: document.getElementById("bgMusic"),
    musicToggle: document.getElementById("musicToggle"),
    musicIcon: document.getElementById("musicIcon"),
    musicProgress: document.getElementById("musicProgress"),
    musicVolume: document.getElementById("musicVolume"),
    currentTimeEl: document.getElementById("currentTime"),
    durationEl: document.getElementById("duration"),
    musicVisualizer: document.getElementById("musicVisualizer"),

    socialsDock: document.getElementById("socialsDock"),
  };
}