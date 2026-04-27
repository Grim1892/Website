export function initCommandPalette(dom, { panels }) {
  const commandPalette = document.getElementById("commandPalette");
  const commandInput = document.getElementById("commandPaletteInput");
  const commandList = document.getElementById("commandPaletteList");
  const commandEmpty = document.getElementById("commandPaletteEmpty");

  if (!commandPalette || !commandInput || !commandList) {
    console.warn("Command palette elements were not found.");
    return;
  }

  const commandButtons = [...commandList.querySelectorAll("[data-command]")];

  const shortcutMap = {
    1: "home",
    2: "about",
    3: "projects",
    4: "contact",
    m: "music",
    l: "light",
    r: "motion",
  };

  let activeIndex = 0;
  let visibleButtons = [...commandButtons];

  function isPaletteOpen() {
    return !commandPalette.hidden;
  }

  function isTypingTarget(target) {
    const tagName = target.tagName?.toLowerCase();

    return (
      tagName === "input" ||
      tagName === "textarea" ||
      tagName === "select" ||
      target.isContentEditable
    );
  }

  function openPalette() {
    commandPalette.hidden = false;
    commandInput.value = "";
    filterCommands();

    requestAnimationFrame(() => {
      commandInput.focus();
    });
  }

  function closePalette() {
    commandPalette.hidden = true;
    activeIndex = 0;
  }

  function togglePalette() {
    if (isPaletteOpen()) {
      closePalette();
    } else {
      openPalette();
    }
  }

  function updateActiveButton() {
    visibleButtons.forEach((button, index) => {
      button.classList.toggle("is-active", index === activeIndex);
    });

    visibleButtons[activeIndex]?.scrollIntoView({
      block: "nearest",
    });
  }

  function filterCommands() {
    const searchTerm = commandInput.value.trim().toLowerCase();

    visibleButtons = commandButtons.filter((button) => {
      const commandText = button.textContent.toLowerCase();
      const keywords = button.dataset.keywords?.toLowerCase() || "";
      const hotkey = button.dataset.hotkey?.toLowerCase() || "";

      const isMatch =
        commandText.includes(searchTerm) ||
        keywords.includes(searchTerm) ||
        hotkey.includes(searchTerm);

      button.hidden = !isMatch;

      return isMatch;
    });

    activeIndex = 0;

    if (commandEmpty) {
      commandEmpty.hidden = visibleButtons.length > 0;
    }

    updateActiveButton();
  }

  function toggleCheckbox(checkbox) {
    if (!checkbox) return;

    checkbox.checked = !checkbox.checked;
    checkbox.dispatchEvent(new Event("change"));
  }

  function runCommand(commandName) {
    closePalette();

    if (commandName === "home") {
      panels.open("home");
      return;
    }

    if (commandName === "about") {
      panels.open("about");
      return;
    }

    if (commandName === "projects") {
      panels.open("projects");
      return;
    }

    if (commandName === "contact") {
      panels.open("contact");
      return;
    }

    if (commandName === "music") {
      dom.musicToggle?.click();
      return;
    }

    if (commandName === "light") {
      toggleCheckbox(dom.lightModeToggle);
      return;
    }

    if (commandName === "motion") {
      toggleCheckbox(dom.reduceMotionToggle);
    }
  }

  function syncHotkeyLabels() {
    commandButtons.forEach((button) => {
      const hotkeyLabel = button.querySelector(".command-palette__hotkey");

      if (!hotkeyLabel) return;

      hotkeyLabel.textContent = button.dataset.hotkey || "";
    });
  }

  syncHotkeyLabels();

  commandInput.addEventListener("input", filterCommands);

  commandButtons.forEach((button) => {
    button.addEventListener("click", () => {
      runCommand(button.dataset.command);
    });
  });

  commandPalette.addEventListener("click", (event) => {
    if (event.target === commandPalette) {
      closePalette();
    }
  });

  window.addEventListener(
    "keydown",
    (event) => {
      const key = event.key.toLowerCase();

      const isCommandShortcut =
        ((event.ctrlKey || event.metaKey) && key === "k") ||
        (event.altKey && key === "k");

      if (isCommandShortcut) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        togglePalette();
        return;
      }

      if (isPaletteOpen()) {
        if (event.key === "Escape") {
          event.preventDefault();
          closePalette();
          return;
        }

        if (event.key === "ArrowDown") {
          event.preventDefault();

          activeIndex += 1;

          if (activeIndex >= visibleButtons.length) {
            activeIndex = 0;
          }

          updateActiveButton();
          return;
        }

        if (event.key === "ArrowUp") {
          event.preventDefault();

          activeIndex -= 1;

          if (activeIndex < 0) {
            activeIndex = visibleButtons.length - 1;
          }

          updateActiveButton();
          return;
        }

        if (event.key === "Enter") {
          event.preventDefault();
          visibleButtons[activeIndex]?.click();
        }

        return;
      }

      if (isTypingTarget(event.target)) return;

      const commandName = shortcutMap[key];

      if (!commandName) return;

      event.preventDefault();
      runCommand(commandName);
    },
    true
  );
}