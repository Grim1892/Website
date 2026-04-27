export function initPanels(dom, { isReducedMotion }) {
  const { layout, tabs, panels } = dom;

  if (!layout || !tabs.length || !panels.length) {
    return {
      show() {},
      open() {},
      getCurrentPanelId() {
        return "home";
      },
    };
  }

  let currentPanelId =
    panels.find((panel) => panel.classList.contains("active"))?.id || "home";

  let isAnimating = false;

  const indexMap = Object.fromEntries(
    tabs.map((tab, index) => [tab.dataset.panel, index])
  );

  function setActiveTab(panelId) {
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.panel === panelId);
    });
  }

  function clearAnimationClasses(panel) {
    panel.classList.remove(
      "enter-from-right",
      "enter-from-left",
      "exit-to-left",
      "exit-to-right"
    );
  }

  function show(panelId) {
    panels.forEach((panel) => {
      clearAnimationClasses(panel);
      panel.classList.toggle("active", panel.id === panelId);
    });

    currentPanelId = panelId;
    isAnimating = false;
    setActiveTab(panelId);
    layout.classList.toggle("open", panelId !== "home");
  }

  function transitionTo(nextPanelId) {
    if (nextPanelId === currentPanelId || isAnimating) return;

    const currentPanel = document.getElementById(currentPanelId);
    const nextPanel = document.getElementById(nextPanelId);

    if (!currentPanel || !nextPanel) return;

    if (isReducedMotion()) {
      show(nextPanelId);
      return;
    }

    isAnimating = true;

    const movingForward = indexMap[nextPanelId] > indexMap[currentPanelId];

    setActiveTab(nextPanelId);

    clearAnimationClasses(currentPanel);
    clearAnimationClasses(nextPanel);

    nextPanel.classList.add(
      "active",
      movingForward ? "enter-from-right" : "enter-from-left"
    );

    currentPanel.classList.add(
      movingForward ? "exit-to-left" : "exit-to-right"
    );

    nextPanel.addEventListener(
      "animationend",
      () => {
        currentPanel.classList.remove("active");
        clearAnimationClasses(currentPanel);
        clearAnimationClasses(nextPanel);
        nextPanel.classList.add("active");

        currentPanelId = nextPanelId;
        isAnimating = false;
      },
      { once: true }
    );
  }

  function open(nextPanelId) {
    if (isAnimating) return;

    if (nextPanelId === currentPanelId && nextPanelId !== "home") return;

    if (isReducedMotion() || nextPanelId === "home") {
      show(nextPanelId);
      return;
    }

    if (currentPanelId === "home") {
      panels.forEach((panel) => {
        clearAnimationClasses(panel);
        panel.classList.toggle("active", panel.id === nextPanelId);
      });

      currentPanelId = nextPanelId;
      setActiveTab(nextPanelId);

      requestAnimationFrame(() => {
        layout.classList.add("open");
      });

      return;
    }

    layout.classList.add("open");
    transitionTo(nextPanelId);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      open(tab.dataset.panel);
    });
  });

  setActiveTab(currentPanelId);

  return {
    show,
    open,
    getCurrentPanelId() {
      return currentPanelId;
    },
  };
}