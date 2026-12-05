/**
 * BeaconADA Client-Side HTML Accessibility Rule Engine
 * Performs real DOMParser-based WCAG 2.2 / ADA Title III checks on HTML snippets.
 */
(function (global) {
  "use strict";

  function parseHexOrRgb(colorStr) {
    if (!colorStr) return null;
    const str = colorStr.trim().toLowerCase();
    if (str.startsWith("#")) {
      let hex = str.slice(1);
      if (hex.length === 3) {
        hex = hex.split("").map((c) => c + c).join("");
      }
      if (hex.length !== 6 || /[^0-9a-f]/i.test(hex)) return null;
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    const rgbMatch = str.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (rgbMatch) {
      return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
    }
    return null;
  }

  function relativeLuminance(rgb) {
    const channel = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
  }

  function contrastRatio(fgRgb, bgRgb) {
    const l1 = relativeLuminance(fgRgb);
    const l2 = relativeLuminance(bgRgb);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (bright + 0.05) / (dark + 0.05);
  }

  function describeNode(el) {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : "";
    const cls =
      el.className && typeof el.className === "string"
        ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".")
        : "";
    return `<${tag}${id}${cls}>`;
  }

  function runHtmlAudit(htmlString) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<body>${htmlString}</body>`, "text/html");
    const root = doc.body;
    const issues = [];

    // 1. Images missing alt attribute
    root.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("alt")) {
        issues.push({
          severity: "critical",
          wcag: "1.1.1 Non-text Content",
          title: "Image missing alt attribute",
          element: describeNode(img),
          fix: 'Add descriptive alt="..." or alt="" for purely decorative images.',
        });
      }
    });

    // 2. Buttons without accessible name
    root.querySelectorAll("button").forEach((btn) => {
      const text = (btn.textContent || "").trim();
      const ariaLabel = (btn.getAttribute("aria-label") || "").trim();
      const labelledBy = (btn.getAttribute("aria-labelledby") || "").trim();
      const imgAlt = Array.from(btn.querySelectorAll("img")).some(
        (img) => (img.getAttribute("alt") || "").trim().length > 0
      );
      if (!text && !ariaLabel && !labelledBy && !imgAlt) {
        issues.push({
          severity: "critical",
          wcag: "4.1.2 Name, Role, Value",
          title: "Button has no accessible name",
          element: describeNode(btn),
          fix: 'Add visible label text or aria-label="Describe action" (and aria-hidden="true" on decorative icons).',
        });
      }
    });

    // 3. Links without accessible text or vague text
    root.querySelectorAll("a[href]").forEach((link) => {
      const text = (link.textContent || "").trim().toLowerCase();
      const ariaLabel = (link.getAttribute("aria-label") || "").trim();
      if (!text && !ariaLabel) {
        issues.push({
          severity: "critical",
          wcag: "2.4.4 Link Purpose",
          title: "Link has no accessible text",
          element: describeNode(link),
          fix: "Provide descriptive link text or an aria-label explaining the destination.",
        });
      } else if (["click here", "here", "read more", "more", "learn more"].includes(text) && !ariaLabel) {
        issues.push({
          severity: "moderate",
          wcag: "2.4.4 Link Purpose (In Context)",
          title: `Vague link text "${text}"`,
          element: describeNode(link),
          fix: "Replace generic link text with specific destination context for screen reader users.",
        });
      }
    });

    // 4. Form inputs missing programmatic label
    root.querySelectorAll("input, select, textarea").forEach((field) => {
      const type = (field.getAttribute("type") || "").toLowerCase();
      if (["hidden", "submit", "button", "reset", "image"].includes(type)) return;

      const id = field.getAttribute("id");
      const hasForLabel = id ? Boolean(root.querySelector(`label[for="${CSS.escape(id)}"]`)) : false;
      const hasParentLabel = Boolean(field.closest("label"));
      const hasAria =
        Boolean((field.getAttribute("aria-label") || "").trim()) ||
        Boolean((field.getAttribute("aria-labelledby") || "").trim());

      if (!hasForLabel && !hasParentLabel && !hasAria) {
        issues.push({
          severity: "critical",
          wcag: "1.3.1 / 3.3.2 Labels or Instructions",
          title: "Form control missing an associated label",
          element: describeNode(field),
          fix: "Pair a <label for='...'> element or set aria-label; placeholders alone are not accessible labels.",
        });
      }
    });

    // 5. Clickable non-semantic elements
    root.querySelectorAll("[onclick]").forEach((el) => {
      const tag = el.tagName.toLowerCase();
      const nativeInteractive = ["a", "button", "input", "select", "textarea", "summary"].includes(tag);
      const role = (el.getAttribute("role") || "").trim();
      const tabindex = el.getAttribute("tabindex");
      if (!nativeInteractive && (!role || tabindex === null)) {
        issues.push({
          severity: "serious",
          wcag: "2.1.1 Keyboard & 4.1.2 Role",
          title: `Clickable ${describeNode(el)} is not keyboard operable`,
          element: describeNode(el),
          fix: "Use a native <button type='button'> instead of a clickable non-interactive tag.",
        });
      }
    });

    // 6. Heading hierarchy skips
    let prevLevel = 0;
    root.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
      const level = Number(heading.tagName.slice(1));
      if (prevLevel === 0 && level > 2) {
        issues.push({
          severity: "moderate",
          wcag: "1.3.1 Info and Relationships",
          title: `Section starts at <h${level}> without preceding heading levels`,
          element: describeNode(heading),
          fix: "Maintain logical heading levels (h1 -> h2 -> h3) without skipping levels.",
        });
      } else if (prevLevel > 0 && level - prevLevel > 1) {
        issues.push({
          severity: "moderate",
          wcag: "1.3.1 Info and Relationships",
          title: `Heading level skipped (<h${prevLevel}> to <h${level}>)`,
          element: describeNode(heading),
          fix: `Use <h${prevLevel + 1}> instead of <h${level}> and style visually with CSS.`,
        });
      }
      prevLevel = level;
    });

    // 7. Positive tabindex check
    root.querySelectorAll("[tabindex]").forEach((el) => {
      const val = Number(el.getAttribute("tabindex"));
      if (!Number.isNaN(val) && val > 0) {
        issues.push({
          severity: "moderate",
          wcag: "2.4.3 Focus Order",
          title: `Positive tabindex="${val}" disrupts natural tab order`,
          element: describeNode(el),
          fix: 'Use tabindex="0" or rely on native DOM order instead of positive tabindex values.',
        });
      }
    });

    // 8. Inline color contrast check when both color and background(-color) are inline
    root.querySelectorAll("[style]").forEach((el) => {
      const fg = parseHexOrRgb(el.style.color);
      const bg = parseHexOrRgb(el.style.backgroundColor || el.style.background);
      if (fg && bg) {
        const ratio = contrastRatio(fg, bg);
        if (ratio < 4.5) {
          issues.push({
            severity: "serious",
            wcag: "1.4.3 Contrast (Minimum)",
            title: `Insufficient inline contrast ratio (${ratio.toFixed(2)}:1, min 4.5:1)`,
            element: describeNode(el),
            fix: "Darken foreground or lighten background until contrast ratio reaches at least 4.5:1.",
          });
        }
      }
    });

    const penalty = issues.reduce((acc, item) => {
      if (item.severity === "critical") return acc + 18;
      if (item.severity === "serious") return acc + 12;
      return acc + 7;
    }, 0);

    return {
      score: Math.max(0, 100 - penalty),
      issues,
    };
  }

  global.BeaconAuditor = {
    runHtmlAudit,
    contrastRatio,
  };
})(window);
