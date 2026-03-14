(() => {
  const App = {
    cache: new Map(),
    async fetchJSON(url) {
      if (this.cache.has(url)) {
        return this.cache.get(url);
      }

      const fallback = getFallbackData(url);
      const isFileProtocol = window.location.protocol === "file:";

      if (isFileProtocol && fallback) {
        this.cache.set(url, fallback);
        return fallback;
      }

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed to fetch ${url}`);
        }
        const data = await response.json();
        this.cache.set(url, data);
        return data;
      } catch (error) {
        if (fallback) {
          this.cache.set(url, fallback);
          return fallback;
        }
        throw error;
      }
    },
    async getCategories() {
      const data = await this.fetchJSON("data/categories.json");
      return data.categories || [];
    },
    async getQuiz() {
      const data = await this.fetchJSON("data/quiz.json");
      return data.quiz || [];
    },
    showToast(message, { duration = 2600, role = "status" } = {}) {
      const existing = document.querySelector(".toast");
      if (existing) {
        existing.remove();
      }

      const toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", role);
      toast.textContent = message;
      document.body.appendChild(toast);

      requestAnimationFrame(() => toast.classList.add("is-visible"));

      window.setTimeout(() => {
        toast.classList.remove("is-visible");
        window.setTimeout(() => toast.remove(), 320);
      }, duration);
    }
  };

  window.EcoAwareApp = App;

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initMobileNav();
    initLanguageToggle();
    initPrintShortcut();
    highlightActiveNavLink();
    updateCurrentYear();
    setupScrollAnimations();
    initPage();
  });

  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const condense = () => {
      const shouldCondense = window.scrollY > 56;
      header.classList.toggle("is-condensed", shouldCondense);
    };

    condense();
    window.addEventListener("scroll", condense, { passive: true });
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");
    if (!toggle || !mobileNav) return;

    const focusableSelectors = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const body = document.body;

    const closeNav = () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("is-open");
      mobileNav.setAttribute("aria-hidden", "true");
      body.classList.remove("no-scroll");
      document.removeEventListener("keydown", handleKeydown);
    };

    const openNav = () => {
      toggle.setAttribute("aria-expanded", "true");
      mobileNav.classList.add("is-open");
      mobileNav.setAttribute("aria-hidden", "false");
      body.classList.add("no-scroll");
      document.addEventListener("keydown", handleKeydown);
      const focusable = mobileNav.querySelectorAll(focusableSelectors);
      if (focusable.length) {
        focusable[0].focus();
      }
    };

    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        closeNav();
        toggle.focus();
        return;
      }

      if (event.key === "Tab" && mobileNav.classList.contains("is-open")) {
        const focusable = mobileNav.querySelectorAll(focusableSelectors);
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          last.focus();
          event.preventDefault();
        } else if (!event.shiftKey && document.activeElement === last) {
          first.focus();
          event.preventDefault();
        }
      }
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    mobileNav.addEventListener("click", (event) => {
      if (event.target.matches(".site-nav__link")) {
        closeNav();
      }
    });
  }

  function initLanguageToggle() {
    const buttons = document.querySelectorAll("[data-lang-toggle]");
    if (!buttons.length) return;

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const currentState = button.getAttribute("aria-pressed") === "true";
        if (currentState) return;

        buttons.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        const lang = button.dataset.langToggle;
        document.documentElement.setAttribute("lang", lang);

        App.showToast(`Language set to ${lang === "hi" ? "Hindi" : "English"} (demo placeholder).`);
      });
    });
  }

  function initPrintShortcut() {
    const triggers = document.querySelectorAll("[data-print-poster]");
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        const posterWindow = window.open("poster.html?print=1", "_blank", "noopener");
        if (!posterWindow) {
          window.location.href = "poster.html?print=1";
        }
      });
    });
  }

  function highlightActiveNavLink() {
    const navLinks = document.querySelectorAll(".site-nav__link");
    if (!navLinks.length) return;
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach((link) => {
      const linkPath = link.getAttribute("href");
      if (!linkPath) return;

      const normalizedLink = linkPath === "./" ? "index.html" : linkPath;
      if (normalizedLink === currentPath) {
        link.classList.add("is-active");
      }
    });
  }

  function updateCurrentYear() {
    const yearTarget = document.querySelector("[data-current-year]");
    if (!yearTarget) return;
    yearTarget.textContent = new Date().getFullYear();
  }

  function setupScrollAnimations() {
    const animatedNodes = document.querySelectorAll("[data-animate]");
    if (!animatedNodes.length || !("IntersectionObserver" in window)) {
      animatedNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -80px 0px" }
    );

    App.animationObserver = observer;
    animatedNodes.forEach((node) => observer.observe(node));
  }

  function initPage() {
    const main = document.querySelector("main[data-page]");
    if (!main) return;
    const page = main.dataset.page;

    switch (page) {
      case "home":
        initHomePage();
        break;
      case "categories":
        initCategoriesPage();
        break;
      case "dashboard":
        initDashboardPage();
        break;
      case "poster":
        initPosterPage();
        break;
      default:
        break;
    }
  }

  async function initHomePage() {
    const container = document.querySelector("[data-categories-preview]");
    if (!container) return;

    try {
      const categories = await App.getCategories();
      renderHomeCategoryPreview(container, categories);
    } catch (error) {
      container.innerHTML =
        '<div class="card card--placeholder"><p class="error-text">Unable to load categories right now. Please refresh.</p></div>';
    }
  }

  function renderHomeCategoryPreview(container, categories) {
    container.innerHTML = "";

    categories.forEach((category) => {
      const card = document.createElement("article");
      card.className = "card category-card";
      card.setAttribute("data-animate", "");
      if (category.color) {
        card.style.setProperty("--badge-color", category.color);
        card.style.setProperty("--badge-bg", hexToRgba(category.color, 0.16));
      }

      const firstLetter = category.name ? category.name.charAt(0) : "C";

      card.innerHTML = `
        <span class="category-card__badge">${category.name}</span>
        <div class="category-card__icon" aria-hidden="true">${firstLetter}</div>
        <h3 class="card__title">${category.name}</h3>
        <p class="category-card__summary">${category.summary}</p>
        <div class="card__footer">
          <a class="btn btn--secondary" href="categories.html?category=${category.id}">Read More</a>
        </div>
      `;

      container.appendChild(card);
      registerAnimatedNode(card);
    });
  }

  function registerAnimatedNode(node) {
    if (!node) return;
    if (node.classList.contains("is-visible")) return;

    if (App.animationObserver) {
      App.animationObserver.observe(node);
    } else {
      node.classList.add("is-visible");
    }
  }

  async function initCategoriesPage() {
    const grid = document.querySelector("[data-category-grid]");
    const modal = document.querySelector("[data-category-modal]");
    if (!grid || !modal) return;

    try {
      const categories = await App.getCategories();
      renderCategoriesGrid(grid, categories);
      setupCategoryModal(modal, grid, categories);
    } catch (error) {
      grid.innerHTML =
        '<div class="card card--placeholder"><p class="error-text">Unable to load category guides right now.</p></div>';
      App.showToast("Unable to load categories. Please try again.", { duration: 3200, role: "alert" });
    }
  }

  function renderCategoriesGrid(grid, categories) {
    grid.innerHTML = "";

    categories.forEach((category) => {
      const card = document.createElement("article");
      card.className = "card category-card category-card--guide";
      card.setAttribute("data-animate", "");
      if (category.color) {
        card.style.setProperty("--badge-color", category.color);
        card.style.setProperty("--badge-bg", hexToRgba(category.color, 0.16));
      }

      const firstLetter = category.name ? category.name.charAt(0) : "C";
      const highlightProblem = category.problems?.[0] ? `<li>${escapeHTML(category.problems[0])}</li>` : "";
      const highlightSolution = category.solutions?.[0] ? `<li>${escapeHTML(category.solutions[0])}</li>` : "";

      card.innerHTML = `
        <span class="category-card__badge">${escapeHTML(category.name)}</span>
        <div class="category-card__icon" aria-hidden="true">${escapeHTML(firstLetter)}</div>
        <h3 class="card__title">${escapeHTML(category.name)}</h3>
        <p class="category-card__summary">${escapeHTML(category.summary)}</p>
        <ul class="category-card__highlights">
          ${highlightProblem}
          ${highlightSolution}
        </ul>
        <div class="card__footer">
          <button class="btn btn--primary" type="button" data-category-open="${escapeHTML(category.id)}">View Guide</button>
        </div>
      `;

      grid.appendChild(card);
      registerAnimatedNode(card);
    });
  }

  function setupCategoryModal(modal, grid, categories) {
    const closeButton = modal.querySelector("[data-category-modal-close]");
    const downloadButton = modal.querySelector("[data-category-download]");
    const badgeEl = modal.querySelector("[data-category-badge]");
    const overviewEl = modal.querySelector("[data-category-overview]");
    const tipEl = modal.querySelector("[data-category-tip]");
    const problemsEl = modal.querySelector("[data-category-problems]");
    const solutionsEl = modal.querySelector("[data-category-solutions]");
    const actionsEl = modal.querySelector("[data-category-actions]");
    const galleryEl = modal.querySelector("[data-category-gallery]");
    const referencesEl = modal.querySelector("[data-category-references]");
    const titleEl = modal.querySelector("#category-modal-title");

    const categoryMap = new Map(categories.map((category) => [category.id, category]));

    const focusableSelectors =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    let activeCategory = null;
    let lastFocusedElement = null;
    let focusableElements = [];

    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (event.key === "Tab" && modal.classList.contains("is-visible") && focusableElements.length) {
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          last.focus();
          event.preventDefault();
        } else if (!event.shiftKey && document.activeElement === last) {
          first.focus();
          event.preventDefault();
        }
      }
    };

    const openModal = (category) => {
      activeCategory = category;
      fillCategoryModal({
        category,
        badgeEl,
        overviewEl,
        tipEl,
        problemsEl,
        solutionsEl,
        actionsEl,
        galleryEl,
        referencesEl,
        titleEl
      });

      modal.classList.add("is-visible");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");

      lastFocusedElement = document.activeElement;
      focusableElements = Array.from(modal.querySelectorAll(focusableSelectors));
      if (focusableElements.length) {
        focusableElements[0].focus();
      }

      document.addEventListener("keydown", handleKeydown);
      updateCategoryUrl(category.id);
    };

    const closeModal = () => {
      modal.classList.remove("is-visible");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", handleKeydown);
      updateCategoryUrl(null);

      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
      activeCategory = null;
    };

    grid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-category-open]");
      if (!trigger) return;

      const categoryId = trigger.getAttribute("data-category-open");
      const category = categoryMap.get(categoryId);
      if (!category) return;

      openModal(category);
    });

    closeButton?.addEventListener("click", () => {
      closeModal();
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    downloadButton?.addEventListener("click", () => {
      if (!activeCategory) return;
      downloadCategoryGuide(activeCategory).catch(() => {
        App.showToast("Unable to prepare the guide right now.", { duration: 3000, role: "alert" });
      });
    });

    const initialCategoryId = getInitialCategoryId();
    if (initialCategoryId && categoryMap.has(initialCategoryId)) {
      openModal(categoryMap.get(initialCategoryId));
    }
  }

  function fillCategoryModal(elements) {
    const { category, badgeEl, overviewEl, tipEl, problemsEl, solutionsEl, actionsEl, galleryEl, referencesEl, titleEl } =
      elements;
    const { name, overview, tip, problems = [], solutions = [], quickActions = [], gallery = [], references = [], color } =
      category;

    if (titleEl) {
      titleEl.textContent = `${name} Guide`;
    }

    if (badgeEl) {
      badgeEl.textContent = name;
      if (color) {
        badgeEl.style.setProperty("--badge-color", color);
        badgeEl.style.setProperty("--badge-bg", hexToRgba(color, 0.16));
      }
    }

    if (overviewEl) {
      overviewEl.textContent = overview;
    }

    if (tipEl) {
      tipEl.textContent = tip || "Segregate at source — it makes recycling possible.";
    }

    populateList(problemsEl, problems);
    populateList(solutionsEl, solutions);
    populateQuickActions(actionsEl, quickActions, category.id);
    populateGallery(galleryEl, gallery);
    populateReferences(referencesEl, references);
  }

  function populateList(node, items) {
    if (!node) return;
    node.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      node.appendChild(li);
    });
  }

  function populateQuickActions(node, actions, categoryId) {
    if (!node) return;
    node.innerHTML = "";
    actions.forEach((action, index) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      label.className = "quick-actions__item";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `quick-action-${categoryId}-${index}`;
      checkbox.disabled = true;
      const span = document.createElement("span");
      span.textContent = action;
      label.appendChild(checkbox);
      label.appendChild(span);
      li.appendChild(label);
      node.appendChild(li);
    });
  }

  function populateGallery(node, gallery) {
    if (!node) return;
    node.innerHTML = "";

    gallery.forEach((item) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.alt || "";
      image.loading = "lazy";

      const figcaption = document.createElement("figcaption");
      const tag = document.createElement("span");
      tag.className = `category-gallery__tag ${
        item.type === "dont" ? "category-gallery__tag--dont" : "category-gallery__tag--do"
      }`;
      tag.textContent = item.type === "dont" ? "Don't" : "Do";

      const caption = document.createElement("span");
      caption.textContent = ` ${item.caption}`;

      figcaption.appendChild(tag);
      figcaption.appendChild(caption);

      figure.appendChild(image);
      figure.appendChild(figcaption);
      node.appendChild(figure);
    });
  }

  function populateReferences(node, references) {
    if (!node) return;
    node.innerHTML = "";

    references.forEach((reference) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = reference.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = reference.label;
      li.appendChild(link);
      node.appendChild(li);
    });
  }

  function getInitialCategoryId() {
    const url = new URL(window.location.href);
    return url.searchParams.get("category") || (window.location.hash ? window.location.hash.replace("#", "") : null);
  }

  function updateCategoryUrl(categoryId) {
    const url = new URL(window.location.href);
    if (categoryId) {
      url.searchParams.set("category", categoryId);
    } else {
      url.searchParams.delete("category");
    }
    history.replaceState(null, "", url.toString());
  }

  async function downloadCategoryGuide(category) {
    const guideWindow = window.open("", "_blank", "noopener,width=900,height=700");
    if (!guideWindow) {
      App.showToast("Please allow pop-ups to print the guide.", { duration: 3200, role: "alert" });
      return;
    }

    const { name, overview, problems = [], solutions = [], quickActions = [], references = [] } = category;
    const problemsList = problems.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    const solutionsList = solutions.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    const actionsList = quickActions.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    const referencesList = references
      .map((ref) => `<li><a href="${ref.url}" target="_blank" rel="noopener">${escapeHTML(ref.label)}</a></li>`)
      .join("");

    const documentHTML = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHTML(name)} — EcoAware Quick Guide</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Roboto:wght@400;500&display=swap" rel="stylesheet" />
    <style>
      :root {
        color-scheme: light;
      }
      body {
        font-family: "Roboto", Arial, sans-serif;
        margin: 0;
        padding: 2cm;
        color: #1f2937;
        background: #ffffff;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.2cm;
      }
      .logo {
        font-family: "Poppins", Arial, sans-serif;
        font-size: 1.2rem;
        font-weight: 700;
        color: #2e8b57;
      }
      h1 {
        font-family: "Poppins", Arial, sans-serif;
        font-size: 2.2rem;
        margin: 0 0 0.6cm;
      }
      h2 {
        font-family: "Poppins", Arial, sans-serif;
        margin: 1cm 0 0.4cm;
        font-size: 1.3rem;
      }
      ul {
        margin: 0 0 0.6cm;
        padding-left: 1.2cm;
      }
      footer {
        margin-top: 1.2cm;
        font-size: 0.9rem;
        color: #4b5563;
        display: flex;
        justify-content: space-between;
      }
      @page {
        size: A4;
      }
      @media print {
        body {
          padding: 1.5cm;
        }
      }
    </style>
  </head>
  <body>
    <header>
      <div class="logo">EcoAware</div>
      <div>${new Date().toLocaleDateString()}</div>
    </header>
    <main>
      <h1>${escapeHTML(name)} Quick Guide</h1>
      <p>${escapeHTML(overview)}</p>
      <h2>Major Problems</h2>
      <ul>${problemsList}</ul>
      <h2>Solutions</h2>
      <ul>${solutionsList}</ul>
      <h2>Quick Actions</h2>
      <ul>${actionsList}</ul>
      <h2>References</h2>
      <ul>${referencesList}</ul>
    </main>
    <footer>
      <span>EcoAware — Waste Management Awareness Portal</span>
      <span>ecoaware.local • Demo only</span>
    </footer>
    <script>
      window.onload = function () {
        setTimeout(function () {
          window.print();
        }, 350);
      };
    </script>
  </body>
</html>`;

    guideWindow.document.write(documentHTML);
    guideWindow.document.close();
  }

  function initDashboardPage() {
    if (!window.EcoAwareStorage) return;

    const dashboardContainer = document.querySelector("[data-dashboard]");
    const reportsListContainer = document.querySelector("[data-dashboard-reports]");
    const attemptsListContainer = document.querySelector("[data-dashboard-attempts]");
    const chartContainer = document.querySelector("[data-dashboard-chart]");
    const statReports = document.querySelector("[data-stat-reports]");
    const statAttempts = document.querySelector("[data-stat-attempts]");
    const statAverage = document.querySelector("[data-stat-average]");
    const clearButton = document.querySelector("[data-dashboard-clear]");

    if (!dashboardContainer || !reportsListContainer || !attemptsListContainer || !chartContainer) return;

    const state = {
      reports: window.EcoAwareStorage.getReports(),
      attempts: window.EcoAwareStorage.getQuizAttempts()
    };

    renderDashboardStats(state, { statReports, statAttempts, statAverage });
    renderDashboardChart(state.reports, chartContainer);
    renderDashboardReports(state.reports, reportsListContainer);
    renderDashboardAttempts(state.attempts, attemptsListContainer);

    clearButton?.addEventListener("click", () => {
      window.EcoAwareStorage.clearAll();
      state.reports = [];
      state.attempts = [];
      renderDashboardStats(state, { statReports, statAttempts, statAverage });
      renderDashboardChart(state.reports, chartContainer);
      renderDashboardReports(state.reports, reportsListContainer);
      renderDashboardAttempts(state.attempts, attemptsListContainer);
      window.EcoAwareApp.showToast("Local demo data cleared.");
    });
  }

  function initPosterPage() {
    // Poster-specific interactions will be added alongside printable layout.
  }

  function hexToRgba(hex, alpha = 1) {
    const sanitized = hex.replace("#", "");
    if (sanitized.length !== 6) {
      return `rgba(46, 139, 87, ${alpha})`;
    }
    const bigint = parseInt(sanitized, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#039;";
        default:
          return char;
      }
    });
  }

  function renderDashboardStats(state, refs) {
    const reportsCount = state.reports.length;
    const attemptsCount = state.attempts.length;
    const totalScore = state.attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0);
    const averageScore = attemptsCount ? (totalScore / attemptsCount).toFixed(1) : "0";

    if (refs.statReports) refs.statReports.textContent = String(reportsCount);
    if (refs.statAttempts) refs.statAttempts.textContent = String(attemptsCount);
    if (refs.statAverage) refs.statAverage.textContent = averageScore;
  }

  function renderDashboardChart(reports, container) {
    if (!container) return;

    const emptyState = container.querySelector("[data-chart-empty]");
    if (!reports.length) {
      if (emptyState) emptyState.style.display = "block";
      container.querySelector(".chart-bars")?.remove();
      return;
    }

    if (emptyState) emptyState.style.display = "none";

    const counts = {
      plastic: 0,
      food: 0,
      ewaste: 0,
      industrial: 0
    };

    reports.forEach((report) => {
      if (counts[report.category] !== undefined) {
        counts[report.category] += 1;
      }
    });

    const maxValue = Math.max(...Object.values(counts), 1);

    let bars = container.querySelector(".chart-bars");
    if (!bars) {
      bars = document.createElement("div");
      bars.className = "chart-bars";
      container.appendChild(bars);
    }
    bars.innerHTML = "";

    const summaryParts = [];

    Object.entries(counts).forEach(([category, value]) => {
      const bar = document.createElement("div");
      bar.className = "chart-bar";
      const valueBar = document.createElement("div");
      valueBar.className = "chart-bar__value";
      valueBar.style.height = `${Math.max((value / maxValue) * 100, 4)}%`;

      const label = document.createElement("div");
      label.className = "chart-bar__label";
      label.textContent = categoryDisplayName(category);

      const countLabel = document.createElement("span");
      countLabel.className = "helper-text";
      countLabel.textContent = `${value}`;

      bar.appendChild(valueBar);
      bar.appendChild(countLabel);
      bar.appendChild(label);
      bars.appendChild(bar);

      summaryParts.push(`${categoryDisplayName(category)}: ${value}`);
    });

    container.setAttribute("role", "img");
    container.setAttribute("aria-label", `Reports by category — ${summaryParts.join(", ")}`);
  }

  function renderDashboardReports(reports, container) {
    if (!container) return;
    if (!reports.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon" aria-hidden="true">📋</div>
          <p>No reports yet.</p>
          <a class="btn btn--secondary" href="report.html">Create a report</a>
        </div>
      `;
      return;
    }

    const recent = reports.slice(0, 3);
    container.innerHTML = "";
    recent.forEach((report) => {
      const item = document.createElement("div");
      item.className = "dashboard-list__item";
      item.innerHTML = `
        <strong>${escapeHTML(report.location)}</strong>
        <div class="dashboard-list__meta">${formatDate(report.savedAt)} • ${escapeHTML(categoryDisplayName(report.category))}</div>
        <p class="helper-text">${escapeHTML(truncate(report.description, 100))}</p>
      `;
      container.appendChild(item);
    });
  }

  function renderDashboardAttempts(attempts, container) {
    if (!container) return;
    if (!attempts.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon" aria-hidden="true">🧠</div>
          <p>No attempts saved yet.</p>
          <a class="btn btn--secondary" href="quiz.html">Take the quiz</a>
        </div>
      `;
      return;
    }

    container.innerHTML = "";
    attempts.forEach((attempt) => {
      const item = document.createElement("div");
      item.className = "dashboard-list__item";
      item.innerHTML = `
        <strong>${attempt.score}/${attempt.total}</strong>
        <div class="dashboard-list__meta">${formatDate(attempt.savedAt || attempt.completedAt)}</div>
        <p class="helper-text">${escapeHTML(quizFeedbackMessage(attempt.score, attempt.total))}</p>
      `;
      container.appendChild(item);
    });
  }

  function categoryDisplayName(category) {
    switch (category) {
      case "plastic":
        return "Plastic";
      case "food":
        return "Food";
      case "ewaste":
        return "E-Waste";
      case "industrial":
        return "Industrial";
      default:
        return "Other";
    }
  }

  function truncate(text = "", length = 100) {
    if (text.length <= length) return text;
    return `${text.slice(0, length - 1)}…`;
  }

  function formatDate(value) {
    const date = value ? new Date(value) : new Date();
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function quizFeedbackMessage(score, total) {
    const ratio = total ? score / total : 0;
    if (ratio === 1) {
      return "Perfect score";
    }
    if (ratio >= 0.75) {
      return "Great job";
    }
    if (ratio >= 0.5) {
      return "Keep practising";
    }
    return "Review the guides";
  }

  function getFallbackData(url) {
    const sharedData = window.EcoAwareData || {};
    if (url.includes("categories") && Array.isArray(sharedData.categories)) {
      return { categories: cloneData(sharedData.categories) };
    }
    if (url.includes("quiz") && Array.isArray(sharedData.quiz)) {
      return { quiz: cloneData(sharedData.quiz) };
    }
    return null;
  }

  function cloneData(value) {
    if (typeof window.structuredClone === "function") {
      return window.structuredClone(value);
    }
    return JSON.parse(JSON.stringify(value));
  }
})();

