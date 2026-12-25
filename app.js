/* ==========================================================================
   ก่อนถึงวันสุดท้าย | Before the Final Day — App Logic (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  let currentLang = localStorage.getItem("btfd_lang") || "both";
  let currentTheme = localStorage.getItem("btfd_theme") || "light";
  let reflectionIdx = 0;
  let episodeFilter = "all";
  let qaFilter = "all";
  let qaQuery = "";

  // DOM refs
  const body = document.body;
  const reflectionBody = document.getElementById("reflection-body");
  const reflectionTh = document.getElementById("reflection-th");
  const reflectionEn = document.getElementById("reflection-en");
  const reflectionPillar = document.getElementById("reflection-pillar");
  const reflectionCounter = document.getElementById("reflection-counter");
  const episodeGrid = document.getElementById("episode-grid");
  const qaList = document.getElementById("qa-list");
  const qaSearchInput = document.getElementById("qa-search");
  const modalBackdrop = document.getElementById("episode-modal");
  const modalContent = document.getElementById("modal-content");
  const themeBtn = document.getElementById("theme-toggle");
  const askForm = document.getElementById("ask-form");
  const askFeedback = document.getElementById("ask-feedback");

  function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("btfd_theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to warm parchment theme" : "Switch to evening dark theme"
      );
      themeBtn.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  function setLang(mode) {
    currentLang = mode;
    body.setAttribute("data-lang", mode);
    document.documentElement.lang = mode === "en" ? "en" : "th";
    localStorage.setItem("btfd_lang", mode);

    document.title =
      mode === "en"
        ? "Before the Final Day — Psychology · Natural Law · Living"
        : mode === "th"
        ? "ก่อนถึงวันสุดท้าย — จิตวิทยา · กฎธรรมชาติ · วิถีชีวิต"
        : "ก่อนถึงวันสุดท้าย | Before the Final Day";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang-set") === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderReflection();
    renderEpisodes();
    renderQA();
    if (qaSearchInput) {
      qaSearchInput.placeholder =
        mode === "en"
          ? "Search Q&A topics..."
          : mode === "th"
          ? "ค้นหาคำถาม เช่น เศร้า, เหนื่อย, โกรธ..."
          : "ค้นหา / Search Q&A...";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderReflection() {
    const item = REFLECTIONS[reflectionIdx];
    reflectionBody.classList.remove("fade-in");
    void reflectionBody.offsetWidth;
    reflectionTh.textContent = item.th;
    reflectionEn.textContent = item.en;
    reflectionPillar.innerHTML = `<span class="th-only">${escapeHtml(item.pillarTh)}</span><span class="both-sep"> · </span><span class="en-only">${escapeHtml(item.pillarEn)}</span>`;
    reflectionCounter.textContent = `${reflectionIdx + 1} / ${REFLECTIONS.length}`;
    reflectionBody.classList.add("fade-in");
  }

  function getVideoId(ep) {
    if (currentLang === "en") return ep.youtubeIdEn || ep.youtubeIdTh || "";
    return ep.youtubeIdTh || ep.youtubeIdEn || "";
  }

  function renderEpisodes() {
    const items = EPISODES.filter((ep) => episodeFilter === "all" || ep.pillar === episodeFilter);
    episodeGrid.innerHTML = items
      .map((ep) => {
        const hasVideo = Boolean(getVideoId(ep));
        const hook = currentLang === "en" ? ep.hookEn : ep.hookTh;
        const statusLabel = hasVideo
          ? currentLang === "en"
            ? "Watch Video"
            : "มีคลิปวิดีโอ"
          : currentLang === "en"
          ? "Script + Coming Soon"
          : "อ่านบท / รอลิงก์คลิป";
        return `
          <article class="episode-card">
            <div class="ep-visual" data-pillar="${escapeHtml(ep.pillar)}">
              <div class="ep-visual-top">
                <span class="ep-num">${escapeHtml(ep.ep)}</span>
                <span class="ep-status ${hasVideo ? "live" : ""}">${escapeHtml(statusLabel)}</span>
              </div>
              <div class="ep-visual-hook">${escapeHtml(hook)}</div>
            </div>
            <div class="ep-body">
              <div class="ep-pillar-label">
                <span class="th-only">${escapeHtml(ep.pillarTh)}</span>
                <span class="both-sep"> · </span>
                <span class="en-only">${escapeHtml(ep.pillarEn)}</span>
              </div>
              <h3 class="ep-title">
                <span class="th-only">${escapeHtml(ep.titleTh)}</span>
                <span class="en-only">${escapeHtml(ep.titleEn)}</span>
              </h3>
              <p class="ep-excerpt">
                <span class="th-only">${escapeHtml(ep.excerptTh)}</span>
                <span class="en-only">${escapeHtml(ep.excerptEn)}</span>
              </p>
              <div class="ep-footer">
                <span>
                  <span class="th-only">${escapeHtml(ep.dateTh)}</span>
                  <span class="both-sep"> / </span>
                  <span class="en-only">${escapeHtml(ep.dateEn)}</span>
                </span>
                <button class="btn btn-outline btn-sm" type="button" data-open-ep="${escapeHtml(ep.ep)}">
                  <span class="th-only">${hasVideo ? "ดูคลิป" : "อ่าน"}</span>
                  <span class="both-sep"> / </span>
                  <span class="en-only">${hasVideo ? "Watch" : "Read"}</span>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    episodeGrid.querySelectorAll("[data-open-ep]").forEach((btn) => {
      btn.addEventListener("click", () => openEpisodeModal(btn.getAttribute("data-open-ep")));
    });
  }

  function openEpisodeModal(epCode) {
    const ep = EPISODES.find((item) => item.ep === epCode);
    if (!ep) return;
    const ytId = getVideoId(ep);
    const videoHtml = ytId
      ? `<div class="modal-video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}" title="${escapeHtml(ep.titleEn)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
      : `<div class="safety-note" style="margin:14px 0;">
          <span class="th-only">คลิปวิดีโอ <strong>${escapeHtml(ep.ep)}</strong> เตรียมพร้อมสำหรับเผยแพร่แล้ว — อ่านบทบรรยายฉบับเต็มด้านล่างระหว่างรอเปิดรับชมทาง YouTube Shorts</span>
          <span class="both-sep"><br/></span>
          <span class="en-only">The short video for <strong>${escapeHtml(ep.ep)}</strong> is coming soon to YouTube Shorts — read the full reflection below in the meantime.</span>
        </div>`;

    const scriptThHtml = currentLang === "en" ? "" : `<div class="modal-script" style="margin-bottom:12px;">${escapeHtml(ep.scriptTh)}<br/><br/><strong style="color:var(--gold);">${escapeHtml(SITE_CONFIG.closingTh)}</strong></div>`;
    const scriptEnHtml = currentLang === "th" ? "" : `<div class="modal-script" style="color:var(--ink-muted);">${escapeHtml(ep.scriptEn)}<br/><br/><strong style="color:var(--gold);">${escapeHtml(SITE_CONFIG.closingEn)}</strong></div>`;
    const modalPillar =
      currentLang === "en"
        ? ep.pillarEn
        : currentLang === "th"
        ? ep.pillarTh
        : `${ep.pillarTh} / ${ep.pillarEn}`;

    modalContent.innerHTML = `
      <div class="section-eyebrow">${escapeHtml(ep.ep)} · ${escapeHtml(modalPillar)}</div>
      <h3 style="margin:0 0 6px;font-size:1.3rem;line-height:1.35;">
        <span class="th-only">${escapeHtml(ep.titleTh)}</span>
        <span class="both-sep"> — </span>
        <span class="en-only" style="font-weight:500;color:var(--ink-muted);">${escapeHtml(ep.titleEn)}</span>
      </h3>
      ${videoHtml}
      ${scriptThHtml}
      ${scriptEnHtml}
    `;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderQA() {
    const q = qaQuery.trim().toLowerCase();
    const items = QA_ARTICLES.filter((item) => {
      const catOk = qaFilter === "all" || item.category === qaFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        item.questionTh,
        item.questionEn,
        item.contextTh,
        item.contextEn,
        item.answerTh.join(" "),
        item.answerEn.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!items.length) {
      qaList.innerHTML = `<div class="empty-state">
        <span class="th-only">ไม่พบคำถามที่ตรงกับคำค้น ลองเปลี่ยนคำค้นหรือส่งคำถามใหม่ด้านล่างได้ครับ</span>
        <span class="both-sep"> · </span>
        <span class="en-only">No matching Q&amp;A found. Try another keyword or share your question below.</span>
      </div>`;
      return;
    }

    qaList.innerHTML = items
      .map((item, idx) => {
        const isOpen = idx === 0 && !q ? "open" : "";
        return `
          <article class="qa-item ${isOpen}" data-qa-id="${escapeHtml(item.id)}">
            <button class="qa-trigger" type="button" aria-expanded="${isOpen ? "true" : "false"}">
              <div>
                <span class="qa-tag">
                  <span class="th-only">${escapeHtml(item.catTh)}</span>
                  <span class="both-sep"> · </span>
                  <span class="en-only">${escapeHtml(item.catEn)}</span>
                </span>
                <h3 class="qa-q">
                  <span class="th-only">${escapeHtml(item.questionTh)}</span>
                  <span class="en-only">${escapeHtml(item.questionEn)}</span>
                </h3>
              </div>
              <span class="qa-chevron" aria-hidden="true">+</span>
            </button>
            <div class="qa-panel">
              <div class="qa-context">
                <span class="th-only">${escapeHtml(item.contextTh)}</span>
                <span class="both-sep"><br/></span>
                <span class="en-only">${escapeHtml(item.contextEn)}</span>
              </div>
              <div class="qa-answer">
                <div class="th-only">
                  ${item.answerTh.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
                </div>
                <div class="en-only ${currentLang === "both" ? "en-block" : ""}">
                  ${item.answerEn.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
                </div>
                <div class="qa-close-q">
                  <span class="th-only">“${escapeHtml(SITE_CONFIG.closingTh)}”</span>
                  <span class="both-sep"><br/></span>
                  <span class="en-only">“${escapeHtml(SITE_CONFIG.closingEn)}”</span>
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    qaList.querySelectorAll(".qa-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".qa-item");
        const nowOpen = card.classList.toggle("open");
        btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
      });
    });
  }

  function hydrateChannelLinks() {
    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      const url = SITE_CONFIG[key];
      if (url) {
        el.setAttribute("href", url);
        el.removeAttribute("aria-disabled");
      } else {
        el.setAttribute("href", "#ask");
        el.classList.add("is-soon");
        const labelSpan = el.querySelector(".channel-cta-label");
        if (labelSpan) {
          labelSpan.innerHTML = `<span class="th-only">เร็วๆ นี้</span><span class="both-sep"> / </span><span class="en-only">Coming Soon</span>`;
        }
      }
    });
  }

  // Wire events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang-set")));
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", () => setTheme(currentTheme === "dark" ? "light" : "dark"));
  }

  document.getElementById("next-reflection").addEventListener("click", () => {
    reflectionIdx = (reflectionIdx + 1) % REFLECTIONS.length;
    renderReflection();
  });

  document.querySelectorAll("[data-ep-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-ep-filter]").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      episodeFilter = pill.getAttribute("data-ep-filter");
      renderEpisodes();
    });
  });

  document.querySelectorAll("[data-qa-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-qa-filter]").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      qaFilter = pill.getAttribute("data-qa-filter");
      renderQA();
    });
  });

  if (qaSearchInput) {
    qaSearchInput.addEventListener("input", (e) => {
      qaQuery = e.target.value;
      renderQA();
    });
  }

  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });

  if (askForm) {
    askForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const contextVal = document.getElementById("ask-context").value.trim();
      const questionVal = document.getElementById("ask-question").value.trim();
      if (!questionVal) return;

      const composed = `[คำถามถึง ก่อนถึงวันสุดท้าย | Before the Final Day]\nบริบท / Context: ${contextVal || "-"}\nคำถาม / Question: ${questionVal}`;

      if (SITE_CONFIG.questionFormUrl) {
        try {
          const res = await fetch(SITE_CONFIG.questionFormUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ context: contextVal, question: questionVal })
          });
          if (res.ok) {
            askForm.reset();
            askFeedback.textContent =
              currentLang === "en"
                ? "Thank you — your question has been sent quietly."
                : "ขอบคุณครับ ส่งคำถามของคุณเรียบร้อยแล้ว";
            return;
          }
        } catch (_) {
          // fall through to copy helper
        }
      }

      try {
        await navigator.clipboard.writeText(composed);
        askFeedback.textContent =
          currentLang === "en"
            ? "Copied! Paste it into our Facebook page inbox to share privately."
            : "คัดลอกคำถามเรียบร้อยแล้ว — กดเปิดข้อความเพจ Facebook เพื่อส่งแบบส่วนตัวได้เลยครับ";
      } catch (_) {
        askFeedback.textContent =
          currentLang === "en"
            ? "Ready — please copy your text and send it via our Facebook page."
            : "คัดลอกข้อความด้านบนแล้วส่งผ่านกล่องข้อความเพจ Facebook ได้เลยครับ";
      }
    });
  }

  // Init
  setTheme(currentTheme);
  hydrateChannelLinks();
  setLang(currentLang);
})();
