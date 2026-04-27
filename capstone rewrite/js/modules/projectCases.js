export function initProjectCases() {
  const projectCases = [...document.querySelectorAll(".project-case")];

  if (!projectCases.length) return;

  function closeProjectCase(projectCase) {
    const button = projectCase.querySelector(".project-case__header");

    projectCase.classList.remove("is-open");

    if (button) {
      button.setAttribute("aria-expanded", "false");
    }
  }

  function openProjectCase(projectCase) {
    const button = projectCase.querySelector(".project-case__header");

    projectCases.forEach((otherProjectCase) => {
      if (otherProjectCase !== projectCase) {
        closeProjectCase(otherProjectCase);
      }
    });

    projectCase.classList.add("is-open");

    if (button) {
      button.setAttribute("aria-expanded", "true");
    }
  }

  projectCases.forEach((projectCase) => {
    const button = projectCase.querySelector(".project-case__header");

    if (!button) return;

    button.addEventListener("click", () => {
      const isOpen = projectCase.classList.contains("is-open");

      if (isOpen) {
        closeProjectCase(projectCase);
      } else {
        openProjectCase(projectCase);
      }
    });
  });
}