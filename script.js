// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
    const readBtn = document.getElementById('read-more');
    const aboutMore = document.getElementById('about-more');
    if (!readBtn) {
        console.warn('read-more button not found');
        return;
    }
    if (!aboutMore) {
        console.warn('about-more element not found');
        return;
    }

    // Ensure initial state matches HTML (collapsed)
    aboutMore.classList.add('collapsed');
    aboutMore.setAttribute('aria-hidden', 'true');
    readBtn.setAttribute('aria-expanded', 'false');
    readBtn.textContent = 'Read more';

    readBtn.addEventListener('click', () => {
        const isCollapsed = aboutMore.classList.toggle('collapsed');
        aboutMore.setAttribute('aria-hidden', String(isCollapsed));
        const expanded = !isCollapsed;
        readBtn.textContent = expanded ? 'Read less' : 'Read more';
        readBtn.setAttribute('aria-expanded', String(expanded));
    });
});

// ...existing code...
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", theme);
  }

  // initialize theme: saved -> system -> light
  const saved = localStorage.getItem("theme");
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
});