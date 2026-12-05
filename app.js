/**
 * BeaconADA Interactive Showcase & Live Sandbox Controller
 */
(function () {
  "use strict";

  const SCENARIOS = {
    ecommerce: {
      url: "https://shop-demo.example/checkout",
      issues: [
        {
          id: "ecom-alt",
          target: "product-img",
          severity: "critical",
          wcag: "1.1.1 Non-text Content",
          title: "Product graphic missing alt description",
          desc: "Screen readers announce the raw SVG or filename instead of describing the studio headphones.",
          beforeCode: '<img src="studio-cans.png">',
          afterCode: '<img src="studio-cans.png" alt="Matte cobalt wireless studio headphones">',
        },
        {
          id: "ecom-contrast",
          target: "add-to-bag",
          severity: "critical",
          wcag: "1.4.3 Contrast (Minimum)",
          title: "Primary CTA contrast 1.88:1 (requires 4.5:1)",
          desc: "Light gray text (#9CA3AF) on soft gray background (#E5E7EB) is unreadable in bright light or low vision.",
          beforeCode: '<button style="color:#9CA3AF; background:#E5E7EB">Add to Bag</button>',
          afterCode: '<button class="btn-primary" style="color:#FFFFFF; background:#0B4A82">Add to Bag</button>',
        },
        {
          id: "ecom-div-btn",
          target: "promo-apply",
          severity: "serious",
          wcag: "2.1.1 Keyboard & 4.1.2 Role",
          title: "Clickable <div> unreachable via Tab key",
          desc: 'Toggle "Show Tab Order" — this promo trigger gets skipped by keyboard navigation.',
          beforeCode: '<div class="promo-btn" onclick="applyPromo()">Apply Promo</div>',
          afterCode: '<button type="button" class="promo-btn">Apply Promo</button>',
        },
        {
          id: "ecom-icon-btn",
          target: "wishlist-btn",
          severity: "serious",
          wcag: "4.1.2 Name, Role, Value",
          title: "Icon-only wishlist button has no accessible name",
          desc: 'Without aria-label, screen readers simply announce "button" with no purpose.',
          beforeCode: '<button><svg>...</svg></button>',
          afterCode: '<button type="button" aria-label="Save headphones to wishlist"><svg aria-hidden="true">...</svg></button>',
        },
      ],
      render(fixedSet) {
        const altFixed = fixedSet.has("ecom-alt");
        const contrastFixed = fixedSet.has("ecom-contrast");
        const divFixed = fixedSet.has("ecom-div-btn");
        const iconFixed = fixedSet.has("ecom-icon-btn");

        return `
          <div class="demo-card">
            <div class="demo-media-box" data-issue-target="product-img">
              <div style="text-align:center;">
                <svg width="78" height="64" viewBox="0 0 80 64" fill="none" aria-hidden="true">
                  <path d="M16 36a24 24 0 0 1 48 0" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round"/>
                  <rect x="10" y="32" width="14" height="24" rx="6" fill="#0b4a82"/>
                  <rect x="56" y="32" width="14" height="24" rx="6" fill="#0b4a82"/>
                </svg>
                <p style="margin:6px 0 0; font-size:0.82rem; font-weight:700; color:#1e3a8a;">
                  ${altFixed ? 'alt="Matte cobalt wireless studio headphones"' : "⚠️ Missing alt attribute"}
                </p>
              </div>
            </div>

            <div class="demo-row" style="margin-bottom:0.75rem;">
              <div>
                <h3 style="margin:0; font-size:1.15rem; color:#111827;">Studio ANC Headphones</h3>
                <p style="margin:2px 0 0; font-size:0.9rem; color:#4b5563;">$249.00 &bull; In stock</p>
              </div>
              <button
                type="button"
                class="demo-icon-btn"
                data-issue-target="wishlist-btn"
                ${iconFixed ? 'aria-label="Save Studio ANC Headphones to wishlist"' : ""}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"></path>
                </svg>
              </button>
            </div>

            <div class="demo-row">
              <button
                type="button"
                data-issue-target="add-to-bag"
                class="${contrastFixed ? "demo-fixed-contrast-btn" : "demo-bad-contrast-btn"}"
              >
                Add to Bag
              </button>

              ${
                divFixed
                  ? `<button type="button" data-issue-target="promo-apply" class="demo-fake-div-btn" style="border:0;">Apply Promo Code</button>`
                  : `<div data-issue-target="promo-apply" class="demo-fake-div-btn" onclick="return false;">Apply Promo Code</div>`
              }
            </div>
          </div>
        `;
      },
    },

    form: {
      url: "https://app.saas-demo.example/signup",
      issues: [
        {
          id: "form-email-label",
          target: "email-field",
          severity: "critical",
          wcag: "1.3.1 / 3.3.2 Labels or Instructions",
          title: "Email input relies solely on placeholder text",
          desc: "Placeholders vanish once typing starts and are not reliably exposed as accessible labels.",
          beforeCode: '<input type="email" placeholder="Work email">',
          afterCode: '<label for="signup-email">Work email</label>\n<input id="signup-email" type="email" required>',
        },
        {
          id: "form-heading-skip",
          target: "heading-skip",
          severity: "moderate",
          wcag: "1.3.1 Info and Relationships",
          title: "Heading level skipped (jumps straight to <h4>)",
          desc: "Assistive tech users navigating by headings expect a logical outline without skipping levels.",
          beforeCode: '<h4>Create your workspace</h4>',
          afterCode: '<h3>Create your workspace</h3>',
        },
        {
          id: "form-submit-contrast",
          target: "submit-btn",
          severity: "critical",
          wcag: "1.4.3 Contrast (Minimum)",
          title: "Submit button fails minimum 4.5:1 contrast",
          desc: "Washed-out text contrast makes the primary action hard to identify.",
          beforeCode: '<button style="background:#E5E7EB; color:#9CA3AF">Create Account</button>',
          afterCode: '<button type="submit" style="background:#0B4A82; color:#FFFFFF">Create Account</button>',
        },
      ],
      render(fixedSet) {
        const labelFixed = fixedSet.has("form-email-label");
        const headingFixed = fixedSet.has("form-heading-skip");
        const submitFixed = fixedSet.has("form-submit-contrast");

        return `
          <div class="demo-card">
            ${
              headingFixed
                ? `<h3 data-issue-target="heading-skip" style="margin:0 0 0.9rem; font-size:1.15rem; color:#111827;">Create your workspace</h3>`
                : `<h4 data-issue-target="heading-skip" style="margin:0 0 0.9rem; font-size:1.15rem; color:#111827;">Create your workspace (h4 skip)</h4>`
            }
            <div style="margin-bottom:0.9rem;" data-issue-target="email-field">
              ${labelFixed ? `<label for="demo-signup-email" class="demo-label">Work email</label>` : ""}
              <input
                id="demo-signup-email"
                type="email"
                class="demo-input"
                placeholder="Work email"
              />
            </div>

            <div style="margin-bottom:1rem;">
              <label for="demo-role-select" class="demo-label">Team role</label>
              <select id="demo-role-select" class="demo-input">
                <option>Frontend Engineer</option>
                <option>QA &amp; Accessibility Lead</option>
                <option>Product Designer</option>
              </select>
            </div>

            <button
              type="button"
              data-issue-target="submit-btn"
              class="${submitFixed ? "demo-fixed-contrast-btn" : "demo-bad-contrast-btn"}"
              style="width:100%;"
            >
              Create Account
            </button>
          </div>
        `;
      },
    },

    article: {
      url: "https://news-portal.example/accessibility-update",
      issues: [
        {
          id: "art-vague-link",
          target: "vague-link",
          severity: "moderate",
          wcag: "2.4.4 Link Purpose",
          title: 'Ambiguous "Click here" link text',
          desc: "Users scanning a screen reader Links List hear 'Click here' without knowing where it leads.",
          beforeCode: '<a href="/report">Click here</a>',
          afterCode: '<a href="/report">Read the 2026 Web Accessibility Benchmark</a>',
        },
        {
          id: "art-tabindex",
          target: "positive-tabindex",
          severity: "serious",
          wcag: "2.4.3 Focus Order",
          title: 'Positive tabindex="5" scrambles keyboard navigation',
          desc: "Positive tabindex overrides natural DOM reading order and traps keyboard flow.",
          beforeCode: '<button tabindex="5">Share Report</button>',
          afterCode: '<button type="button">Share Report</button>',
        },
        {
          id: "art-search-btn",
          target: "search-icon-btn",
          severity: "critical",
          wcag: "4.1.2 Name, Role, Value",
          title: "Header search icon button lacks accessible label",
          desc: "Screen readers cannot announce what this icon control triggers.",
          beforeCode: '<button><svg>...</svg></button>',
          afterCode: '<button type="button" aria-label="Search articles"><svg aria-hidden="true">...</svg></button>',
        },
      ],
      render(fixedSet) {
        const linkFixed = fixedSet.has("art-vague-link");
        const tabFixed = fixedSet.has("art-tabindex");
        const searchFixed = fixedSet.has("art-search-btn");

        return `
          <div class="demo-card">
            <div class="demo-row" style="padding-bottom:0.85rem; margin-bottom:0.9rem; border-bottom:1px solid #e5e7eb;">
              <strong style="font-size:1rem; color:#111827;">CivicTech Daily</strong>
              <div style="display:flex; gap:0.5rem; align-items:center;">
                <button
                  type="button"
                  data-issue-target="positive-tabindex"
                  class="demo-fake-div-btn"
                  style="border:0; background:#0b4a82;"
                  ${tabFixed ? "" : 'tabindex="5"'}
                >
                  Share
                </button>
                <button
                  type="button"
                  data-issue-target="search-icon-btn"
                  class="demo-icon-btn"
                  ${searchFixed ? 'aria-label="Search articles"' : ""}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                </button>
              </div>
            </div>

            <h3 style="margin:0 0 0.5rem; font-size:1.15rem; color:#111827;">
              ADA Title II Digital Deadlines Arrive for Public Portals
            </h3>
            <p style="margin:0 0 0.85rem; font-size:0.92rem; color:#374151;">
              Automated browser plugins catch ~57% of WCAG defects in seconds before manual keyboard &amp; screen reader QA begins.
            </p>
            <a
              href="#sandbox"
              data-issue-target="vague-link"
              style="color:#0b4a82; font-weight:700;"
            >
              ${linkFixed ? "Read the 2026 Web Accessibility Benchmark" : "Click here"}
            </a>
          </div>
        `;
      },
    },
  };

  const WCAG_ITEMS = [
    {
      principle: "Perceivable",
      code: "1.1.1",
      level: "A",
      title: "Non-text Content",
      desc: "Flags missing alt text on images, unlabeled SVG graphics inside buttons, and empty image maps.",
    },
    {
      principle: "Perceivable",
      code: "1.4.3",
      level: "AA",
      title: "Contrast (Minimum)",
      desc: "Computes effective foreground/background luminance across alpha layers (4.5:1 normal, 3:1 large text).",
    },
    {
      principle: "Operable",
      code: "2.1.1",
      level: "A",
      title: "Keyboard Operability",
      desc: "Detects clickable div/span handlers and mouse-only menus missing keyboard access or Enter/Space support.",
    },
    {
      principle: "Operable",
      code: "2.4.7",
      level: "AA",
      title: "Focus Visible",
      desc: "Audits stylesheets for outline: none without replacement focus-visible indicators.",
    },
    {
      principle: "Understandable",
      code: "3.3.2",
      level: "A",
      title: "Labels or Instructions",
      desc: "Verifies every form input, select, and textarea has a persistent, programmatic label and error hint.",
    },
    {
      principle: "Understandable",
      code: "3.1.1",
      level: "A",
      title: "Language of Page",
      desc: "Checks root html[lang] presence and valid BCP 47 subtags so screen readers pronounce text accurately.",
    },
    {
      principle: "Robust",
      code: "4.1.2",
      level: "A",
      title: "Name, Role, Value",
      desc: "Inspects custom widgets, ARIA state attributes, and icon-only controls in the live accessibility tree.",
    },
    {
      principle: "Robust",
      code: "4.1.3",
      level: "AA",
      title: "Status Messages",
      desc: "Validates toast alerts and dynamic validation errors use aria-live or role=status/alert regions.",
    },
  ];

  // State
  let currentScenarioKey = "ecommerce";
  let fixedIssues = new Set();
  let selectedIssueId = null;
  let showTabOrder = false;

  // DOM References
  const htmlRoot = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeToggleLabel = document.getElementById("theme-toggle-label");
  const visionSelect = document.getElementById("vision-select");
  const previewVisionBadge = document.getElementById("preview-vision-badge");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNavDrawer = document.getElementById("mobile-nav-drawer");

  const previewUrlDisplay = document.getElementById("preview-url-display");
  const previewStage = document.getElementById("preview-stage");
  const issueListEl = document.getElementById("issue-list");
  const sandboxScoreEl = document.getElementById("sandbox-score-value");
  const sandboxBadgesEl = document.getElementById("sandbox-summary-badges");
  const codeDiffBox = document.getElementById("code-diff-box");
  const codeDiffPre = document.getElementById("code-diff-pre").querySelector("code");
  const copyFixBtn = document.getElementById("copy-fix-btn");
  const toggleTabOrderBtn = document.getElementById("toggle-tab-order");
  const fixAllBtn = document.getElementById("fix-all-btn");
  const resetScenarioBtn = document.getElementById("reset-scenario-btn");
  const liveAnnouncer = document.getElementById("live-announcer");

  const scenarioBtns = document.querySelectorAll(".scenario-btn");
  const tabBtns = document.querySelectorAll(".sandbox-tab");
  const tabPanels = document.querySelectorAll(".sandbox-panel");

  const htmlInputArea = document.getElementById("html-input-area");
  const runCustomAuditBtn = document.getElementById("run-custom-audit");
  const loadSampleHtmlBtn = document.getElementById("load-sample-html");
  const customScorePill = document.getElementById("custom-score-pill");
  const customResultsList = document.getElementById("custom-results-list");

  const wcagGrid = document.getElementById("wcag-grid");
  const filterPills = document.querySelectorAll(".filter-pill");

  const heroScanForm = document.getElementById("hero-scan-form");
  const heroUrlInput = document.getElementById("hero-url-input");

  const copySnippetBtn = document.getElementById("copy-snippet-btn");
  const betaForm = document.getElementById("beta-form");
  const betaEmailInput = document.getElementById("beta-email");
  const betaEmailError = document.getElementById("beta-email-error");
  const betaSuccess = document.getElementById("beta-success");

  function announce(msg) {
    liveAnnouncer.textContent = "";
    window.setTimeout(() => {
      liveAnnouncer.textContent = msg;
    }, 30);
  }

  // Theme Toggle
  themeToggleBtn.addEventListener("click", () => {
    const isDark = htmlRoot.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlRoot.setAttribute("data-theme", nextTheme);
    themeToggleBtn.setAttribute("aria-pressed", String(!isDark));
    themeToggleLabel.textContent = nextTheme === "dark" ? "Light Mode" : "Dark Mode";
    announce(`Switched to ${nextTheme} theme`);
  });

  // Vision Simulator
  visionSelect.addEventListener("change", () => {
    const val = visionSelect.value;
    htmlRoot.setAttribute("data-vision", val);
    const labelMap = {
      normal: "Lens: Typical",
      protanopia: "Lens: Protanopia",
      deuteranopia: "Lens: Deuteranopia",
      tritanopia: "Lens: Tritanopia",
      achromatopsia: "Lens: Monochrome",
    };
    previewVisionBadge.textContent = labelMap[val] || "Lens: Typical";
    announce(`Preview vision simulation changed to ${val}`);
  });

  // Mobile Menu
  function setMobileMenu(open) {
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNavDrawer.hidden = !open;
  }

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileNavDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenuBtn.getAttribute("aria-expanded") === "true") {
      setMobileMenu(false);
      mobileMenuBtn.focus();
    }
  });

  // Tabs (ARIA Tablist + Arrow Navigation)
  function activateTab(tab) {
    tabBtns.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });

    tabPanels.forEach((panel) => {
      const matches = panel.id === tab.getAttribute("aria-controls");
      panel.hidden = !matches;
    });
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
        activateTab(next);
        next.focus();
      }
    });
  });

  // Render Visual Sandbox
  function renderTabOrderBadges() {
    previewStage.querySelectorAll(".tab-order-pill").forEach((p) => p.remove());
    if (!showTabOrder) return;

    const focusables = previewStage.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const ordered = Array.from(focusables).sort((a, b) => {
      const ta = Number(a.getAttribute("tabindex") || 0);
      const tb = Number(b.getAttribute("tabindex") || 0);
      if (ta > 0 && tb > 0) return ta - tb;
      if (ta > 0) return -1;
      if (tb > 0) return 1;
      return 0;
    });

    ordered.forEach((el, index) => {
      el.classList.add("tab-order-badge");
      const pill = document.createElement("span");
      pill.className = "tab-order-pill";
      pill.setAttribute("aria-hidden", "true");
      pill.textContent = String(index + 1);
      el.appendChild(pill);
    });
  }

  function highlightTargetNode() {
    previewStage.querySelectorAll("[data-issue-target]").forEach((el) => {
      el.classList.remove("is-highlighted-issue", "is-fixed-issue");
    });

    const scenario = SCENARIOS[currentScenarioKey];
    scenario.issues.forEach((issue) => {
      const targetEl = previewStage.querySelector(`[data-issue-target="${issue.target}"]`);
      if (!targetEl) return;
      if (fixedIssues.has(issue.id)) {
        targetEl.classList.add("is-fixed-issue");
      } else if (selectedIssueId === issue.id) {
        targetEl.classList.add("is-highlighted-issue");
      }
    });
  }

  function renderSandbox() {
    const scenario = SCENARIOS[currentScenarioKey];
    previewUrlDisplay.textContent = scenario.url;
    previewStage.innerHTML = scenario.render(fixedIssues);

    const remaining = scenario.issues.filter((i) => !fixedIssues.has(i.id));
    const penalty = remaining.reduce((sum, i) => {
      if (i.severity === "critical") return sum + 18;
      if (i.severity === "serious") return sum + 12;
      return sum + 7;
    }, 0);
    const score = Math.max(0, 100 - penalty);
    sandboxScoreEl.textContent = String(score);

    const counts = {
      critical: remaining.filter((i) => i.severity === "critical").length,
      serious: remaining.filter((i) => i.severity === "serious").length,
      moderate: remaining.filter((i) => i.severity === "moderate").length,
    };

    if (remaining.length === 0) {
      sandboxBadgesEl.innerHTML = '<span class="sev-chip sev-chip--pass">All Checks Passed</span>';
    } else {
      sandboxBadgesEl.innerHTML = `
        ${counts.critical ? `<span class="sev-chip sev-chip--critical">${counts.critical} Critical</span>` : ""}
        ${counts.serious ? `<span class="sev-chip sev-chip--serious">${counts.serious} Serious</span>` : ""}
        ${counts.moderate ? `<span class="sev-chip sev-chip--moderate">${counts.moderate} Moderate</span>` : ""}
      `;
    }

    issueListEl.innerHTML = "";
    scenario.issues.forEach((issue) => {
      const isFixed = fixedIssues.has(issue.id);
      const isSelected = selectedIssueId === issue.id;
      const card = document.createElement("div");
      card.className = `issue-card${isSelected ? " is-selected" : ""}${isFixed ? " is-resolved" : ""}`;
      card.setAttribute("role", "listitem");

      const badgeClass = isFixed
        ? "sev-chip--pass"
        : `sev-chip--${issue.severity}`;
      const badgeText = isFixed ? "Fixed" : issue.severity.toUpperCase();

      card.innerHTML = `
        <div class="issue-card__top">
          <span class="sev-chip ${badgeClass}">${badgeText}</span>
          <span class="issue-card__wcag">WCAG ${issue.wcag}</span>
        </div>
        <h3 class="issue-card__title">${issue.title}</h3>
        <p class="issue-card__desc">${issue.desc}</p>
        <div class="issue-card__actions">
          <button type="button" class="btn btn--ghost btn--xs" data-action="inspect">
            ${isSelected ? "Highlighted" : "Highlight Node"}
          </button>
          ${
            isFixed
              ? `<button type="button" class="btn btn--ghost btn--xs" data-action="undo">Revert</button>`
              : `<button type="button" class="btn btn--primary btn--xs" data-action="fix">Apply 1-Click Fix</button>`
          }
        </div>
      `;

      card.querySelector('[data-action="inspect"]').addEventListener("click", () => {
        selectedIssueId = issue.id;
        codeDiffBox.hidden = false;
        codeDiffPre.textContent = `- ${issue.beforeCode}\n+ ${issue.afterCode}`;
        codeDiffBox.dataset.copyText = issue.afterCode;
        renderSandbox();
        announce(`Highlighted ${issue.title} in preview`);
      });

      const fixBtn = card.querySelector('[data-action="fix"]');
      if (fixBtn) {
        fixBtn.addEventListener("click", () => {
          fixedIssues.add(issue.id);
          selectedIssueId = issue.id;
          codeDiffBox.hidden = false;
          codeDiffPre.textContent = `- ${issue.beforeCode}\n+ ${issue.afterCode}`;
          codeDiffBox.dataset.copyText = issue.afterCode;
          renderSandbox();
          announce(`Fixed: ${issue.title}`);
        });
      }

      const undoBtn = card.querySelector('[data-action="undo"]');
      if (undoBtn) {
        undoBtn.addEventListener("click", () => {
          fixedIssues.delete(issue.id);
          renderSandbox();
          announce(`Reverted fix for ${issue.title}`);
        });
      }

      issueListEl.appendChild(card);
    });

    highlightTargetNode();
    renderTabOrderBadges();
  }

  scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      scenarioBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentScenarioKey = btn.dataset.scenario;
      fixedIssues.clear();
      selectedIssueId = SCENARIOS[currentScenarioKey].issues[0].id;
      const firstIssue = SCENARIOS[currentScenarioKey].issues[0];
      codeDiffBox.hidden = false;
      codeDiffPre.textContent = `- ${firstIssue.beforeCode}\n+ ${firstIssue.afterCode}`;
      codeDiffBox.dataset.copyText = firstIssue.afterCode;
      renderSandbox();
      announce(`Loaded ${btn.textContent} scenario`);
    });
  });

  toggleTabOrderBtn.addEventListener("click", () => {
    showTabOrder = !showTabOrder;
    toggleTabOrderBtn.setAttribute("aria-pressed", String(showTabOrder));
    toggleTabOrderBtn.textContent = showTabOrder ? "Hide Tab Order" : "Show Tab Order";
    renderTabOrderBadges();
    announce(showTabOrder ? "Tab order overlay enabled" : "Tab order overlay hidden");
  });

  fixAllBtn.addEventListener("click", () => {
    SCENARIOS[currentScenarioKey].issues.forEach((i) => fixedIssues.add(i.id));
    renderSandbox();
    announce("Applied all accessibility fixes. Compliance score is now 100.");
  });

  resetScenarioBtn.addEventListener("click", () => {
    fixedIssues.clear();
    selectedIssueId = null;
    codeDiffBox.hidden = true;
    renderSandbox();
    announce("Reset scenario to broken state");
  });

  copyFixBtn.addEventListener("click", async () => {
    const text = codeDiffBox.dataset.copyText || "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyFixBtn.textContent = "Copied!";
      window.setTimeout(() => {
        copyFixBtn.textContent = "Copy Fixed HTML";
      }, 1500);
    } catch {
      copyFixBtn.textContent = "Select & Copy";
    }
  });

  // Hero URL Demo Trigger
  heroScanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = heroUrlInput.value.trim() || "https://shop-demo.example/checkout";
    const lower = raw.toLowerCase();
    let targetScenario = "ecommerce";
    if (lower.includes("sign") || lower.includes("login") || lower.includes("form") || lower.includes("auth")) {
      targetScenario = "form";
    } else if (lower.includes("news") || lower.includes("blog") || lower.includes("article")) {
      targetScenario = "article";
    }

    currentScenarioKey = targetScenario;
    SCENARIOS[targetScenario].url = raw;
    fixedIssues.clear();
    selectedIssueId = SCENARIOS[targetScenario].issues[0].id;
    scenarioBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.scenario === targetScenario));
    activateTab(document.getElementById("tab-visual"));
    renderSandbox();
    document.getElementById("sandbox").scrollIntoView({ behavior: "smooth" });
  });

  // Custom HTML Auditor
  function executeCustomAudit() {
    const markup = htmlInputArea.value;
    const result = window.BeaconAuditor.runHtmlAudit(markup);

    customScorePill.textContent = `Score: ${result.score}/100 (${result.issues.length} issue${result.issues.length === 1 ? "" : "s"})`;
    customScorePill.className =
      "sev-chip " +
      (result.issues.length === 0
        ? "sev-chip--pass"
        : result.score < 65
        ? "sev-chip--critical"
        : "sev-chip--serious");

    customResultsList.innerHTML = "";
    if (result.issues.length === 0) {
      customResultsList.innerHTML = `
        <div class="issue-card is-resolved">
          <div class="issue-card__top">
            <span class="sev-chip sev-chip--pass">PASSED</span>
            <span class="issue-card__wcag">WCAG 2.2 AA</span>
          </div>
          <h4 class="issue-card__title">No automated ADA barriers detected in this snippet</h4>
          <p class="issue-card__desc">Remember to follow up with manual keyboard and screen-reader testing for full compliance.</p>
        </div>
      `;
      return;
    }

    result.issues.forEach((item) => {
      const card = document.createElement("div");
      card.className = "issue-card";
      card.innerHTML = `
        <div class="issue-card__top">
          <span class="sev-chip sev-chip--${item.severity}">${item.severity.toUpperCase()}</span>
          <span class="issue-card__wcag"></span>
        </div>
        <h4 class="issue-card__title"></h4>
        <p class="issue-card__desc">
          <strong>Node:</strong> <code></code><br />
          <strong>Fix:</strong> <span class="fix-text"></span>
        </p>
      `;
      card.querySelector(".issue-card__wcag").textContent = item.wcag;
      card.querySelector(".issue-card__title").textContent = item.title;
      card.querySelector("code").textContent = item.element;
      card.querySelector(".fix-text").textContent = item.fix;
      customResultsList.appendChild(card);
    });
  }

  runCustomAuditBtn.addEventListener("click", executeCustomAudit);
  loadSampleHtmlBtn.addEventListener("click", () => {
    htmlInputArea.value = `<header>
  <a href="/home">Click here</a>
  <button><svg width="16" height="16"></svg></button>
</header>
<main>
  <h4>Dashboard</h4>
  <img src="chart.png">
  <div onclick="exportCsv()" style="color:#999999; background-color:#eeeeee">Export CSV</div>
  <input type="text" placeholder="Search records" tabindex="4">
</main>`;
    executeCustomAudit();
  });

  // WCAG POUR Explorer
  function renderWcagGrid(principleFilter) {
    const filtered =
      principleFilter === "all"
        ? WCAG_ITEMS
        : WCAG_ITEMS.filter((item) => item.principle === principleFilter);

    wcagGrid.innerHTML = "";
    filtered.forEach((item) => {
      const el = document.createElement("article");
      el.className = "wcag-item";
      el.innerHTML = `
        <div class="wcag-item__top">
          <span class="wcag-item__code">WCAG ${item.code} &bull; Level ${item.level}</span>
          <span class="sev-chip sev-chip--moderate">${item.principle}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      wcagGrid.appendChild(el);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderWcagGrid(pill.dataset.principle);
    });
  });

  // Copy CLI Snippet
  copySnippetBtn.addEventListener("click", async () => {
    const cmd = "npx @beacon-ada/cli audit https://your-site.com --wcag 2.2aa --report sarif";
    try {
      await navigator.clipboard.writeText(cmd);
      copySnippetBtn.textContent = "Copied!";
      announce("CLI command copied to clipboard");
      window.setTimeout(() => {
        copySnippetBtn.textContent = "Copy Snippet";
      }, 1600);
    } catch {
      copySnippetBtn.textContent = "Copy failed";
    }
  });

  // Accessible Early Access Form Validation
  betaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = betaEmailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      betaEmailInput.setAttribute("aria-invalid", "true");
      betaEmailError.textContent = "Please enter a valid email address (for example, name@domain.com).";
      betaEmailError.hidden = false;
      betaSuccess.hidden = true;
      betaEmailInput.focus();
      return;
    }

    betaEmailInput.removeAttribute("aria-invalid");
    betaEmailError.hidden = true;
    const targetName = document.getElementById("beta-target").selectedOptions[0].textContent;
    betaSuccess.textContent = `Bundle request queued for ${email} (${targetName}).`;
    betaSuccess.hidden = false;
    betaForm.reset();
  });

  // Initial renders
  selectedIssueId = SCENARIOS[currentScenarioKey].issues[0].id;
  codeDiffBox.hidden = false;
  codeDiffPre.textContent = `- ${SCENARIOS[currentScenarioKey].issues[0].beforeCode}\n+ ${SCENARIOS[currentScenarioKey].issues[0].afterCode}`;
  codeDiffBox.dataset.copyText = SCENARIOS[currentScenarioKey].issues[0].afterCode;
  renderSandbox();
  executeCustomAudit();
  renderWcagGrid("all");
})();
