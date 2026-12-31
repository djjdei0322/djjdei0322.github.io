(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'quiz_hub_theme_v1';

  const QUIZZES = [
    {
      id: 'server-build',
      code: 'SB100',
      title: '伺服器架設刷題系統',
      subtitle: 'Server Build · Linux 網路服務與監控',
      description: '收錄 100 題單選題、5 大核心單元，支援單元分科練習、模擬測驗、錯題本、收藏與個人筆記。',
      href: './server-build-quiz/index.html',
      accent: 'yellow',
      themeLabel: '淺黃色主題',
      isNew: true,
      totalQuestions: 100,
      tags: ['DNS & BIND', 'OpenLDAP', 'SSL/TLS', 'SNMP & MRTG', 'Nagios & NRPE'],
      storageKey: 'server_build_quiz_v1',
      storageFormat: 'v2-records'
    },
    {
      id: 'ai-agent',
      code: 'A059',
      title: 'AI Agent 規劃師刷題系統',
      subtitle: 'CERPS 中級認證 · 參考題庫',
      description: '收錄中華企業資源規劃學會 A059 完整 174 題、10 大章節，支援章節練習、計時模考、錯題本與題庫檢索。',
      href: './ai-agent-planner-quiz/index.html',
      accent: 'blue',
      themeLabel: '淺藍色主題',
      isNew: false,
      totalQuestions: 174,
      tags: ['語言式 AI', 'MCP / Agent', '10 大章節', '模擬測驗'],
      storageKey: 'cerps_a059_quiz_v1',
      storageFormat: 'v2-records'
    },
    {
      id: 'erp',
      code: 'ERP',
      title: 'Workflow ERP 刷題系統',
      subtitle: '鼎新 Workflow ERP / GP 配銷模組',
      description: '收錄原題庫 200 題與 CERPS A011 配銷模組參考題 71 題（共 271 題），支援來源切換、智慧去重、背題與模擬考。',
      href: './erp-quiz/index.html',
      accent: 'indigo',
      themeLabel: '靛藍色主題',
      isNew: false,
      totalQuestions: 271,
      tags: ['原題庫 200 題', 'CERPS A011 71 題', '智慧去重', '背題模式'],
      storageKey: 'erp_quiz_state_v1',
      storageFormat: 'erp-history'
    }
  ];

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readQuizProgress(quiz) {
    const empty = {
      answered: 0,
      accuracy: null,
      wrong: 0,
      bookmarks: 0
    };

    try {
      const raw = localStorage.getItem(quiz.storageKey);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return empty;

      if (quiz.storageFormat === 'v2-records') {
        const records = parsed.records && typeof parsed.records === 'object' ? parsed.records : {};
        let answered = 0;
        let totalAttempts = 0;
        let totalCorrect = 0;
        let wrong = 0;
        let bookmarks = 0;

        Object.values(records).forEach((r) => {
          if (!r || typeof r !== 'object') return;
          if (Number(r.attempts) > 0) {
            answered++;
            totalAttempts += Number(r.attempts) || 0;
            totalCorrect += Number(r.correct) || 0;
          }
          if (r.inWrongBook) wrong++;
          if (r.bookmarked) bookmarks++;
        });

        return {
          answered: Math.min(answered, quiz.totalQuestions),
          accuracy: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null,
          wrong,
          bookmarks
        };
      }

      if (quiz.storageFormat === 'erp-history') {
        const history = parsed.history && typeof parsed.history === 'object' ? parsed.history : {};
        let answered = 0;
        let totalAttempts = 0;
        let totalCorrect = 0;

        Object.values(history).forEach((h) => {
          if (!h || typeof h !== 'object') return;
          const c = Number(h.correct) || 0;
          const w = Number(h.wrong) || 0;
          if (c + w > 0) {
            answered++;
            totalAttempts += c + w;
            totalCorrect += c;
          }
        });

        const wrong = Array.isArray(parsed.wrongIds) ? parsed.wrongIds.length : 0;
        const bookmarks = Array.isArray(parsed.bookmarks) ? parsed.bookmarks.length : 0;

        return {
          answered: Math.min(answered, quiz.totalQuestions),
          accuracy: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null,
          wrong,
          bookmarks
        };
      }
    } catch (err) {
      console.warn('Could not read progress for', quiz.id, err);
    }

    return empty;
  }

  function renderPortal() {
    const grid = document.getElementById('quiz-grid');
    if (!grid) return;

    let grandTotal = 0;
    let grandAnswered = 0;
    let grandWrong = 0;
    let grandBookmarks = 0;

    const cardsHtml = QUIZZES.map((quiz) => {
      const p = readQuizProgress(quiz);
      const pct = quiz.totalQuestions > 0 ? Math.round((p.answered / quiz.totalQuestions) * 100) : 0;

      grandTotal += quiz.totalQuestions;
      grandAnswered += p.answered;
      grandWrong += p.wrong;
      grandBookmarks += p.bookmarks;

      const tagsHtml = quiz.tags
        .map((tag) => `<span class="topic-tag">${escapeHtml(tag)}</span>`)
        .join('');

      return `
        <a class="quiz-card" href="${escapeHtml(quiz.href)}" data-accent="${escapeHtml(quiz.accent)}" aria-label="前往 ${escapeHtml(quiz.title)}">
          <div class="card-accent-bar" aria-hidden="true"></div>
          <div class="card-body">
            <div class="card-head-row">
              <span class="card-code">${escapeHtml(quiz.code)}</span>
              <div class="card-badges">
                ${quiz.isNew ? '<span class="badge-pill badge-new">NEW</span>' : ''}
                <span class="badge-pill">${escapeHtml(quiz.themeLabel)}</span>
              </div>
            </div>

            <div class="card-title-block">
              <h3>${escapeHtml(quiz.title)}</h3>
              <p class="card-subtitle">${escapeHtml(quiz.subtitle)}</p>
            </div>

            <p class="card-desc">${escapeHtml(quiz.description)}</p>

            <div class="card-tags">${tagsHtml}</div>

            <div class="card-progress-panel">
              <div class="card-progress-top">
                <span>學習進度</span>
                <span class="mono">${p.answered} / ${quiz.totalQuestions} 題（${pct}%）</span>
              </div>
              <div class="card-track">
                <div class="card-track-fill" style="width:${pct}%"></div>
              </div>
              <div class="card-mini-metrics">
                <span class="m-acc">正確率 <strong>${p.accuracy !== null ? p.accuracy + '%' : '--'}</strong></span>
                <span class="m-wrong">錯題 <strong>${p.wrong}</strong></span>
                <span>收藏 <strong>${p.bookmarks}</strong></span>
              </div>
            </div>

            <div class="card-cta">
              <span>${p.answered > 0 ? '繼續刷題' : '進入刷題系統'}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </div>
          </div>
        </a>
      `;
    }).join('');

    grid.innerHTML = cardsHtml;

    const grandPct = grandTotal > 0 ? Math.round((grandAnswered / grandTotal) * 100) : 0;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('stat-total-q', String(grandTotal));
    setText('stat-total-answered', String(grandAnswered));
    setText('stat-total-pct', `整體覆蓋 ${grandPct}%`);
    setText('stat-total-wrong', String(grandWrong));
    setText('stat-total-bookmarks', String(grandBookmarks));
    setText('header-answered', `${grandAnswered} / ${grandTotal}`);
    setText('header-pct', `${grandPct}%`);
    setText('hero-progress-label', `${grandAnswered} / ${grandTotal} 題（${grandPct}%）`);

    const bar = document.getElementById('hero-progress-bar');
    if (bar) bar.style.width = `${grandPct}%`;
  }

  // Theme management (defaults to warm light theme)
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    const sun = document.getElementById('hub-icon-sun');
    const moon = document.getElementById('hub-icon-moon');
    if (sun && moon) {
      sun.hidden = t === 'dark';
      moon.hidden = t !== 'dark';
    }
  }

  function initTheme() {
    let saved = 'light';
    try {
      const v = localStorage.getItem(THEME_STORAGE_KEY);
      if (v === 'dark' || v === 'light') saved = v;
    } catch (_) {
      // ignore storage errors
    }
    applyTheme(saved);

    const btn = document.getElementById('hub-theme-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {
          // ignore
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderPortal();
  });

  // Keep stats fresh when returning via browser Back button or switching tabs
  window.addEventListener('pageshow', renderPortal);
  window.addEventListener('storage', renderPortal);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) renderPortal();
  });
})();
