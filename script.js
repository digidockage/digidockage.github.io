(() => {
  const organization = "digidockage";
  const endpoint = `https://api.github.com/orgs/${organization}/repos?type=public&sort=updated&per_page=100`;
  const list = document.getElementById("repo-list");
  const status = document.getElementById("repo-status");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector("[data-theme-label]");
  const excludedRepositories = new Set([
    ".github",
    "digidockage.github.io",
    "brand-assets"
  ]);

  if (themeToggle && themeLabel) {
    const updateThemeToggle = () => {
      const activeTheme = document.documentElement.dataset.theme || "dark";
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      themeLabel.textContent = nextTheme === "dark" ? "Dark" : "Light";
      themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      themeToggle.title = `Switch to ${nextTheme} theme`;
    };

    themeToggle.addEventListener("click", () => {
      const activeTheme = document.documentElement.dataset.theme || "dark";
      const nextTheme = activeTheme === "dark" ? "light" : "dark";

      document.documentElement.dataset.theme = nextTheme;
      try {
        localStorage.setItem("digidockage-theme", nextTheme);
      } catch (error) {
        console.warn("Theme preference could not be saved.", error);
      }
      updateThemeToggle();
    });

    updateThemeToggle();
  }

  if (!list || !status) return;

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const renderRepositories = (repositories) => {
    const visibleRepositories = repositories.filter(
      (repo) => !excludedRepositories.has(repo.name)
    );

    if (visibleRepositories.length === 0) {
      status.textContent = "No public repositories to show yet.";
      return;
    }

    status.textContent = "";
    const fragment = document.createDocumentFragment();

    visibleRepositories.forEach((repo) => {
      const item = makeElement("li", "repo-item");
      const main = makeElement("div", "repo-main");
      const name = makeElement("a", "repo-name", repo.name);
      name.href = repo.html_url;
      name.target = "_blank";
      name.rel = "noopener noreferrer";
      main.append(name);

      if (repo.description) {
        main.append(makeElement("p", "repo-description", repo.description));
      }

      const metadata = makeElement("div", "repo-meta");
      if (repo.language) {
        const language = makeElement("span", "", repo.language);
        const dot = makeElement("span", "language-dot");
        dot.setAttribute("aria-hidden", "true");
        language.prepend(dot);
        metadata.append(language);
      }
      if (repo.archived) metadata.append(makeElement("span", "", "Archived"));
      if (metadata.childElementCount > 0) main.append(metadata);

      const open = makeElement("a", "repo-open", "View repository ↗");
      open.href = repo.html_url;
      open.target = "_blank";
      open.rel = "noopener noreferrer";
      open.setAttribute("aria-label", `View ${repo.name} repository on GitHub`);

      item.append(main, open);
      fragment.append(item);
    });

    list.replaceChildren(fragment);
  };

  fetch(endpoint, {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
      return response.json();
    })
    .then((repositories) => {
      if (!Array.isArray(repositories)) throw new Error("Unexpected repository response");
      renderRepositories(repositories);
    })
    .catch(() => {
      status.replaceChildren();
      const message = makeElement("span", "repo-error", "The repository list could not be loaded right now. ");
      const link = makeElement("a", "", "Browse all public repositories on GitHub.");
      link.href = `https://github.com/orgs/${organization}/repositories`;
      message.append(link);
      status.append(message);
    });
})();
