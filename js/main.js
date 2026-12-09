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
    setText("stat-since", String(p.joinedYear));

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

  /* ------------------------------------------------------------------------
     Interactive Windows Terminal Workbench
     ------------------------------------------------------------------------ */
  const termBody = document.getElementById("terminal-body");
  const termInput = document.getElementById("terminal-input");
  const cmdHistory = [];
  let historyIdx = -1;

  const COMMAND_NAMES = ["whoami", "ls", "stack", "bench", "links", "theme", "sync", "help", "clear"];

  function appendLine(html, cls) {
    if (!termBody) return;
    const div = document.createElement("div");
    div.className = "term-line" + (cls ? " " + cls : "");
    div.innerHTML = html;
    termBody.appendChild(div);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function appendPromptLine(cmd) {
    appendLine(
      '<span class="term-prompt-tag">PS</span> <span class="term-path">~\\li5bo5</span>&gt; ' + escapeHtml(cmd),
      "term-cmd"
    );
  }

  async function syncFromGitHub() {
    appendLine('<span class="term-muted">正在向 api.github.com 请求实时数据…</span>');
    const controller = new AbortController();
    const timer = setTimeout(function () {
      controller.abort();
    }, 6000);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/" + data.profile.username, { signal: controller.signal }),
        fetch("https://api.github.com/users/" + data.profile.username + "/repos?per_page=100", { signal: controller.signal })
      ]);
      clearTimeout(timer);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("HTTP " + userRes.status);
      }

      const user = await userRes.json();
      const repos = await reposRes.json();
      const nonForks = repos.filter(function (r) {
        return !r.fork && r.name !== (data.profile.repoName || "li5bo5.github.io");
      });
      const stars = nonForks.reduce(function (acc, r) {
        return acc + (r.stargazers_count || 0);
      }, 0);

      data.profile.stats.stars = stars;
      data.profile.stats.originalRepos = nonForks.length;
      data.profile.stats.publicRepos = user.public_repos || data.profile.stats.publicRepos;
      data.profile.stats.followers = user.followers || data.profile.stats.followers;

      const byName = {};
      nonForks.forEach(function (r) {
        byName[r.name] = r;
      });
      data.featuredProjects.forEach(function (p) {
        if (byName[p.name]) {
          p.stars = byName[p.name].stargazers_count;
          p.forks = byName[p.name].forks_count;
          p.updated = (byName[p.name].pushed_at || p.updated).slice(0, 10);
        }
      });
      data.repositories.forEach(function (p) {
        if (byName[p.name]) {
          p.stars = byName[p.name].stargazers_count;
          p.forks = byName[p.name].forks_count;
          p.updated = (byName[p.name].pushed_at || p.updated).slice(0, 10);
        }
      });

      renderProfile();
      renderFeatured();
      renderRepos();
      appendLine(
        '<span class="term-ok">同步完成</span>：' +
          stars + " Stars，" + nonForks.length + " 个原创公开仓库，" + data.profile.stats.followers + " Followers。"
      );
    } catch (err) {
      clearTimeout(timer);
      appendLine(
        '<span class="term-muted">未能连接 GitHub API（当前展示本地快照 ' +
          escapeHtml(data.profile.snapshotDate) +
          "，国内网络直连受限时属正常现象）。</span>"
      );
    }
  }

  function runCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    cmdHistory.push(cmd);
    historyIdx = cmdHistory.length;
    appendPromptLine(cmd);

    const lower = cmd.toLowerCase();

    if (lower === "clear" || lower === "cls") {
      if (termBody) termBody.innerHTML = "";
      return;
    }

    if (lower === "whoami") {
      appendLine('<div class="term-kv"><span class="term-k">Developer</span><span>Li5Bo5 (github.com/li5bo5)</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">Focus</span><span>Windows 11 极低内存原生桌面效率工具</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">Core</span><span>Rust · Win32 · Direct2D · Slint · Tauri 2 · C#</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">GitHub</span><span>自 2014 年起 · ' + data.profile.stats.stars + '+ Stars</span></div>');
      return;
    }

    if (lower === "ls" || lower === "ls --top" || lower === "projects") {
      data.featuredProjects.forEach(function (p) {
        const starText = p.stars > 0 ? "★" + p.stars : p.updated.slice(0, 7);
        const shortNote = p.highlight.replace(/^\d+\s+Stars\s*·\s*/, "");
        appendLine(
          '<div class="term-kv"><span class="term-k">' +
            escapeHtml(p.language) +
            '</span><span><a class="term-link" href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(p.name) +
            '</a> <span class="term-muted">' + escapeHtml(starText) + " · " + escapeHtml(shortNote) + "</span></span></div>"
        );
      });
      return;
    }

    if (lower === "stack") {
      data.languages.forEach(function (l) {
        appendLine(
          '<div class="term-kv"><span class="term-k">' + escapeHtml(l.name) + "</span><span>" + escapeHtml(l.stack) + "</span></div>"
        );
      });
      return;
    }

    if (lower === "bench") {
      appendLine('<span class="term-ok">本页零外链性能指标</span>');
      appendLine('<div class="term-kv"><span class="term-k">External CDN</span><span>0 个外部字体 / 0 个第三方脚本</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">Framework</span><span>Vanilla HTML + CSS + JS</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">KuYin RAM</span><span>托盘常驻 ≤ 15 MB（零 WebView2 常驻）</span></div>');
      return;
    }

    if (lower === "links" || lower === "contact") {
      appendLine(
        '<div class="term-kv"><span class="term-k">GitHub</span><span><a class="term-link" href="' +
          escapeHtml(data.profile.githubUrl) +
          '" target="_blank" rel="noopener noreferrer">https://github.com/li5bo5</a></span></div>'
      );
      appendLine(
        '<div class="term-kv"><span class="term-k">Homepage</span><span><a class="term-link" href="https://' +
          escapeHtml(data.profile.domain) +
          '" target="_blank" rel="noopener noreferrer">https://' +
          escapeHtml(data.profile.domain) +
          "</a></span></div>"
      );
      if (data.profile.email) {
        appendLine('<div class="term-kv"><span class="term-k">Email</span><span>' + escapeHtml(data.profile.email) + "</span></div>");
      }
      return;
    }

    if (lower === "theme") {
      const next = getTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      appendLine('已切换至 <span class="term-ok">' + (next === "dark" ? "深色模式 (Dark)" : "浅色模式 (Light)") + "</span>。");
      return;
    }

    if (lower === "sync") {
      syncFromGitHub();
      return;
    }

    if (lower === "help") {
      appendLine('<div class="term-kv"><span class="term-k">whoami</span><span>查看开发者简介与定位</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">ls</span><span>列出 5 个核心原生作品</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">stack</span><span>查看语言与底层技术栈</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">bench</span><span>查看本页与代表作轻量指标</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">theme</span><span>切换浅色 / 深色主题</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">sync</span><span>按需从 GitHub API 刷新最新 Star</span></div>');
      appendLine('<div class="term-kv"><span class="term-k">clear</span><span>清空终端输出</span></div>');
      return;
    }

    appendLine(
      '未知命令 <span class="term-path">' + escapeHtml(cmd) + '</span>，输入 <span class="term-ok">help</span> 查看可用命令。'
    );
  }

  function bootTerminal() {
    appendPromptLine("whoami");
    appendLine('<div class="term-kv"><span class="term-k">Developer</span><span>Li5Bo5 · Win11 原生效率工具作者</span></div>');
    appendLine('<div class="term-kv"><span class="term-k">Primary</span><span>Rust (Win32 / Direct2D / Slint) · C#</span></div>');
    appendLine('<div class="term-kv"><span class="term-k">Flagships</span><span>WinKit (★129) · PinToDesk (★75) · MDReader</span></div>');
    appendLine('<span class="term-muted">点击下方命令或输入 help / ls / stack / theme 体验交互。</span>');
  }

  if (termInput) {
    termInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        runCommand(termInput.value);
        termInput.value = "";
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIdx > 0) {
          historyIdx -= 1;
          termInput.value = cmdHistory[historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx < cmdHistory.length - 1) {
          historyIdx += 1;
          termInput.value = cmdHistory[historyIdx];
        } else {
          historyIdx = cmdHistory.length;
          termInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const val = termInput.value.trim().toLowerCase();
        if (!val) return;
        const match = COMMAND_NAMES.find(function (c) {
          return c.startsWith(val);
        });
        if (match) termInput.value = match;
      }
    });
  }

  document.querySelectorAll(".term-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) runCommand(cmd);
      if (termInput) termInput.focus();
    });
  });

  // Init page
  renderProfile();
  renderFeatured();
  renderFilterCounts();
  renderRepos();
  renderCraft();
  bootTerminal();
})();
