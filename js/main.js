(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const LANG_COLORS = {
    Rust: "#C2410C",
    "C#": "#15803D",
    Go: "#0284C7",
    Python: "#2563EB",
    JavaScript: "#CA8A04",
    PowerShell: "#4F46E5",
    Tools: "#64748B"
  };

  const ICONS = {
    star: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.8l1.92 3.89 4.29.62-3.1 3.03.73 4.27L8 11.6l-3.84 2.01.73-4.27-3.1-3.03 4.29-.62L8 1.8z"/></svg>',
    fork: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.75"/><circle cx="11.5" cy="3.5" r="1.75"/><circle cx="8" cy="12.5" r="1.75"/><path d="M4.5 5.25v1.5A2.25 2.25 0 006.75 9h2.5a2.25 2.25 0 002.25-2.25v-1.5M8 9v1.75"/></svg>',
    external: '<svg class="card-ext-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.25 3.5h6.25v6.25M12.5 3.5L5 11"/></svg>',
    sun: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="3.5"/><path d="M10 2.25v1.5M10 16.25v1.5M3.75 10h-1.5M17.75 10h-1.5M4.52 4.52l1.06 1.06M14.42 14.42l1.06 1.06M15.48 4.52l-1.06 1.06M5.58 14.42l-1.06 1.06"/></svg>',
    moon: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.2 12.1A6.5 6.5 0 017.9 3.8a6.75 6.75 0 108.3 8.3z"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Light default + persisted toggle)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById("theme-toggle");

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (persist) {
      try {
        localStorage.setItem("li5bo5-theme", theme);
      } catch (_) {}
    }
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? "切换到浅色模式" : "切换到深色模式");
      themeBtn.innerHTML = (isDark ? ICONS.sun : ICONS.moon) + "<span>" + (isDark ? "浅色" : "深色") + "</span>";
    }
  }

  applyTheme(getTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(getTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* ------------------------------------------------------------------------
     Populate Profile & Stats
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    const setText = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("hero-name", p.name);
    setText("hero-headline", p.headline);
    setText("hero-summary", p.summary);
    setText("stat-stars", p.stats.stars + "+");
    setText("stat-repos", String(p.stats.originalRepos));

    const actionsEl = document.getElementById("hero-actions");
    if (actionsEl && p.email) {
      const mailLink = document.createElement("a");
      mailLink.className = "btn btn-secondary";
      mailLink.href = "mailto:" + p.email;
      mailLink.textContent = "联系邮箱";
      actionsEl.appendChild(mailLink);
    }
  }

  /* ------------------------------------------------------------------------
     Render Featured Native Desktop Projects
     ------------------------------------------------------------------------ */
  function renderFeatured() {
    const container = document.getElementById("featured-grid");
    if (!container) return;

    container.innerHTML = data.featuredProjects
      .map(function (proj, index) {
        const sizeClass =
          index === 0
            ? "project-card--flagship"
            : index === 1
              ? "project-card--companion"
              : "project-card--compact";
        const color = LANG_COLORS[proj.language] || "#64748B";
        const specsHtml = proj.specs
          .map(function (s) {
            return '<span class="spec-tag">' + escapeHtml(s) + "</span>";
          })
          .join("");

        const metricsHtml =
          proj.stars > 0
            ? '<div class="card-metrics">' +
              '<span class="metric-pill" title="GitHub Stars">' + ICONS.star + proj.stars + "</span>" +
              (proj.forks > 0
                ? '<span class="metric-pill" title="GitHub Forks">' + ICONS.fork + proj.forks + "</span>"
                : "") +
              "</div>"
            : '<div class="card-metrics"><span class="metric-pill">' + escapeHtml(proj.updated.slice(0, 7)) + "</span></div>";

        return (
          '<article class="project-card ' + sizeClass + '">' +
          "<div>" +
          '<div class="card-top">' +
          '<div class="card-title-group">' +
          '<a class="card-title-link" href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(proj.name) +
          ICONS.external +
          "</a>" +
          '<span class="card-highlight">' + escapeHtml(proj.highlight) + "</span>" +
          "</div>" +
          metricsHtml +
          "</div>" +
          '<p class="card-desc">' + escapeHtml(proj.description) + "</p>" +
          "</div>" +
          '<div class="card-footer">' +
          '<div class="spec-tags">' + specsHtml + "</div>" +
          '<span class="lang-badge"><span class="lang-dot" style="background:' + color + '"></span>' + escapeHtml(proj.language) + "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render Filterable Repository Index
     ------------------------------------------------------------------------ */
  let activeFilter = "all";

  function filterRepos(filterKey) {
    return data.repositories.filter(function (repo) {
      if (filterKey === "all") return true;
      if (filterKey === "rust") return repo.language === "Rust";
      return repo.category === filterKey;
    });
  }

  function renderFilterCounts() {
    const counts = {
      all: data.repositories.length,
      desktop: filterRepos("desktop").length,
      rust: filterRepos("rust").length,
      automation: filterRepos("automation").length
    };
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      const key = btn.getAttribute("data-filter");
      const badge = btn.querySelector(".filter-count");
      if (badge && key in counts) {
        badge.textContent = String(counts[key]);
      }
    });
  }

  function renderRepos() {
    const listEl = document.getElementById("repo-index");
    if (!listEl) return;

    const list = filterRepos(activeFilter);
    listEl.innerHTML = list
      .map(function (repo) {
        const color = LANG_COLORS[repo.language] || "#64748B";
        return (
          '<a class="repo-row" href="' + escapeHtml(repo.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="repo-name">' + escapeHtml(repo.name) + "</span>" +
          '<span class="repo-desc">' + escapeHtml(repo.description) + "</span>" +
          '<span class="lang-badge repo-lang-cell"><span class="lang-dot" style="background:' + color + '"></span>' + escapeHtml(repo.language) + "</span>" +
          '<span class="repo-meta-num" title="Stars">' + ICONS.star + repo.stars + "</span>" +
          '<span class="repo-date">' + escapeHtml(repo.updated) + "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderRepos();
    });
  });

  /* ------------------------------------------------------------------------
     Render Engineering Principles & Language Distribution
     ------------------------------------------------------------------------ */
  function renderCraft() {
    const principlesEl = document.getElementById("principles-list");
    if (principlesEl) {
      principlesEl.innerHTML = data.principles
        .map(function (item) {
          return (
            '<li class="principle-item">' +
            '<h3 class="principle-title">' + escapeHtml(item.title) + "</h3>" +
            '<p class="principle-detail">' + escapeHtml(item.detail) + "</p>" +
            "</li>"
          );
        })
        .join("");
    }

    const barEl = document.getElementById("lang-bar");
    const listEl = document.getElementById("lang-list");
    const total = data.languages.reduce(function (sum, item) {
      return sum + item.count;
    }, 0);

    if (barEl && total > 0) {
      barEl.innerHTML = data.languages
        .map(function (item) {
          const pct = ((item.count / total) * 100).toFixed(1);
          return (
            '<span class="lang-bar-seg" style="width:' + pct + '%;background:' + item.color + '" title="' +
            escapeHtml(item.name) + " (" + item.count + ' 个项目)"></span>'
          );
        })
        .join("");
    }

    if (listEl) {
      listEl.innerHTML = data.languages
        .map(function (item) {
          return (
            '<li class="lang-row">' +
            '<span class="lang-row-left"><span class="lang-dot" style="background:' + item.color + '"></span>' +
            escapeHtml(item.name) +
            '<span class="lang-row-count">' + item.count + "</span></span>" +
            '<span class="lang-row-right">' + escapeHtml(item.stack) + "</span>" +
            "</li>"
          );
        })
        .join("");
    }
  }

  // Init page
  renderProfile();
  renderFeatured();
  renderFilterCounts();
  renderRepos();
  renderCraft();
})();
