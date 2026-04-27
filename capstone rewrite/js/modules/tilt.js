export function initTilt(dom, { isReducedMotion, getCurrentPanelId }) {
  const { layout } = dom;

  if (!layout) {
    return {
      reset() {},
    };
  }

  let currentRotateX = 0;
  let currentRotateY = 0;
  let targetRotateX = 0;
  let targetRotateY = 0;

  const rotateStrength = 3.2;
  const tiltEase = 0.08;
  const settleEase = 0.18;

  function tiltIsEnabled() {
    return !isReducedMotion() && getCurrentPanelId() === "home";
  }

  function isInsideUi(target) {
    if (!(target instanceof Element)) return false;

    return Boolean(
      target.closest(
        ".card, .panel, .profile-tabs, .music-bar, .socials-dock, a, button, input, textarea, select, label"
      )
    );
  }

  function reset() {
    targetRotateX = 0;
    targetRotateY = 0;
  }

  function animateTilt() {
    if (!tiltIsEnabled()) {
      currentRotateX += (0 - currentRotateX) * settleEase;
      currentRotateY += (0 - currentRotateY) * settleEase;
    } else {
      currentRotateX += (targetRotateX - currentRotateX) * tiltEase;
      currentRotateY += (targetRotateY - currentRotateY) * tiltEase;
    }

    layout.style.transform =
      `perspective(1400px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg)`;

    requestAnimationFrame(animateTilt);
  }

  document.addEventListener("mousemove", (event) => {
    if (!tiltIsEnabled() || isInsideUi(event.target)) {
      reset();
      return;
    }

    const rect = layout.getBoundingClientRect();

    const percentX = Math.max(
      -1,
      Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
    );

    const percentY = Math.max(
      -1,
      Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
    );

    targetRotateY = percentX * rotateStrength;
    targetRotateX = percentY * -rotateStrength;
  });

  document.addEventListener("mouseleave", reset);

  animateTilt();

  return {
    reset,
  };
}