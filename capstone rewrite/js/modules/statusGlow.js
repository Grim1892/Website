export function initStatusGlow() {
  const status = document.querySelector(".status");
  if (!status) return;

  const originalText = status.dataset.text || status.textContent || "";
  status.dataset.text = originalText;
  status.innerHTML = "";

  [...originalText].forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "glow-char";
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.animationDelay = `${index * 0.08}s`;
    status.appendChild(span);
  });
}