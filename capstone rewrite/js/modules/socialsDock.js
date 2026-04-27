export function initSocialsDock(dom, { isReducedMotion }) {
  const { socialsDock } = dom;
  if (!socialsDock) return;

  const items = [...socialsDock.querySelectorAll(".dock-item")];
  if (!items.length) return;

  function resetScale() {
    items.forEach((item) => {
      item.style.setProperty("--dock-scale", "1");
    });
  }

  socialsDock.addEventListener("mousemove", (event) => {
    if (isReducedMotion()) {
      resetScale();
      return;
    }

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const distance = Math.abs(event.clientX - centerX);

      const scale = distance < 140 ? 1.45 - (distance / 140) * 0.45 : 1;

      item.style.setProperty(
        "--dock-scale",
        String(Math.max(1, Math.min(1.45, scale)))
      );
    });
  });

  socialsDock.addEventListener("mouseleave", resetScale);
}