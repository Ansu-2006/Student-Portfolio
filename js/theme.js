(function () {
  const body = document.body;
  localStorage.removeItem("portfolio-theme");
  const initialTheme = "light";

  function applyTheme(theme) {
    body.dataset.theme = theme;
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const isDark = theme === "dark";
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("aria-pressed", isDark ? "true" : "false");
      const icon = button.querySelector(".theme-icon");
      if (icon) icon.textContent = isDark ? "☀" : "◐";
    });
  }

  applyTheme(initialTheme);

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  });
})();
