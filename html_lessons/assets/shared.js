/* ==========================================================================
   UET.MAT1052 — Shared Interactive Engine (100% offline, no ES modules)
   ========================================================================== */
window.XSTK = (function () {
  const STORE_KEY = "mat1052_progress_v1";
  const THEME_KEY = "mat1052_theme_v1";

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : { weeks: {} };
    } catch (e) {
      return { weeks: {} };
    }
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function getWeekProgress(weekId) {
    const s = loadStore();
    if (!s.weeks[weekId]) {
      s.weeks[weekId] = { checks: {}, problems: {}, visited: false };
    }
    return s.weeks[weekId];
  }

  function updateWeekProgress(weekId, updater) {
    const s = loadStore();
    if (!s.weeks[weekId]) {
      s.weeks[weekId] = { checks: {}, problems: {}, visited: false };
    }
    updater(s.weeks[weekId]);
    saveStore(s);
    updateTocProgress(weekId);
  }

  function resetAllProgress() {
    try {
      localStorage.removeItem(STORE_KEY);
    } catch (e) {}
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
      btn.setAttribute("aria-label", theme === "dark" ? "Chuyển sang nền sáng" : "Chuyển sang nền tối");
    }
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    window.dispatchEvent(new CustomEvent("xstk:themechange", { detail: { theme } }));
  }

  function initTheme() {
    let saved = "light";
    try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch (e) {}
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  /* ---------- HiDPI Canvas ---------- */
  function setupCanvas(canvas, logicalW, logicalH) {
    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    const parentW = canvas.parentElement ? canvas.parentElement.clientWidth : logicalW;
    const width = Math.max(280, parentW > 0 ? parentW : logicalW);
    const height = Math.round(logicalH * (width / logicalW));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: width, h: height, dpr };
  }

  function onRedraw(fn) {
    let timer = null;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(fn, 80);
    });
    window.addEventListener("xstk:themechange", fn);
  }

  /* ---------- Math Helpers ---------- */
  function erf(x) {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  }

  function normalPDF(x, mu, sd) {
    mu = mu === undefined ? 0 : mu;
    sd = sd === undefined ? 1 : sd;
    const z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  }

  function normalCDF(x, mu, sd) {
    mu = mu === undefined ? 0 : mu;
    sd = sd === undefined ? 1 : sd;
    return 0.5 * (1 + erf((x - mu) / (sd * Math.SQRT2)));
  }

  function logGamma(z) {
    const p = [
      676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    const t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function chi2PDF(x, df) {
    if (x <= 0) return df === 2 ? 0.5 : 0;
    const k2 = df / 2;
    return Math.exp((k2 - 1) * Math.log(x) - x / 2 - k2 * Math.log(2) - logGamma(k2));
  }

  function tPDF(x, df) {
    const c = Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
    return c * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
  }

  function randNormal() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function formatVN(num, decimals) {
    if (!Number.isFinite(num)) return "—";
    const d = decimals === undefined ? 3 : decimals;
    return num.toFixed(d).replace(".", ",");
  }

  /* ---------- Answer Parser (. / , / fraction / %) ---------- */
  function parseUserNumber(raw) {
    if (!raw) return NaN;
    let s = String(raw).trim();
    if (!s) return NaN;
    s = s.replace(/\s+/g, "");
    let isPercent = false;
    if (s.endsWith("%")) {
      isPercent = true;
      s = s.slice(0, -1);
    }
    s = s.replace(/,/g, ".");
    const numRe = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;
    if (s.includes("/")) {
      const parts = s.split("/");
      if (parts.length !== 2) return NaN;
      if (!numRe.test(parts[0]) || !numRe.test(parts[1])) return NaN;
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return NaN;
      return { value: num / den, isPercent };
    }
    if (!numRe.test(s)) return NaN;
    const v = parseFloat(s);
    if (!Number.isFinite(v)) return NaN;
    return { value: v, isPercent };
  }

  /* ---------- KaTeX ---------- */
  function renderMath(el) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(el || document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      strict: false,
      throwOnError: false
    });
  }

  /* ---------- Formula Anatomy ---------- */
  function initAnatomy(containerId, onSelect) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const terms = box.querySelectorAll(".anat-term");
    const explain = box.querySelector(".anat-explain");
    function activate(btn) {
      terms.forEach(t => t.classList.remove("active"));
      btn.classList.add("active");
      if (explain) {
        explain.innerHTML = "<strong>" + (btn.dataset.label || "") + ":</strong> " + (btn.dataset.meaning || "");
        renderMath(explain);
      }
      if (typeof onSelect === "function") onSelect(btn.dataset.key || "");
    }
    terms.forEach(btn => {
      btn.addEventListener("click", () => activate(btn));
      btn.addEventListener("mouseenter", () => activate(btn));
      btn.addEventListener("focus", () => activate(btn));
    });
    if (terms.length > 0 && !box.querySelector(".anat-term.active")) {
      activate(terms[0]);
    }
  }

  /* ---------- Step-by-step Derivation ---------- */
  function initSteppers() {
    document.querySelectorAll("[data-stepper]").forEach(el => {
      const steps = Array.from(el.querySelectorAll(".step-content"));
      const dotsWrap = el.querySelector(".stepper-dots");
      const prevBtn = el.querySelector("[data-step-prev]");
      const nextBtn = el.querySelector("[data-step-next]");
      const counter = el.querySelector("[data-step-counter]");
      let idx = 0;

      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        steps.forEach((_, i) => {
          const d = document.createElement("span");
          d.className = "stepper-dot" + (i === 0 ? " active" : "");
          d.addEventListener("click", () => show(i));
          dotsWrap.appendChild(d);
        });
      }

      function show(i) {
        idx = Math.max(0, Math.min(steps.length - 1, i));
        steps.forEach((s, j) => { s.style.display = j === idx ? "block" : "none"; });
        if (dotsWrap) {
          Array.from(dotsWrap.children).forEach((d, j) => {
            d.classList.toggle("active", j === idx);
          });
        }
        if (counter) counter.textContent = "Bước " + (idx + 1) + " / " + steps.length;
        if (prevBtn) prevBtn.disabled = idx === 0;
        if (nextBtn) nextBtn.disabled = idx === steps.length - 1;
      }

      if (prevBtn) prevBtn.addEventListener("click", () => show(idx - 1));
      if (nextBtn) nextBtn.addEventListener("click", () => show(idx + 1));
      show(0);
    });
  }

  /* ---------- Intuition Checks ---------- */
  function initQuickChecks(weekId) {
    const progress = getWeekProgress(weekId);
    document.querySelectorAll(".quick-check").forEach(qc => {
      const qid = qc.dataset.qid;
      const ans = parseInt(qc.dataset.answer, 10);
      const opts = qc.querySelectorAll(".qc-opt");
      const fb = qc.querySelector(".qc-feedback");
      const saved = progress.checks[qid];

      function mark(choice, save) {
        opts.forEach((o, i) => {
          o.classList.remove("correct", "wrong");
          if (i === ans && (choice === ans || save)) o.classList.add("correct");
          else if (i === choice && choice !== ans) o.classList.add("wrong");
        });
        if (fb) fb.classList.add("show");
        if (save && weekId && qid) {
          updateWeekProgress(weekId, p => {
            p.checks[qid] = (choice === ans) ? 1 : 0;
          });
        }
      }

      if (saved === 1) mark(ans, false);

      opts.forEach((btn, i) => {
        btn.addEventListener("click", () => {
          if (i === ans) {
            mark(i, true);
          } else {
            btn.classList.add("wrong");
            if (fb) fb.classList.add("show");
            if (weekId && qid) {
              updateWeekProgress(weekId, p => {
                if (p.checks[qid] !== 1) p.checks[qid] = 0;
              });
            }
          }
        });
      });
    });
  }

  /* ---------- Practice Problems (Auto-grade + 3-tier hints) ---------- */
  function initProblems(weekId) {
    const progress = getWeekProgress(weekId);
    document.querySelectorAll(".problem-card").forEach(card => {
      const pid = card.dataset.pid;
      const expected = parseFloat(card.dataset.answer);
      const tol = parseFloat(card.dataset.tol || "0.005");
      const isProb = card.dataset.isProb === "true";
      const displayAns = card.dataset.displayAns || String(expected);
      const input = card.querySelector(".ans-input");
      const checkBtn = card.querySelector("[data-check-ans]");
      const fb = card.querySelector(".ans-feedback");
      const statusEl = card.querySelector(".problem-status");

      if (progress.problems[pid] === 1 && statusEl) {
        statusEl.textContent = "✓ Đã giải đúng";
        statusEl.className = "problem-status solved";
      }

      function grade() {
        const parsed = parseUserNumber(input ? input.value : "");
        if (!parsed || !Number.isFinite(parsed.value)) {
          if (fb) {
            fb.textContent = "Vui lòng nhập số hợp lệ (hỗ trợ dấu chấm, dấu phẩy hoặc phân số như 3/8).";
            fb.className = "ans-feedback err";
          }
          return;
        }
        let val = parsed.value;
        if (isProb && parsed.isPercent) val = val / 100;
        let ok = Math.abs(val - expected) <= tol;
        if (!ok && isProb && !parsed.isPercent && expected <= 1 && Math.abs(val / 100 - expected) <= tol) {
          ok = false; // Require % sign if entering percentage for probability
        }
        if (ok) {
          if (fb) {
            fb.innerHTML = "✓ Chính xác! Đáp số chuẩn: <strong>" + displayAns + "</strong>.";
            fb.className = "ans-feedback ok";
          }
          if (statusEl) {
            statusEl.textContent = "✓ Đã giải đúng";
            statusEl.className = "problem-status solved";
          }
          updateWeekProgress(weekId, p => { p.problems[pid] = 1; });
        } else {
          if (fb) {
            fb.innerHTML = "✗ Chưa khớp (bạn nhập ≈ " + formatVN(val, 4) + "). Hãy kiểm tra lại bước làm hoặc mở Gợi ý 1–3 bên dưới.";
            fb.className = "ans-feedback err";
          }
          if (statusEl && getWeekProgress(weekId).problems[pid] !== 1) {
            statusEl.textContent = "Cần thử lại";
            statusEl.className = "problem-status retry";
          }
          updateWeekProgress(weekId, p => {
            if (p.problems[pid] !== 1) p.problems[pid] = 0;
          });
        }
      }

      if (checkBtn) checkBtn.addEventListener("click", grade);
      if (input) {
        input.addEventListener("keydown", function (e) {
          if (e.key === "Enter") grade();
        });
      }

      // 3-tier hints
      card.querySelectorAll("[data-hint-tier]").forEach(btn => {
        btn.addEventListener("click", function () {
          const tier = btn.dataset.hintTier;
          const panel = card.querySelector('.hint-panel[data-tier="' + tier + '"]');
          if (!panel) return;
          const isOpen = panel.classList.contains("show");
          panel.classList.toggle("show", !isOpen);
          btn.classList.toggle("btn-active", !isOpen);
          if (!isOpen) renderMath(panel);
        });
      });
    });
  }

  /* ---------- Sticky TOC & Progress ---------- */
  function updateTocProgress(weekId) {
    if (!weekId) return;
    const prog = getWeekProgress(weekId);
    const totalC = document.querySelectorAll(".quick-check").length;
    const totalP = document.querySelectorAll(".problem-card").length;
    const doneC = Object.values(prog.checks).filter(v => v === 1).length;
    const doneP = Object.values(prog.problems).filter(v => v === 1).length;
    const total = totalC + totalP;
    const done = doneC + doneP;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const fill = document.getElementById("toc-progress-fill");
    const txt = document.getElementById("toc-progress-text");
    if (fill) fill.style.width = pct + "%";
    if (txt) txt.textContent = done + " / " + total + " (" + pct + "%)";
  }

  function initTOC() {
    const toc = document.getElementById("page-toc");
    const toggleBtn = document.getElementById("mobile-toc-btn");
    if (toggleBtn && toc) {
      toggleBtn.addEventListener("click", () => toc.classList.toggle("open"));
      toc.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => toc.classList.remove("open"));
      });
    }
    if (!toc) return;
    const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
    const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!sections.length) return;

    function onScroll() {
      const y = window.scrollY + 120;
      let activeIdx = 0;
      sections.forEach((sec, i) => {
        if (sec.offsetTop <= y) activeIdx = i;
      });
      links.forEach((l, i) => l.classList.toggle("active", i === activeIdx));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Floating Formula Cheat-sheet Drawer ---------- */
  function initFormulaDrawer() {
    const triggers = document.querySelectorAll("[data-open-drawer]");
    if (!triggers.length || !window.MAT1052_DATA) return;

    const backdrop = document.createElement("div");
    backdrop.className = "drawer-backdrop";
    const drawer = document.createElement("aside");
    drawer.className = "formula-drawer";
    drawer.setAttribute("aria-label", "Ngăn kéo Sổ tay Công thức");
    drawer.innerHTML = [
      '<div class="drawer-header">',
      '  <h3>📐 Sổ tay Công thức Nhanh</h3>',
      '  <div style="display:flex;gap:6px;">',
      '    <a class="btn btn-sm" href="formula_guide.html">Mở đầy đủ ↗</a>',
      '    <button class="btn btn-sm" id="drawer-close-btn" aria-label="Đóng">✕</button>',
      '  </div>',
      '</div>',
      '<div class="drawer-search-wrap">',
      '  <input type="search" id="drawer-search-input" class="search-input" placeholder="Tìm nhanh: Bayes, CLT, phương sai, W05, W07...">',
      '</div>',
      '<div class="drawer-body" id="drawer-list"></div>'
    ].join("");

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const listEl = drawer.querySelector("#drawer-list");
    const searchInput = drawer.querySelector("#drawer-search-input");
    const defaultWeek = document.body.dataset.week || "";

    function renderList(query) {
      const q = (query || "").trim().toLowerCase();
      let items = window.MAT1052_DATA.formulas.slice();
      if (q) {
        items = items.filter(f =>
          (f.name + " " + f.meaning + " " + f.condition + " " + f.week + " " + f.groupName)
            .toLowerCase().includes(q)
        );
      } else if (defaultWeek) {
        // Put current week's formulas first
        items.sort((a, b) => (b.week === defaultWeek ? 1 : 0) - (a.week === defaultWeek ? 1 : 0));
      }
      if (!items.length) {
        listEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Không tìm thấy công thức khớp từ khóa.</p>';
        return;
      }
      listEl.innerHTML = items.map(f =>
        '<div class="drawer-formula-item">' +
          '<div class="drawer-formula-head">' +
            '<span>' + escapeHtml(f.name) + '</span>' +
            '<span class="week-tag">' + escapeHtml(f.week) + '</span>' +
          '</div>' +
          '<div class="drawer-formula-math">$$' + escapeHtml(f.latex) + '$$</div>' +
          '<div class="drawer-formula-note">' + escapeHtml(f.condition) + '</div>' +
        '</div>'
      ).join("");
      renderMath(listEl);
    }

    function openDrawer() {
      backdrop.classList.add("open");
      drawer.classList.add("open");
      if (!listEl.children.length) renderList("");
      setTimeout(() => searchInput && searchInput.focus(), 180);
    }
    function closeDrawer() {
      backdrop.classList.remove("open");
      drawer.classList.remove("open");
    }

    triggers.forEach(btn => btn.addEventListener("click", openDrawer));
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelector("#drawer-close-btn").addEventListener("click", closeDrawer);
    searchInput.addEventListener("input", () => renderList(searchInput.value));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initTOC();
    initSteppers();
    initFormulaDrawer();
    renderMath(document.body);

    const weekId = document.body.dataset.week;
    if (weekId) {
      updateWeekProgress(weekId, p => { p.visited = true; });
      initQuickChecks(weekId);
      initProblems(weekId);
      updateTocProgress(weekId);
    }
  });

  return {
    loadStore,
    getWeekProgress,
    updateWeekProgress,
    resetAllProgress,
    cssVar,
    escapeHtml,
    setupCanvas,
    onRedraw,
    erf,
    normalPDF,
    normalCDF,
    chi2PDF,
    tPDF,
    randNormal,
    formatVN,
    parseUserNumber,
    renderMath,
    initAnatomy
  };
})();
