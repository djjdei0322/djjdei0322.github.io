(function () {
  'use strict';

  const STORAGE_KEY = 'server_build_quiz_v1';
  const DISPLAY_KEYS = ['A', 'B', 'C', 'D'];
  const PASS_SCORE = 70;

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

  // Build ordered chapter list
  const CHAPTERS = [];
  const CHAPTER_MAP = new Map();
  QUESTIONS.forEach((q) => {
    if (!CHAPTER_MAP.has(q.chapter)) {
      const entry = { name: q.chapter, questionIds: [] };
      CHAPTER_MAP.set(q.chapter, entry);
      CHAPTERS.push(entry);
    }
    CHAPTER_MAP.get(q.chapter).questionIds.push(q.id);
  });

  // =========================================================================
  // Utilities
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    return `${pad(mins)}:${pad(secs)}`;
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}/${m}/${day} ${hh}:${mm}`;
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 2400);
  }

  // =========================================================================
  // Persistent State (localStorage)
  // =========================================================================
  function createDefaultState() {
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      theme: 'light',
      settings: {
        shuffleQuestions: false,
        shuffleOptions: false,
        autoNextOnCorrect: false,
        removeWrongWhenCorrect: true
      },
      records: {},
      activeSession: null,
      examHistory: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return createDefaultState();
      const def = createDefaultState();
      return {
        version: 1,
        updatedAt: parsed.updatedAt || def.updatedAt,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        settings: Object.assign({}, def.settings, parsed.settings || {}),
        records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
        activeSession: parsed.activeSession || null,
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch (err) {
      console.warn('Failed to load localStorage:', err);
      return createDefaultState();
    }
  }

  let state = loadState();
  let storageWarningShown = false;

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (!storageWarningShown) {
        storageWarningShown = true;
        showToast('提醒：瀏覽器本機儲存空間無法寫入，紀錄僅保留於本次開啟期間');
      }
      console.warn('Failed to save localStorage:', err);
    }
    updateHeaderBadges();
  }

  function getRecord(qid) {
    if (!state.records[qid]) {
      state.records[qid] = {
        attempts: 0,
        correct: 0,
        wrong: 0,
        lastSelected: null,
        lastCorrect: null,
        lastAnsweredAt: null,
        inWrongBook: false,
        bookmarked: false,
        note: ''
      };
    }
    return state.records[qid];
  }

  function getReadonlyRecord(qid) {
    return (
      state.records[qid] || {
        attempts: 0,
        correct: 0,
        wrong: 0,
        lastSelected: null,
        lastCorrect: null,
        lastAnsweredAt: null,
        inWrongBook: false,
        bookmarked: false,
        note: ''
      }
    );
  }

  function computeGlobalStats() {
    let answeredUnique = 0;
    let lastCorrectCount = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;
    let wrongBookCount = 0;
    let bookmarkCount = 0;
    let noteCount = 0;

    QUESTIONS.forEach((q) => {
      const r = state.records[q.id];
      if (!r) return;
      if (r.attempts > 0) {
        answeredUnique++;
        if (r.lastCorrect) lastCorrectCount++;
        totalAttempts += r.attempts;
        totalCorrect += r.correct;
      }
      if (r.inWrongBook) wrongBookCount++;
      if (r.bookmarked) bookmarkCount++;
      if (r.note && r.note.trim()) noteCount++;
    });

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
    const progressPct = QUESTIONS.length > 0 ? Math.round((answeredUnique / QUESTIONS.length) * 100) : 0;

    return {
      total: QUESTIONS.length,
      answeredUnique,
      lastCorrectCount,
      totalAttempts,
      totalCorrect,
      accuracy,
      progressPct,
      wrongBookCount,
      bookmarkCount,
      noteCount
    };
  }

  // =========================================================================
  // Transient UI State
  // =========================================================================
  const ui = {
    view: 'home', // 'home' | 'practice' | 'exam' | 'review' | 'browse'
    practiceSetup: {
      selectedChapters: new Set(CHAPTERS.map((c) => c.name)),
      scope: 'all', // 'all' | 'unanswered' | 'wrong' | 'bookmarked'
      limit: 'all' // 'all' | 10 | 20 | 30 | 50
    },
    examSetup: {
      count: 50,
      minutes: 60, // 0 = unlimited
      shuffleOptions: true
    },
    reviewTab: 'wrong', // 'wrong' | 'bookmarked' | 'notes'
    reviewShowAnswers: true,
    browse: {
      query: '',
      chapter: 'all',
      status: 'all',
      showAnswers: true,
      revealedIds: new Set()
    },
    resultReviewFilter: 'all', // 'all' | 'wrong'
    viewingHistoryId: null,
    showNoteBox: false,
    timerId: null,
    autoNextTimerId: null
  };

  // =========================================================================
  // Theme Management
  // =========================================================================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
      sun.hidden = theme === 'dark';
      moon.hidden = theme !== 'dark';
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
  }

  // =========================================================================
  // Timer Management (Exam Mode)
  // =========================================================================
  function stopExamTimer() {
    if (ui.timerId) {
      clearInterval(ui.timerId);
      ui.timerId = null;
    }
  }

  function cancelAutoNext() {
    if (ui.autoNextTimerId) {
      clearTimeout(ui.autoNextTimerId);
      ui.autoNextTimerId = null;
    }
  }

  function syncExamTimer() {
    stopExamTimer();
    const s = state.activeSession;
    if (!s || s.mode !== 'exam' || s.submitted || !s.timeLimitSec) return;
    if (ui.view !== 'exam') return;

    ui.timerId = setInterval(() => {
      const sess = state.activeSession;
      if (!sess || sess.mode !== 'exam' || sess.submitted || ui.view !== 'exam') {
        stopExamTimer();
        return;
      }
      sess.remainingSec = Math.max(0, (sess.remainingSec ?? sess.timeLimitSec) - 1);
      saveState();

      const timerEl = document.getElementById('exam-timer-display');
      if (timerEl) {
        timerEl.textContent = formatDuration(sess.remainingSec);
        timerEl.parentElement.classList.toggle('is-urgent', sess.remainingSec <= 300);
      }

      if (sess.remainingSec <= 0) {
        stopExamTimer();
        showToast('作答時間已到，系統自動交卷！');
        submitExamSession();
      }
    }, 1000);
  }

  // =========================================================================
  // Session Creation & Answering
  // =========================================================================
  function startSession({ mode, title, questionIds, shuffleQuestions, shuffleOptions, timeLimitSec = null }) {
    cancelAutoNext();
    stopExamTimer();
    if (!questionIds || questionIds.length === 0) {
      showToast('目前篩選條件下沒有符合的題目');
      return false;
    }

    const orderedIds = shuffleQuestions ? shuffleArray(questionIds) : questionIds.slice();
    const optionOrders = {};
    orderedIds.forEach((qid) => {
      optionOrders[qid] = shuffleOptions ? shuffleArray(DISPLAY_KEYS) : DISPLAY_KEYS.slice();
    });

    state.activeSession = {
      id: 'sess_' + Date.now(),
      mode, // 'practice' | 'wrong' | 'exam'
      title,
      questionIds: orderedIds,
      optionOrders,
      answers: {},
      flagged: {},
      currentIndex: 0,
      startedAt: Date.now(),
      timeLimitSec,
      remainingSec: timeLimitSec,
      submitted: false,
      result: null
    };

    ui.viewingHistoryId = null;
    ui.resultReviewFilter = 'all';
    ui.showNoteBox = false;
    saveState();

    navigateTo(mode === 'exam' ? 'exam' : 'practice');
    return true;
  }

  function recordQuestionAttempt(qid, selectedKey) {
    const q = QUESTION_MAP.get(qid);
    if (!q) return false;
    const isCorrect = selectedKey === q.answer;
    const rec = getRecord(qid);
    rec.attempts += 1;
    if (isCorrect) {
      rec.correct += 1;
      if (state.settings.removeWrongWhenCorrect) {
        rec.inWrongBook = false;
      }
    } else {
      rec.wrong += 1;
      rec.inWrongBook = true;
    }
    rec.lastSelected = selectedKey;
    rec.lastCorrect = isCorrect;
    rec.lastAnsweredAt = new Date().toISOString();
    return isCorrect;
  }

  function handleSelectOption(originalKey) {
    const sess = state.activeSession;
    if (!sess || sess.submitted) return;
    const qid = sess.questionIds[sess.currentIndex];
    const q = QUESTION_MAP.get(qid);
    if (!q) return;

    if (sess.mode === 'exam') {
      sess.answers[qid] = originalKey;
      saveState();
      renderCurrentView();
      return;
    }

    // Practice / wrong mode: immediate feedback (lock once answered in this session)
    if (sess.answers[qid]) return;
    sess.answers[qid] = originalKey;
    const isCorrect = recordQuestionAttempt(qid, originalKey);
    saveState();
    renderCurrentView();

    if (isCorrect && state.settings.autoNextOnCorrect && sess.currentIndex < sess.questionIds.length - 1) {
      cancelAutoNext();
      ui.autoNextTimerId = setTimeout(() => {
        if (state.activeSession && state.activeSession.id === sess.id && !state.activeSession.submitted) {
          goToQuestion(sess.currentIndex + 1);
        }
      }, 650);
    }
  }

  function goToQuestion(idx) {
    cancelAutoNext();
    const sess = state.activeSession;
    if (!sess) return;
    if (idx < 0 || idx >= sess.questionIds.length) return;
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    sess.currentIndex = idx;
    ui.showNoteBox = false;
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleBookmark(qid) {
    const rec = getRecord(qid);
    rec.bookmarked = !rec.bookmarked;
    saveState();
    showToast(rec.bookmarked ? `已收藏第 ${qid} 題` : `已取消收藏第 ${qid} 題`);
    renderCurrentView();
  }

  function toggleFlag(qid) {
    const sess = state.activeSession;
    if (!sess) return;
    sess.flagged[qid] = !sess.flagged[qid];
    saveState();
    renderCurrentView();
  }

  function saveQuestionNote(qid, text) {
    const rec = getRecord(qid);
    rec.note = text;
    saveState();
  }

  function submitExamSession() {
    const sess = state.activeSession;
    if (!sess || sess.mode !== 'exam' || sess.submitted) return;
    stopExamTimer();

    let correctCount = 0;
    const wrongIds = [];
    const chapterStats = {};

    sess.questionIds.forEach((qid) => {
      const q = QUESTION_MAP.get(qid);
      const selected = sess.answers[qid] || null;
      const isCorrect = selected === q.answer;

      if (!chapterStats[q.chapter]) {
        chapterStats[q.chapter] = { chapter: q.chapter, total: 0, correct: 0 };
      }
      chapterStats[q.chapter].total += 1;

      if (selected) {
        recordQuestionAttempt(qid, selected);
      } else {
        // Unanswered in exam counts as wrong in exam result & add to wrong book
        const rec = getRecord(qid);
        rec.attempts += 1;
        rec.wrong += 1;
        rec.lastSelected = null;
        rec.lastCorrect = false;
        rec.lastAnsweredAt = new Date().toISOString();
        rec.inWrongBook = true;
      }

      if (isCorrect) {
        correctCount += 1;
        chapterStats[q.chapter].correct += 1;
      } else {
        wrongIds.push(qid);
      }
    });

    const total = sess.questionIds.length;
    const score = Math.round((correctCount / total) * 100);
    const passed = score >= PASS_SCORE;
    const elapsedSec = sess.timeLimitSec
      ? sess.timeLimitSec - (sess.remainingSec ?? 0)
      : Math.max(1, Math.round((Date.now() - sess.startedAt) / 1000));

    const resultRecord = {
      id: 'exam_' + Date.now(),
      finishedAt: new Date().toISOString(),
      title: sess.title,
      total,
      correctCount,
      score,
      passed,
      durationSec: elapsedSec,
      questionIds: sess.questionIds.slice(),
      answers: Object.assign({}, sess.answers),
      wrongIds,
      chapterBreakdown: Object.values(chapterStats)
    };

    sess.submitted = true;
    sess.result = resultRecord;
    state.examHistory.unshift(resultRecord);
    if (state.examHistory.length > 30) {
      state.examHistory = state.examHistory.slice(0, 30);
    }
    ui.resultReviewFilter = 'all';
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function abandonSession() {
    cancelAutoNext();
    stopExamTimer();
    state.activeSession = null;
    saveState();
    renderCurrentView();
  }

  // =========================================================================
  // Navigation
  // =========================================================================
  function navigateTo(view) {
    cancelAutoNext();
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    ui.view = view;
    if (view !== 'exam') {
      stopExamTimer();
      ui.viewingHistoryId = null;
    }
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });
    renderCurrentView();
    syncExamTimer();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateHeaderBadges() {
    const stats = computeGlobalStats();
    const badge = document.getElementById('nav-wrong-count');
    if (badge) {
      badge.textContent = String(stats.wrongBookCount);
      badge.hidden = stats.wrongBookCount === 0;
    }
  }

  // =========================================================================
  // View Renderers
  // =========================================================================
  function renderCurrentView() {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (ui.view === 'home') {
      main.innerHTML = renderHomeView();
      bindHomeEvents();
    } else if (ui.view === 'practice') {
      const s = state.activeSession;
      if (s && (s.mode === 'practice' || s.mode === 'wrong')) {
        main.innerHTML = renderWorkspaceView(s);
        bindWorkspaceEvents(s);
      } else {
        main.innerHTML = renderPracticeSetupView();
        bindPracticeSetupEvents();
      }
    } else if (ui.view === 'exam') {
      if (ui.viewingHistoryId) {
        const hist = state.examHistory.find((h) => h.id === ui.viewingHistoryId);
        if (hist) {
          main.innerHTML = renderExamResultView(hist, true);
          bindExamResultEvents(hist, true);
          return;
        }
        ui.viewingHistoryId = null;
      }
      const s = state.activeSession;
      if (s && s.mode === 'exam') {
        if (s.submitted && s.result) {
          main.innerHTML = renderExamResultView(s.result, false);
          bindExamResultEvents(s.result, false);
        } else {
          main.innerHTML = renderWorkspaceView(s);
          bindWorkspaceEvents(s);
          syncExamTimer();
        }
      } else {
        main.innerHTML = renderExamSetupView();
        bindExamSetupEvents();
      }
    } else if (ui.view === 'review') {
      main.innerHTML = renderReviewView();
      bindReviewEvents();
    } else if (ui.view === 'browse') {
      main.innerHTML = renderBrowseView();
      bindBrowseEvents();
    }
  }

  // -------------------------------------------------------------------------
  // 1. HOME VIEW
  // -------------------------------------------------------------------------
  function renderHomeView() {
    const stats = computeGlobalStats();
    const s = state.activeSession;
    const hasResume = s && !s.submitted;
    const lastExam = state.examHistory[0] || null;

    let resumeHtml = '';
    if (hasResume) {
      const answeredCount = Object.keys(s.answers || {}).length;
      const modeLabel = s.mode === 'exam' ? '模擬測驗' : s.mode === 'wrong' ? '錯題特訓' : '刷題練習';
      resumeHtml = `
        <section class="resume-banner" aria-label="繼續上次進度">
          <div class="resume-info">
            <span class="resume-title">上次未完成的${modeLabel}：${escapeHtml(s.title)}</span>
            <span class="resume-desc">進度：第 ${s.currentIndex + 1} / ${s.questionIds.length} 題（已作答 ${answeredCount} 題）</span>
          </div>
          <div class="resume-actions">
            <button type="button" id="home-resume-btn" class="btn btn-primary btn-sm">繼續作答</button>
            <button type="button" id="home-discard-btn" class="btn btn-secondary btn-sm">結束本次進度</button>
          </div>
        </section>
      `;
    }

    const chapterRows = CHAPTERS.map((ch, idx) => {
      const total = ch.questionIds.length;
      let done = 0;
      let attempts = 0;
      let correct = 0;
      ch.questionIds.forEach((qid) => {
        const r = state.records[qid];
        if (r && r.attempts > 0) {
          done++;
          attempts += r.attempts;
          correct += r.correct;
        }
      });
      const pct = Math.round((done / total) * 100);
      const acc = attempts > 0 ? `${Math.round((correct / attempts) * 100)}%` : '—';

      return `
        <div class="chapter-row">
          <span class="chapter-index">${String(idx + 1).padStart(2, '0')}</span>
          <div>
            <div class="chapter-name">${escapeHtml(ch.name)}</div>
            <div class="chapter-meta-mobile">已練 ${done}/${total} 題 · 正確率 ${acc}</div>
          </div>
          <div class="chapter-progress">
            <div class="chapter-progress-text">
              <span>${done}/${total} 題</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="chapter-accuracy">${acc}</div>
          <div class="chapter-action">
            <button type="button" class="btn btn-secondary btn-sm chapter-start-btn" data-chapter="${escapeHtml(ch.name)}">練習本章</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">伺服器架設（Server Build）刷題系統</h1>
          <p class="page-subtitle">Linux 網路伺服器建置與監控題庫 · 共 ${stats.total} 題 · 5 大單元</p>
        </div>
      </div>

      ${resumeHtml}

      <section class="panel summary-strip" aria-label="學習進度總覽">
        <div class="summary-top">
          <div class="summary-metrics">
            <div class="metric-item">
              <span class="metric-label">刷題覆蓋進度</span>
              <span class="metric-value">${stats.answeredUnique}<span style="font-size:0.95rem;color:var(--text-muted);font-weight:500;"> / ${stats.total}</span></span>
              <span class="metric-sub">已完成 ${stats.progressPct}%</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">累計正確率</span>
              <span class="metric-value ${stats.accuracy !== null && stats.accuracy >= 70 ? 'metric-value--correct' : ''}">${stats.accuracy !== null ? stats.accuracy + '%' : '—'}</span>
              <span class="metric-sub">累計作答 ${stats.totalAttempts} 次</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">待複習錯題</span>
              <span class="metric-value ${stats.wrongBookCount > 0 ? 'metric-value--wrong' : ''}">${stats.wrongBookCount}</span>
              <span class="metric-sub">已收藏 ${stats.bookmarkCount} 題</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">最近模擬測驗</span>
              <span class="metric-value">${lastExam ? lastExam.score + '分' : '—'}</span>
              <span class="metric-sub">${lastExam ? (lastExam.passed ? '已達及格標準' : '未達 70 分') : '尚未進行模考'}</span>
            </div>
          </div>
        </div>

        <div class="progress-track" aria-label="整體完成度 ${stats.progressPct}%">
          <div class="progress-fill" style="width:${stats.progressPct}%"></div>
        </div>

        <div class="quick-actions">
          <button type="button" id="quick-all-order" class="btn btn-primary">全部順序刷題</button>
          <button type="button" id="quick-random-20" class="btn btn-secondary">隨機 20 題快刷</button>
          <button type="button" id="quick-mock-50" class="btn btn-secondary">50 題模擬測驗</button>
          <button type="button" id="quick-wrong-drill" class="btn btn-subtle" ${stats.wrongBookCount === 0 ? 'disabled' : ''}>錯題特訓（${stats.wrongBookCount}）</button>
        </div>
      </section>

      <section aria-label="章節列表">
        <div class="section-heading">
          <span>章節分科練習</span>
          <span style="font-size:0.8rem;font-weight:500;color:var(--text-muted);">所有學習進度自動保存於本機瀏覽器</span>
        </div>
        <div class="panel chapter-list">
          ${chapterRows}
        </div>
      </section>
    `;
  }

  function bindHomeEvents() {
    const resumeBtn = document.getElementById('home-resume-btn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        const s = state.activeSession;
        if (!s) return;
        navigateTo(s.mode === 'exam' ? 'exam' : 'practice');
      });
    }

    const discardBtn = document.getElementById('home-discard-btn');
    if (discardBtn) {
      discardBtn.addEventListener('click', () => {
        abandonSession();
        showToast('已結束上次作答進度');
      });
    }

    document.getElementById('quick-all-order')?.addEventListener('click', () => {
      startSession({
        mode: 'practice',
        title: `全部題庫順序練習（${QUESTIONS.length} 題）`,
        questionIds: QUESTIONS.map((q) => q.id),
        shuffleQuestions: false,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.getElementById('quick-random-20')?.addEventListener('click', () => {
      const ids = shuffleArray(QUESTIONS.map((q) => q.id)).slice(0, 20);
      startSession({
        mode: 'practice',
        title: '隨機 20 題快速練習',
        questionIds: ids,
        shuffleQuestions: false,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.getElementById('quick-mock-50')?.addEventListener('click', () => {
      const ids = shuffleArray(QUESTIONS.map((q) => q.id)).slice(0, 50);
      startSession({
        mode: 'exam',
        title: '模擬測驗（50 題 / 60 分鐘）',
        questionIds: ids,
        shuffleQuestions: false,
        shuffleOptions: true,
        timeLimitSec: 60 * 60
      });
    });

    document.getElementById('quick-wrong-drill')?.addEventListener('click', () => {
      const wrongIds = QUESTIONS.filter((q) => getReadonlyRecord(q.id).inWrongBook).map((q) => q.id);
      startSession({
        mode: 'wrong',
        title: `錯題本特訓（${wrongIds.length} 題）`,
        questionIds: wrongIds,
        shuffleQuestions: true,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.querySelectorAll('.chapter-start-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chName = btn.dataset.chapter;
        const ch = CHAPTER_MAP.get(chName);
        if (!ch) return;
        startSession({
          mode: 'practice',
          title: ch.name,
          questionIds: ch.questionIds,
          shuffleQuestions: state.settings.shuffleQuestions,
          shuffleOptions: state.settings.shuffleOptions
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // 2. PRACTICE SETUP VIEW
  // -------------------------------------------------------------------------
  function getFilteredPracticeIds() {
    const selected = ui.practiceSetup.selectedChapters;
    const scope = ui.practiceSetup.scope;
    return QUESTIONS.filter((q) => {
      if (!selected.has(q.chapter)) return false;
      const r = getReadonlyRecord(q.id);
      if (scope === 'unanswered') return r.attempts === 0;
      if (scope === 'wrong') return r.inWrongBook;
      if (scope === 'bookmarked') return r.bookmarked;
      return true;
    }).map((q) => q.id);
  }

  function renderPracticeSetupView() {
    const matchedIds = getFilteredPracticeIds();
    const limitVal = ui.practiceSetup.limit;
    const finalCount = limitVal === 'all' ? matchedIds.length : Math.min(matchedIds.length, Number(limitVal));

    const chapterChecks = CHAPTERS.map((ch, idx) => {
      const checked = ui.practiceSetup.selectedChapters.has(ch.name);
      return `
        <label class="chapter-check-item">
          <span class="chapter-check-left">
            <input type="checkbox" class="prac-ch-check" value="${escapeHtml(ch.name)}" ${checked ? 'checked' : ''}>
            <span class="chapter-check-title">${String(idx + 1).padStart(2, '0')}. ${escapeHtml(ch.name)}</span>
          </span>
          <span class="chapter-check-count">${ch.questionIds.length} 題</span>
        </label>
      `;
    }).join('');

    const scopes = [
      { id: 'all', label: '全部題目' },
      { id: 'unanswered', label: '僅未作答' },
      { id: 'wrong', label: '僅錯題本' },
      { id: 'bookmarked', label: '僅已收藏' }
    ];

    const limits = [
      { id: 'all', label: '全部' },
      { id: 10, label: '10 題' },
      { id: 20, label: '20 題' },
      { id: 30, label: '30 題' },
      { id: 50, label: '50 題' }
    ];

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">自訂刷題練習</h1>
          <p class="page-subtitle">選擇章節範圍與題目條件，作答後立即顯示正解與紀錄統計</p>
        </div>
      </div>

      <div class="setup-grid">
        <section class="panel panel-pad">
          <div class="section-heading">
            <span>選擇章節</span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="prac-select-all" class="btn btn-subtle btn-sm">全選</button>
              <button type="button" id="prac-clear-all" class="btn btn-subtle btn-sm">清空</button>
            </div>
          </div>
          <div class="chapter-checks">${chapterChecks}</div>
        </section>

        <section class="panel panel-pad">
          <div class="form-group">
            <span class="form-label">題目篩選條件</span>
            <div class="segmented-group">
              ${scopes
                .map(
                  (sc) => `
                <button type="button" class="seg-btn prac-scope-btn ${ui.practiceSetup.scope === sc.id ? 'is-selected' : ''}" data-scope="${sc.id}">${sc.label}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">出題數量</span>
            <div class="segmented-group">
              ${limits
                .map(
                  (lm) => `
                <button type="button" class="seg-btn prac-limit-btn ${String(ui.practiceSetup.limit) === String(lm.id) ? 'is-selected' : ''}" data-limit="${lm.id}">${lm.label}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">練習偏好設定</span>
            <div class="toggle-list">
              <label class="toggle-row">
                <span class="toggle-text">
                  <span class="toggle-title">隨機題目順序</span>
                  <span class="toggle-desc">打亂章節與題號順序出題</span>
                </span>
                <input type="checkbox" id="opt-shuffle-q" ${state.settings.shuffleQuestions ? 'checked' : ''}>
              </label>
              <label class="toggle-row">
                <span class="toggle-text">
                  <span class="toggle-title">隨機選項順序</span>
                  <span class="toggle-desc">打亂 A/B/C/D 選項避免背位置</span>
                </span>
                <input type="checkbox" id="opt-shuffle-o" ${state.settings.shuffleOptions ? 'checked' : ''}>
              </label>
              <label class="toggle-row">
                <span class="toggle-text">
                  <span class="toggle-title">答對自動跳下一題</span>
                  <span class="toggle-desc">答對後停頓 0.6 秒自動前進</span>
                </span>
                <input type="checkbox" id="opt-auto-next" ${state.settings.autoNextOnCorrect ? 'checked' : ''}>
              </label>
              <label class="toggle-row">
                <span class="toggle-text">
                  <span class="toggle-title">答對後自動移出錯題本</span>
                  <span class="toggle-desc">幫助聚焦尚未熟練的題目</span>
                </span>
                <input type="checkbox" id="opt-remove-wrong" ${state.settings.removeWrongWhenCorrect ? 'checked' : ''}>
              </label>
            </div>
          </div>

          <button type="button" id="prac-start-btn" class="btn btn-primary" style="width:100%;margin-top:6px;" ${finalCount === 0 ? 'disabled' : ''}>
            開始練習（共 ${finalCount} 題）
          </button>
        </section>
      </div>
    `;
  }

  function bindPracticeSetupEvents() {
    document.getElementById('prac-select-all')?.addEventListener('click', () => {
      ui.practiceSetup.selectedChapters = new Set(CHAPTERS.map((c) => c.name));
      renderCurrentView();
    });
    document.getElementById('prac-clear-all')?.addEventListener('click', () => {
      ui.practiceSetup.selectedChapters = new Set();
      renderCurrentView();
    });

    document.querySelectorAll('.prac-ch-check').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) ui.practiceSetup.selectedChapters.add(cb.value);
        else ui.practiceSetup.selectedChapters.delete(cb.value);
        renderCurrentView();
      });
    });

    document.querySelectorAll('.prac-scope-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceSetup.scope = btn.dataset.scope;
        renderCurrentView();
      });
    });

    document.querySelectorAll('.prac-limit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceSetup.limit = btn.dataset.limit === 'all' ? 'all' : Number(btn.dataset.limit);
        renderCurrentView();
      });
    });

    document.getElementById('opt-shuffle-q')?.addEventListener('change', (e) => {
      state.settings.shuffleQuestions = e.target.checked;
      saveState();
    });
    document.getElementById('opt-shuffle-o')?.addEventListener('change', (e) => {
      state.settings.shuffleOptions = e.target.checked;
      saveState();
    });
    document.getElementById('opt-auto-next')?.addEventListener('change', (e) => {
      state.settings.autoNextOnCorrect = e.target.checked;
      saveState();
    });
    document.getElementById('opt-remove-wrong')?.addEventListener('change', (e) => {
      state.settings.removeWrongWhenCorrect = e.target.checked;
      saveState();
    });

    document.getElementById('prac-start-btn')?.addEventListener('click', () => {
      let ids = getFilteredPracticeIds();
      if (state.settings.shuffleQuestions || ui.practiceSetup.limit !== 'all') {
        if (state.settings.shuffleQuestions) ids = shuffleArray(ids);
      }
      if (ui.practiceSetup.limit !== 'all') {
        ids = ids.slice(0, Number(ui.practiceSetup.limit));
      }
      const chCount = ui.practiceSetup.selectedChapters.size;
      const title =
        chCount === CHAPTERS.length
          ? `全範圍刷題（${ids.length} 題）`
          : chCount === 1
          ? Array.from(ui.practiceSetup.selectedChapters)[0]
          : `自選 ${chCount} 章節練習（${ids.length} 題）`;

      startSession({
        mode: ui.practiceSetup.scope === 'wrong' ? 'wrong' : 'practice',
        title,
        questionIds: ids,
        shuffleQuestions: false,
        shuffleOptions: state.settings.shuffleOptions
      });
    });
  }

  // -------------------------------------------------------------------------
  // 3. MOCK EXAM SETUP VIEW
  // -------------------------------------------------------------------------
  function renderExamSetupView() {
    const counts = [20, 50, QUESTIONS.length];
    const times = [
      { min: 30, label: '30 分鐘' },
      { min: 60, label: '60 分鐘' },
      { min: 90, label: '90 分鐘' },
      { min: 0, label: '不限時' }
    ];

    let historyHtml = '';
    if (state.examHistory.length === 0) {
      historyHtml = `
        <div class="empty-state" style="padding:32px 16px;">
          <p class="empty-title">尚無模擬測驗紀錄</p>
          <p class="empty-desc">完成測驗後，成績與各章節分析將自動保存於您的瀏覽器中</p>
        </div>
      `;
    } else {
      historyHtml = state.examHistory
        .map(
          (h) => `
          <div class="history-row">
            <div>
              <div style="font-weight:600;font-size:0.92rem;">${escapeHtml(h.title)}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);font-family:var(--font-mono);margin-top:2px;">
                ${formatDateTime(h.finishedAt)} · 用時 ${formatDuration(h.durationSec)} · 答對 ${h.correctCount}/${h.total}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="result-verdict ${h.passed ? 'is-pass' : 'is-fail'}" style="font-family:var(--font-mono);">
                ${h.score} 分
              </span>
              <button type="button" class="btn btn-secondary btn-sm view-history-btn" data-hid="${escapeHtml(h.id)}">檢視試卷</button>
            </div>
          </div>
        `
        )
        .join('');
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">模擬測驗</h1>
          <p class="page-subtitle">擬真計時測驗模式，交卷後統一計分並產生章節弱點分析（及格標準 70 分）</p>
        </div>
      </div>

      <div class="setup-grid">
        <section class="panel panel-pad">
          <h2 class="section-heading">測驗設定</h2>

          <div class="form-group">
            <span class="form-label">測驗題數（全題庫隨機抽題）</span>
            <div class="segmented-group">
              ${counts
                .map(
                  (c) => `
                <button type="button" class="seg-btn exam-count-btn ${ui.examSetup.count === c ? 'is-selected' : ''}" data-count="${c}">
                  ${c === QUESTIONS.length ? `全題庫 ${c} 題` : `${c} 題`}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="form-group">
            <span class="form-label">作答時間限制</span>
            <div class="segmented-group">
              ${times
                .map(
                  (t) => `
                <button type="button" class="seg-btn exam-time-btn ${ui.examSetup.minutes === t.min ? 'is-selected' : ''}" data-min="${t.min}">${t.label}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="toggle-row">
              <span class="toggle-text">
                <span class="toggle-title">隨機排列選項順序</span>
                <span class="toggle-desc">每次模擬考打亂 A/B/C/D 選項順序</span>
              </span>
              <input type="checkbox" id="exam-shuffle-opt" ${ui.examSetup.shuffleOptions ? 'checked' : ''}>
            </label>
          </div>

          <button type="button" id="exam-start-btn" class="btn btn-primary" style="width:100%;">
            開始模擬測驗（${ui.examSetup.count} 題）
          </button>
        </section>

        <section class="panel">
          <div style="padding:18px 20px 10px;">
            <h2 class="section-heading" style="margin:0;">歷次測驗紀錄（最近 ${state.examHistory.length} 筆）</h2>
          </div>
          <div>${historyHtml}</div>
        </section>
      </div>
    `;
  }

  function bindExamSetupEvents() {
    document.querySelectorAll('.exam-count-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.examSetup.count = Number(btn.dataset.count);
        renderCurrentView();
      });
    });

    document.querySelectorAll('.exam-time-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.examSetup.minutes = Number(btn.dataset.min);
        renderCurrentView();
      });
    });

    document.getElementById('exam-shuffle-opt')?.addEventListener('change', (e) => {
      ui.examSetup.shuffleOptions = e.target.checked;
    });

    document.getElementById('exam-start-btn')?.addEventListener('click', () => {
      const ids = shuffleArray(QUESTIONS.map((q) => q.id)).slice(0, ui.examSetup.count);
      const timeLabel = ui.examSetup.minutes > 0 ? `${ui.examSetup.minutes} 分鐘` : '不限時';
      startSession({
        mode: 'exam',
        title: `模擬測驗（${ids.length} 題 / ${timeLabel}）`,
        questionIds: ids,
        shuffleQuestions: false,
        shuffleOptions: ui.examSetup.shuffleOptions,
        timeLimitSec: ui.examSetup.minutes > 0 ? ui.examSetup.minutes * 60 : null
      });
    });

    document.querySelectorAll('.view-history-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.viewingHistoryId = btn.dataset.hid;
        ui.resultReviewFilter = 'all';
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // -------------------------------------------------------------------------
  // 4. ACTIVE QUIZ / EXAM WORKSPACE VIEW
  // -------------------------------------------------------------------------
  function buildNavigatorHtml(sess) {
    const isExam = sess.mode === 'exam';
    const answeredTotal = Object.keys(sess.answers).length;
    const cells = sess.questionIds
      .map((qid, i) => {
        const q = QUESTION_MAP.get(qid);
        const ans = sess.answers[qid];
        const cls = ['nav-cell'];
        if (i === sess.currentIndex) cls.push('is-current');
        if (ans) {
          if (isExam) cls.push('is-answered');
          else cls.push(ans === q.answer ? 'is-correct' : 'is-wrong');
        }
        if (sess.flagged[qid]) cls.push('is-flagged');
        return `<button type="button" class="${cls.join(' ')}" data-nav-idx="${i}" aria-label="跳至第 ${i + 1} 題">${i + 1}</button>`;
      })
      .join('');

    const legend = isExam
      ? `
        <span class="legend-item"><span class="legend-dot legend-dot--answered"></span>已作答</span>
        <span class="legend-item"><span class="legend-dot"></span>未作答</span>
        <span class="legend-item"><span class="legend-dot legend-dot--flagged"></span>已標記</span>
      `
      : `
        <span class="legend-item"><span class="legend-dot legend-dot--correct"></span>答對</span>
        <span class="legend-item"><span class="legend-dot legend-dot--wrong"></span>答錯</span>
        <span class="legend-item"><span class="legend-dot"></span>未答</span>
      `;

    return `
      <div class="nav-rail-header">
        <span class="nav-rail-title">題號導覽</span>
        <span class="nav-rail-progress">${answeredTotal}/${sess.questionIds.length}</span>
      </div>
      <div class="nav-grid">${cells}</div>
      <div class="nav-legend">${legend}</div>
    `;
  }

  function renderWorkspaceView(sess) {
    const isExam = sess.mode === 'exam';
    const qid = sess.questionIds[sess.currentIndex];
    const q = QUESTION_MAP.get(qid);
    const rec = getReadonlyRecord(qid);
    const selectedOrigKey = sess.answers[qid] || null;
    const isRevealed = !isExam && Boolean(selectedOrigKey);
    const order = (sess.optionOrders && sess.optionOrders[qid]) || DISPLAY_KEYS;
    const answeredTotal = Object.keys(sess.answers).length;
    const pct = Math.round(((sess.currentIndex + 1) / sess.questionIds.length) * 100);

    const optionsHtml = order
      .map((origKey, idx) => {
        const displayKey = DISPLAY_KEYS[idx];
        const cls = ['option-btn'];
        let statusText = '';

        if (isExam) {
          if (selectedOrigKey === origKey) cls.push('is-selected');
        } else if (isRevealed) {
          if (origKey === q.answer) {
            cls.push('is-correct');
            statusText = '正確答案';
          } else if (origKey === selectedOrigKey) {
            cls.push('is-wrong');
            statusText = '您的作答';
          }
        }

        return `
          <button type="button" class="${cls.join(' ')}" data-orig-key="${origKey}" id="opt-btn-${displayKey}" ${isRevealed ? 'disabled' : ''}>
            <span class="option-key">${displayKey}</span>
            <span class="option-text">${escapeHtml(q.options[origKey])}</span>
            ${statusText ? `<span class="option-status">${statusText}</span>` : ''}
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (isRevealed) {
      const isCorrect = selectedOrigKey === q.answer;
      const correctDisplayIdx = order.indexOf(q.answer);
      const correctDisplayKey = DISPLAY_KEYS[correctDisplayIdx] || q.answer;
      feedbackHtml = `
        <div class="feedback-box ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
          <span class="feedback-main">
            ${isCorrect ? '答對了！' : `答錯了 — 正確答案為 ${correctDisplayKey}`}
          </span>
          <span class="feedback-stats">
            本題歷史：對 ${rec.correct} / 錯 ${rec.wrong}
          </span>
        </div>
      `;
    }

    const hasNote = Boolean(rec.note && rec.note.trim());
    const showNote = !isExam && (ui.showNoteBox || hasNote);

    const timerHtml =
      isExam && sess.timeLimitSec
        ? `
          <span class="session-timer ${(sess.remainingSec ?? sess.timeLimitSec) <= 300 ? 'is-urgent' : ''}" aria-label="剩餘時間">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span id="exam-timer-display">${formatDuration(sess.remainingSec ?? sess.timeLimitSec)}</span>
          </span>
        `
        : '';

    const modeBadge = isExam ? '模擬測驗' : sess.mode === 'wrong' ? '錯題特訓' : '刷題練習';

    return `
      <div class="session-topbar">
        <div class="session-meta">
          <span class="session-badge">${modeBadge}</span>
          <span class="session-counter">${sess.currentIndex + 1} / ${sess.questionIds.length}</span>
          <span style="font-size:0.86rem;color:var(--text-secondary);">${escapeHtml(sess.title)}</span>
          ${timerHtml}
        </div>
        <div class="session-controls">
          <button type="button" id="open-drawer-btn" class="btn btn-secondary btn-sm mobile-nav-trigger">題號導覽 (${answeredTotal}/${sess.questionIds.length})</button>
          ${
            isExam
              ? `<button type="button" id="exam-submit-btn" class="btn btn-primary btn-sm">交卷評分</button>`
              : `<button type="button" id="session-new-btn" class="btn btn-secondary btn-sm">重新出題</button>`
          }
        </div>
      </div>

      <div class="progress-track" style="margin-bottom:18px;height:5px;">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="workspace-layout">
        <div class="workspace-main">
          <article class="panel question-card">
            <div class="question-meta-row">
              <div class="question-meta-left">
                <span class="question-chapter">${escapeHtml(q.chapter)}</span>
                <span class="question-id-tag">題庫 #${q.id}</span>
              </div>
              <div class="question-tools">
                ${
                  isExam
                    ? `<button type="button" id="flag-q-btn" class="tool-chip ${sess.flagged[qid] ? 'is-flagged' : ''}">
                        ${sess.flagged[qid] ? '已標記待檢' : '標記待檢'}
                      </button>`
                    : `<button type="button" id="toggle-note-btn" class="tool-chip">
                        ${hasNote ? '編輯筆記' : '新增筆記'}
                      </button>`
                }
                <button type="button" id="bookmark-q-btn" class="tool-chip ${rec.bookmarked ? 'is-bookmarked' : ''}">
                  ${rec.bookmarked ? '★ 已收藏' : '☆ 收藏'}
                </button>
              </div>
            </div>

            <h1 class="question-stem">${escapeHtml(q.question)}</h1>

            <div class="options-list" role="group" aria-label="選項列表">
              ${optionsHtml}
            </div>

            ${feedbackHtml}

            ${
              showNote
                ? `
                <div class="note-box">
                  <div class="note-header">
                    <label for="question-note-input" class="note-label">個人學習筆記（自動儲存於本機瀏覽器）</label>
                    <span id="note-saved-hint" class="note-saved-hint"></span>
                  </div>
                  <textarea id="question-note-input" class="note-textarea" placeholder="記下關鍵觀念、易混淆點或助記口訣...">${escapeHtml(rec.note || '')}</textarea>
                </div>
              `
                : ''
            }

            <div class="question-footer">
              <button type="button" id="prev-q-btn" class="btn btn-secondary" ${sess.currentIndex === 0 ? 'disabled' : ''}>← 上一題</button>
              <div style="display:flex;gap:8px;">
                ${
                  sess.currentIndex === sess.questionIds.length - 1
                    ? isExam
                      ? `<button type="button" id="exam-submit-bottom-btn" class="btn btn-primary">完成並交卷</button>`
                      : `<button type="button" id="practice-finish-btn" class="btn btn-primary">完成本次練習</button>`
                    : `<button type="button" id="next-q-btn" class="btn btn-primary">下一題 →</button>`
                }
              </div>
            </div>
          </article>

          <div class="shortcut-hint" aria-hidden="true">
            <span><span class="kbd">A</span><span class="kbd">B</span><span class="kbd">C</span><span class="kbd">D</span> 或 <span class="kbd">1</span>–<span class="kbd">4</span> 選答</span>
            <span><span class="kbd">←</span><span class="kbd">→</span> 切換題目</span>
            <span><span class="kbd">S</span> 收藏本題</span>
            ${isExam ? '<span><span class="kbd">F</span> 標記待檢</span>' : ''}
          </div>
        </div>

        <aside class="panel nav-rail" aria-label="題號導覽面板">
          ${buildNavigatorHtml(sess)}
        </aside>
      </div>
    `;
  }

  function bindWorkspaceEvents(sess) {
    const qid = sess.questionIds[sess.currentIndex];

    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleSelectOption(btn.dataset.origKey);
      });
    });

    document.getElementById('prev-q-btn')?.addEventListener('click', () => goToQuestion(sess.currentIndex - 1));
    document.getElementById('next-q-btn')?.addEventListener('click', () => goToQuestion(sess.currentIndex + 1));
    document.getElementById('bookmark-q-btn')?.addEventListener('click', () => toggleBookmark(qid));
    document.getElementById('flag-q-btn')?.addEventListener('click', () => toggleFlag(qid));

    document.getElementById('toggle-note-btn')?.addEventListener('click', () => {
      ui.showNoteBox = !ui.showNoteBox;
      renderCurrentView();
      const input = document.getElementById('question-note-input');
      if (input) input.focus();
    });

    const noteInput = document.getElementById('question-note-input');
    if (noteInput) {
      let saveTimeout = null;
      noteInput.addEventListener('input', () => {
        const hint = document.getElementById('note-saved-hint');
        if (hint) hint.textContent = '儲存中...';
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
          saveQuestionNote(qid, noteInput.value);
          if (hint) hint.textContent = '已自動儲存';
        }, 300);
      });
    }

    document.getElementById('session-new-btn')?.addEventListener('click', () => {
      abandonSession();
    });

    document.getElementById('practice-finish-btn')?.addEventListener('click', () => {
      const total = sess.questionIds.length;
      let correct = 0;
      sess.questionIds.forEach((id) => {
        if (sess.answers[id] === QUESTION_MAP.get(id).answer) correct++;
      });
      abandonSession();
      showToast(`練習完成！本次答對 ${correct} / ${total} 題`);
      navigateTo('home');
    });

    const handleSubmitClick = () => {
      const unanswered = sess.questionIds.length - Object.keys(sess.answers).length;
      if (unanswered > 0) {
        const ok = window.confirm(`您還有 ${unanswered} 題尚未作答，確定要現在交卷評分嗎？`);
        if (!ok) return;
      }
      submitExamSession();
    };

    document.getElementById('exam-submit-btn')?.addEventListener('click', handleSubmitClick);
    document.getElementById('exam-submit-bottom-btn')?.addEventListener('click', handleSubmitClick);

    // Desktop nav rail clicks
    document.querySelectorAll('.nav-rail .nav-cell').forEach((cell) => {
      cell.addEventListener('click', () => goToQuestion(Number(cell.dataset.navIdx)));
    });

    // Mobile drawer
    document.getElementById('open-drawer-btn')?.addEventListener('click', () => {
      const backdrop = document.getElementById('drawer-backdrop');
      const body = document.getElementById('drawer-body');
      if (!backdrop || !body) return;
      body.innerHTML = buildNavigatorHtml(sess);
      body.querySelectorAll('.nav-cell').forEach((cell) => {
        cell.addEventListener('click', () => {
          backdrop.hidden = true;
          goToQuestion(Number(cell.dataset.navIdx));
        });
      });
      backdrop.hidden = false;
    });
  }

  // -------------------------------------------------------------------------
  // 5. EXAM RESULT VIEW
  // -------------------------------------------------------------------------
  function renderExamResultView(result, isHistory) {
    const breakdown = result.chapterBreakdown || (() => {
      const map = {};
      result.questionIds.forEach((qid) => {
        const q = QUESTION_MAP.get(qid);
        if (!q) return;
        if (!map[q.chapter]) map[q.chapter] = { chapter: q.chapter, total: 0, correct: 0 };
        map[q.chapter].total++;
        if (result.answers[qid] === q.answer) map[q.chapter].correct++;
      });
      return Object.values(map);
    })();

    const chapterRows = breakdown
      .map((b) => {
        const pct = Math.round((b.correct / b.total) * 100);
        return `
          <div class="chapter-row" style="grid-template-columns:minmax(0,1fr) 150px 72px;">
            <div class="chapter-name">${escapeHtml(b.chapter)}</div>
            <div class="chapter-progress">
              <div class="chapter-progress-text">
                <span>${b.correct}/${b.total} 對</span>
                <span>${pct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${pct >= 70 ? 'progress-fill--correct' : ''}" style="width:${pct}%"></div>
              </div>
            </div>
            <div class="chapter-accuracy">${pct}%</div>
          </div>
        `;
      })
      .join('');

    const filteredIds =
      ui.resultReviewFilter === 'wrong' ? result.wrongIds : result.questionIds;

    const reviewCards = filteredIds
      .map((qid, idx) => {
        const q = QUESTION_MAP.get(qid);
        if (!q) return '';
        const userAns = result.answers[qid] || null;
        const isCorrect = userAns === q.answer;
        const rec = getReadonlyRecord(qid);

        const optsHtml = DISPLAY_KEYS.map((k) => {
          const cls = ['browse-opt'];
          if (k === q.answer) cls.push('is-answer');
          else if (k === userAns && !isCorrect) cls.push('is-user-wrong');
          return `<div class="${cls.join(' ')}"><strong>${k}.</strong> ${escapeHtml(q.options[k])}</div>`;
        }).join('');

        return `
          <article class="panel browse-card">
            <div class="browse-card-head">
              <div class="browse-tags">
                <span class="tag tag--id">第 ${idx + 1} 題（題庫 #${q.id}）</span>
                <span class="tag">${escapeHtml(q.chapter)}</span>
                <span class="tag ${isCorrect ? 'tag--correct' : 'tag--wrong'}">
                  ${isCorrect ? '答對' : userAns ? `答錯（選 ${userAns}，正解 ${q.answer}）` : `未作答（正解 ${q.answer}）`}
                </span>
              </div>
              <button type="button" class="tool-chip result-bookmark-btn ${rec.bookmarked ? 'is-bookmarked' : ''}" data-qid="${q.id}">
                ${rec.bookmarked ? '★ 已收藏' : '☆ 收藏'}
              </button>
            </div>
            <p class="browse-stem">${escapeHtml(q.question)}</p>
            <div class="browse-options">${optsHtml}</div>
          </article>
        `;
      })
      .join('');

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${isHistory ? '歷史測驗檢討' : '模擬測驗成績單'}</h1>
          <p class="page-subtitle">${escapeHtml(result.title)} · 交卷時間 ${formatDateTime(result.finishedAt)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            result.wrongIds.length > 0
              ? `<button type="button" id="result-retry-wrong" class="btn btn-primary btn-sm">重練本卷錯題（${result.wrongIds.length}）</button>`
              : ''
          }
          <button type="button" id="result-back-exam" class="btn btn-secondary btn-sm">返回模擬測驗</button>
        </div>
      </div>

      <section class="panel result-hero">
        <div class="result-score-wrap">
          <span class="result-score ${result.passed ? 'is-pass' : 'is-fail'}">${result.score}<span style="font-size:1.2rem;margin-left:2px;">分</span></span>
          <span class="result-verdict ${result.passed ? 'is-pass' : 'is-fail'}">${result.passed ? '通過測驗（≥ 70 分）' : '未達及格標準（70 分）'}</span>
        </div>

        <div class="result-meta-grid">
          <div class="metric-item">
            <span class="metric-label">答對題數</span>
            <span class="metric-value metric-value--correct">${result.correctCount} / ${result.total}</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">答錯／未答</span>
            <span class="metric-value ${result.wrongIds.length > 0 ? 'metric-value--wrong' : ''}">${result.wrongIds.length}</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">作答用時</span>
            <span class="metric-value">${formatDuration(result.durationSec)}</span>
          </div>
          <div class="metric-item">
            <span class="metric-label">錯題歸檔</span>
            <span class="metric-value" style="font-size:0.98rem;padding-top:6px;">已自動加入錯題本</span>
          </div>
        </div>
      </section>

      <section style="margin-bottom:24px;">
        <h2 class="section-heading">各章節得分分布</h2>
        <div class="panel chapter-list">${chapterRows}</div>
      </section>

      <section>
        <div class="section-heading">
          <span>試題逐題檢討</span>
          <div class="segmented-group">
            <button type="button" class="seg-btn result-filter-btn ${ui.resultReviewFilter === 'all' ? 'is-selected' : ''}" data-filter="all">全部題目（${result.questionIds.length}）</button>
            <button type="button" class="seg-btn result-filter-btn ${ui.resultReviewFilter === 'wrong' ? 'is-selected' : ''}" data-filter="wrong">僅看錯題（${result.wrongIds.length}）</button>
          </div>
        </div>
        <div class="browse-list">
          ${reviewCards || '<div class="panel empty-state"><p class="empty-title">太棒了，本卷全數答對！</p></div>'}
        </div>
      </section>
    `;
  }

  function bindExamResultEvents(result, isHistory) {
    document.getElementById('result-back-exam')?.addEventListener('click', () => {
      if (isHistory) {
        ui.viewingHistoryId = null;
      } else {
        state.activeSession = null;
        saveState();
      }
      renderCurrentView();
    });

    document.getElementById('result-retry-wrong')?.addEventListener('click', () => {
      startSession({
        mode: 'wrong',
        title: `模考錯題重練（${result.wrongIds.length} 題）`,
        questionIds: result.wrongIds,
        shuffleQuestions: false,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.querySelectorAll('.result-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.resultReviewFilter = btn.dataset.filter;
        renderCurrentView();
      });
    });

    document.querySelectorAll('.result-bookmark-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookmark(Number(btn.dataset.qid)));
    });
  }

  // -------------------------------------------------------------------------
  // 6. WRONG BOOK, BOOKMARKS & NOTES VIEW
  // -------------------------------------------------------------------------
  function renderReviewView() {
    const wrongList = QUESTIONS.filter((q) => getReadonlyRecord(q.id).inWrongBook);
    const bookmarkList = QUESTIONS.filter((q) => getReadonlyRecord(q.id).bookmarked);
    const noteList = QUESTIONS.filter((q) => {
      const r = getReadonlyRecord(q.id);
      return r.note && r.note.trim();
    });

    const activeList =
      ui.reviewTab === 'wrong'
        ? wrongList
        : ui.reviewTab === 'bookmarked'
        ? bookmarkList
        : noteList;

    const cardsHtml =
      activeList.length === 0
        ? `
          <div class="panel empty-state">
            <p class="empty-title">
              ${
                ui.reviewTab === 'wrong'
                  ? '目前錯題本是空的'
                  : ui.reviewTab === 'bookmarked'
                  ? '尚未收藏任何題目'
                  : '尚未撰寫任何題目筆記'
              }
            </p>
            <p class="empty-desc">
              ${
                ui.reviewTab === 'wrong'
                  ? '在刷題練習或模擬測驗中答錯的題目，系統都會自動收集於此。'
                  : ui.reviewTab === 'bookmarked'
                  ? '作答或瀏覽題庫時點擊「收藏」即可將重點題目收錄至此。'
                  : '在練習畫面點擊「新增筆記」即可針對易錯觀念寫下個人筆記。'
              }
            </p>
            <button type="button" id="review-go-practice" class="btn btn-primary btn-sm">前往刷題練習</button>
          </div>
        `
        : activeList
            .map((q) => {
              const r = getReadonlyRecord(q.id);
              const optsHtml = DISPLAY_KEYS.map((k) => {
                const cls = ['browse-opt'];
                if (ui.reviewShowAnswers && k === q.answer) cls.push('is-answer');
                return `<div class="${cls.join(' ')}"><strong>${k}.</strong> ${escapeHtml(q.options[k])}</div>`;
              }).join('');

              return `
                <article class="panel browse-card">
                  <div class="browse-card-head">
                    <div class="browse-tags">
                      <span class="tag tag--id">#${q.id}</span>
                      <span class="tag">${escapeHtml(q.chapter)}</span>
                      ${r.wrong > 0 ? `<span class="tag tag--wrong">累計答錯 ${r.wrong} 次</span>` : ''}
                      ${r.bookmarked ? `<span class="tag tag--bookmark">★ 已收藏</span>` : ''}
                    </div>
                    <div style="display:flex;gap:6px;">
                      ${
                        ui.reviewTab === 'wrong'
                          ? `<button type="button" class="tool-chip remove-wrong-btn" data-qid="${q.id}">移出錯題本</button>`
                          : ''
                      }
                      <button type="button" class="tool-chip review-bookmark-btn ${r.bookmarked ? 'is-bookmarked' : ''}" data-qid="${q.id}">
                        ${r.bookmarked ? '取消收藏' : '收藏'}
                      </button>
                    </div>
                  </div>
                  <p class="browse-stem">${escapeHtml(q.question)}</p>
                  <div class="browse-options">${optsHtml}</div>
                  ${r.note && r.note.trim() ? `<div class="browse-note-preview"><strong>筆記：</strong>${escapeHtml(r.note)}</div>` : ''}
                </article>
              `;
            })
            .join('');

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">錯題本與個人收藏</h1>
          <p class="page-subtitle">集中複習曾答錯的題目、標記重點與個人筆記</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            activeList.length > 0
              ? `<button type="button" id="review-drill-btn" class="btn btn-primary btn-sm">開始特訓這 ${activeList.length} 題</button>`
              : ''
          }
          <button type="button" id="review-toggle-ans" class="btn btn-secondary btn-sm">
            ${ui.reviewShowAnswers ? '隱藏答案（自測）' : '顯示正解'}
          </button>
        </div>
      </div>

      <div class="toolbar">
        <div class="segmented-group">
          <button type="button" class="seg-btn review-tab-btn ${ui.reviewTab === 'wrong' ? 'is-selected' : ''}" data-tab="wrong">錯題本（${wrongList.length}）</button>
          <button type="button" class="seg-btn review-tab-btn ${ui.reviewTab === 'bookmarked' ? 'is-selected' : ''}" data-tab="bookmarked">已收藏（${bookmarkList.length}）</button>
          <button type="button" class="seg-btn review-tab-btn ${ui.reviewTab === 'notes' ? 'is-selected' : ''}" data-tab="notes">個人筆記（${noteList.length}）</button>
        </div>
      </div>

      <div class="browse-list">${cardsHtml}</div>
    `;
  }

  function bindReviewEvents() {
    document.querySelectorAll('.review-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.reviewTab = btn.dataset.tab;
        renderCurrentView();
      });
    });

    document.getElementById('review-toggle-ans')?.addEventListener('click', () => {
      ui.reviewShowAnswers = !ui.reviewShowAnswers;
      renderCurrentView();
    });

    document.getElementById('review-go-practice')?.addEventListener('click', () => navigateTo('practice'));

    document.getElementById('review-drill-btn')?.addEventListener('click', () => {
      let ids = [];
      let title = '';
      if (ui.reviewTab === 'wrong') {
        ids = QUESTIONS.filter((q) => getReadonlyRecord(q.id).inWrongBook).map((q) => q.id);
        title = `錯題本特訓（${ids.length} 題）`;
      } else if (ui.reviewTab === 'bookmarked') {
        ids = QUESTIONS.filter((q) => getReadonlyRecord(q.id).bookmarked).map((q) => q.id);
        title = `收藏題庫練習（${ids.length} 題）`;
      } else {
        ids = QUESTIONS.filter((q) => {
          const r = getReadonlyRecord(q.id);
          return r.note && r.note.trim();
        }).map((q) => q.id);
        title = `筆記題目複習（${ids.length} 題）`;
      }
      startSession({
        mode: ui.reviewTab === 'wrong' ? 'wrong' : 'practice',
        title,
        questionIds: ids,
        shuffleQuestions: state.settings.shuffleQuestions,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.querySelectorAll('.remove-wrong-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = Number(btn.dataset.qid);
        const rec = getRecord(qid);
        rec.inWrongBook = false;
        saveState();
        showToast(`已將第 ${qid} 題移出錯題本`);
        renderCurrentView();
      });
    });

    document.querySelectorAll('.review-bookmark-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookmark(Number(btn.dataset.qid)));
    });
  }

  // -------------------------------------------------------------------------
  // 7. BROWSE & SEARCH VIEW
  // -------------------------------------------------------------------------
  function getFilteredBrowseQuestions() {
    const kw = ui.browse.query.trim().toLowerCase();
    return QUESTIONS.filter((q) => {
      if (ui.browse.chapter !== 'all' && q.chapter !== ui.browse.chapter) return false;
      const r = getReadonlyRecord(q.id);
      if (ui.browse.status === 'unanswered' && r.attempts > 0) return false;
      if (ui.browse.status === 'wrong' && !r.inWrongBook) return false;
      if (ui.browse.status === 'correct' && !r.lastCorrect) return false;
      if (ui.browse.status === 'bookmarked' && !r.bookmarked) return false;
      if (ui.browse.status === 'noted' && !(r.note && r.note.trim())) return false;

      if (kw) {
        const hay = [
          String(q.id),
          q.chapter,
          q.question,
          q.options.A,
          q.options.B,
          q.options.C,
          q.options.D,
          r.note || ''
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderBrowseView() {
    const list = getFilteredBrowseQuestions();
    const chapterOptions = CHAPTERS.map(
      (ch, idx) =>
        `<option value="${escapeHtml(ch.name)}" ${ui.browse.chapter === ch.name ? 'selected' : ''}>${String(idx + 1).padStart(2, '0')}. ${escapeHtml(ch.name)} (${ch.questionIds.length})</option>`
    ).join('');

    const cardsHtml =
      list.length === 0
        ? `
          <div class="panel empty-state">
            <p class="empty-title">找不到符合條件的題目</p>
            <p class="empty-desc">請嘗試更換關鍵字或調整章節／狀態篩選條件</p>
          </div>
        `
        : list
            .map((q) => {
              const r = getReadonlyRecord(q.id);
              const showAns = ui.browse.showAnswers || ui.browse.revealedIds.has(q.id);
              const optsHtml = DISPLAY_KEYS.map((k) => {
                const cls = ['browse-opt'];
                if (showAns && k === q.answer) cls.push('is-answer');
                return `<div class="${cls.join(' ')}"><strong>${k}.</strong> ${escapeHtml(q.options[k])}</div>`;
              }).join('');

              return `
                <article class="panel browse-card">
                  <div class="browse-card-head">
                    <div class="browse-tags">
                      <span class="tag tag--id">#${q.id}</span>
                      <span class="tag">${escapeHtml(q.chapter)}</span>
                      ${r.inWrongBook ? '<span class="tag tag--wrong">錯題</span>' : ''}
                      ${r.attempts > 0 && !r.inWrongBook && r.lastCorrect ? '<span class="tag tag--correct">曾答對</span>' : ''}
                    </div>
                    <div style="display:flex;gap:6px;">
                      ${
                        !ui.browse.showAnswers
                          ? `<button type="button" class="tool-chip browse-reveal-btn" data-qid="${q.id}">${showAns ? '隱藏答案' : '看答案'}</button>`
                          : ''
                      }
                      <button type="button" class="tool-chip browse-bookmark-btn ${r.bookmarked ? 'is-bookmarked' : ''}" data-qid="${q.id}">
                        ${r.bookmarked ? '★ 已收藏' : '☆ 收藏'}
                      </button>
                    </div>
                  </div>
                  <p class="browse-stem">${escapeHtml(q.question)}</p>
                  <div class="browse-options">${optsHtml}</div>
                  ${r.note && r.note.trim() ? `<div class="browse-note-preview"><strong>筆記：</strong>${escapeHtml(r.note)}</div>` : ''}
                </article>
              `;
            })
            .join('');

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">題庫檢索與背題模式</h1>
          <p class="page-subtitle">搜尋全部 ${QUESTIONS.length} 題關鍵字，或切換隱藏答案快速複習</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            list.length > 0
              ? `<button type="button" id="browse-practice-filtered" class="btn btn-primary btn-sm">刷篩選出的 ${list.length} 題</button>`
              : ''
          }
          <button type="button" id="browse-toggle-answers" class="btn btn-secondary btn-sm">
            ${ui.browse.showAnswers ? '切換為背題模式（隱藏答案）' : '顯示全部答案'}
          </button>
        </div>
      </div>

      <div class="toolbar">
        <input type="search" id="browse-search-input" class="search-input" placeholder="搜尋題號、題幹、選項或筆記（如：MCP、Token、Ragic）..." value="${escapeHtml(ui.browse.query)}">
        <select id="browse-chapter-select" class="select-input" aria-label="篩選章節">
          <option value="all">全部章節 (${QUESTIONS.length})</option>
          ${chapterOptions}
        </select>
        <select id="browse-status-select" class="select-input" aria-label="篩選狀態">
          <option value="all" ${ui.browse.status === 'all' ? 'selected' : ''}>全部狀態</option>
          <option value="unanswered" ${ui.browse.status === 'unanswered' ? 'selected' : ''}>未作答</option>
          <option value="wrong" ${ui.browse.status === 'wrong' ? 'selected' : ''}>錯題本中</option>
          <option value="correct" ${ui.browse.status === 'correct' ? 'selected' : ''}>最近答對</option>
          <option value="bookmarked" ${ui.browse.status === 'bookmarked' ? 'selected' : ''}>已收藏</option>
          <option value="noted" ${ui.browse.status === 'noted' ? 'selected' : ''}>有個人筆記</option>
        </select>
      </div>

      <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">
        共找到 <strong style="font-family:var(--font-mono);color:var(--text-primary);">${list.length}</strong> 題
      </div>

      <div class="browse-list" id="browse-list-container">${cardsHtml}</div>
    `;
  }

  function bindBrowseEvents() {
    const searchInput = document.getElementById('browse-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const pos = searchInput.selectionStart;
        ui.browse.query = searchInput.value;
        renderCurrentView();
        const nextInput = document.getElementById('browse-search-input');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    document.getElementById('browse-chapter-select')?.addEventListener('change', (e) => {
      ui.browse.chapter = e.target.value;
      renderCurrentView();
    });

    document.getElementById('browse-status-select')?.addEventListener('change', (e) => {
      ui.browse.status = e.target.value;
      renderCurrentView();
    });

    document.getElementById('browse-toggle-answers')?.addEventListener('click', () => {
      ui.browse.showAnswers = !ui.browse.showAnswers;
      ui.browse.revealedIds.clear();
      renderCurrentView();
    });

    document.getElementById('browse-practice-filtered')?.addEventListener('click', () => {
      const ids = getFilteredBrowseQuestions().map((q) => q.id);
      startSession({
        mode: 'practice',
        title: `題庫篩選練習（${ids.length} 題）`,
        questionIds: ids,
        shuffleQuestions: state.settings.shuffleQuestions,
        shuffleOptions: state.settings.shuffleOptions
      });
    });

    document.querySelectorAll('.browse-reveal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = Number(btn.dataset.qid);
        if (ui.browse.revealedIds.has(qid)) ui.browse.revealedIds.delete(qid);
        else ui.browse.revealedIds.add(qid);
        renderCurrentView();
      });
    });

    document.querySelectorAll('.browse-bookmark-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookmark(Number(btn.dataset.qid)));
    });
  }

  // =========================================================================
  // Local Storage Data Management Modal
  // =========================================================================
  function openStorageModal() {
    const backdrop = document.getElementById('modal-backdrop');
    const body = document.getElementById('storage-modal-body');
    if (!backdrop || !body) return;

    const stats = computeGlobalStats();
    let bytes = 0;
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '';
      bytes = new Blob([raw]).size;
    } catch (_) {
      bytes = 0;
    }
    const kbText = (bytes / 1024).toFixed(1) + ' KB';

    body.innerHTML = `
      <p class="modal-note">
        本系統採純前端架構，您的作答紀錄、錯題本、收藏題目、個人筆記與模擬測驗成績全部儲存在<strong>目前這台裝置的瀏覽器本機空間（localStorage）</strong>。若要更換裝置或避免清除瀏覽紀錄時遺失資料，建議定期匯出備份檔。
      </p>

      <div class="storage-stat-grid">
        <div class="storage-stat-box">
          <div class="storage-stat-label">本機佔用空間</div>
          <div class="storage-stat-val">${kbText}</div>
        </div>
        <div class="storage-stat-box">
          <div class="storage-stat-label">已練習題數</div>
          <div class="storage-stat-val">${stats.answeredUnique} / ${stats.total}</div>
        </div>
        <div class="storage-stat-box">
          <div class="storage-stat-label">錯題／收藏／筆記</div>
          <div class="storage-stat-val">${stats.wrongBookCount} / ${stats.bookmarkCount} / ${stats.noteCount}</div>
        </div>
        <div class="storage-stat-box">
          <div class="storage-stat-label">模擬測驗次數</div>
          <div class="storage-stat-val">${state.examHistory.length} 次</div>
        </div>
      </div>

      <div class="modal-actions-stack">
        <button type="button" id="btn-export-json" class="btn btn-primary">匯出本機學習紀錄（JSON 備份檔）</button>
        <button type="button" id="btn-import-json" class="btn btn-secondary">匯入學習紀錄（還原 JSON 檔案）</button>
        <button type="button" id="btn-clear-wrong" class="btn btn-subtle" ${stats.wrongBookCount === 0 ? 'disabled' : ''}>清空錯題本（保留作答統計與筆記）</button>
        <button type="button" id="btn-reset-all" class="btn btn-danger">重置所有瀏覽器本機紀錄</button>
      </div>
    `;

    backdrop.hidden = false;

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const payload = JSON.stringify(state, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `server-build-quiz-backup-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('已下載本機學習紀錄備份檔');
    });

    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      const input = document.getElementById('import-file-input');
      if (input) {
        input.value = '';
        input.click();
      }
    });

    document.getElementById('btn-clear-wrong')?.addEventListener('click', () => {
      if (!window.confirm('確定要清空錯題本清單嗎？（您的作答次數統計、收藏與筆記將會保留）')) return;
      Object.values(state.records).forEach((r) => {
        r.inWrongBook = false;
      });
      saveState();
      showToast('已清空錯題本');
      openStorageModal();
      renderCurrentView();
    });

    document.getElementById('btn-reset-all')?.addEventListener('click', () => {
      if (!window.confirm('確定要清除所有本機學習紀錄嗎？包含作答進度、錯題本、收藏、筆記與模考紀錄，此操作無法復原。')) return;
      const keepTheme = state.theme;
      stopExamTimer();
      cancelAutoNext();
      state = createDefaultState();
      state.theme = keepTheme;
      saveState();
      backdrop.hidden = true;
      showToast('已重置所有本機紀錄');
      navigateTo('home');
    });
  }

  function closeStorageModal() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.hidden = true;
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object' || typeof parsed.records !== 'object') {
          throw new Error('Invalid backup structure');
        }
        const def = createDefaultState();
        state = {
          version: 1,
          updatedAt: new Date().toISOString(),
          theme: parsed.theme === 'dark' ? 'dark' : state.theme,
          settings: Object.assign({}, def.settings, parsed.settings || {}),
          records: parsed.records || {},
          activeSession: parsed.activeSession || null,
          examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
        };
        applyTheme(state.theme);
        saveState();
        closeStorageModal();
        showToast('已成功匯入並還原學習紀錄！');
        renderCurrentView();
      } catch (err) {
        showToast('匯入失敗：檔案格式不正確');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // =========================================================================
  // Keyboard Shortcuts
  // =========================================================================
  function handleKeyDown(e) {
    // Ignore when modal open or typing inside input/textarea/select
    const modalOpen = !document.getElementById('modal-backdrop')?.hidden;
    if (e.key === 'Escape') {
      closeStorageModal();
      const drawer = document.getElementById('drawer-backdrop');
      if (drawer) drawer.hidden = true;
      return;
    }
    if (modalOpen) return;

    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const sess = state.activeSession;
    if (!sess || sess.submitted) return;
    const inWorkspace =
      (ui.view === 'practice' && (sess.mode === 'practice' || sess.mode === 'wrong')) ||
      (ui.view === 'exam' && sess.mode === 'exam');
    if (!inWorkspace) return;

    const qid = sess.questionIds[sess.currentIndex];
    const order = (sess.optionOrders && sess.optionOrders[qid]) || DISPLAY_KEYS;
    const keyUpper = e.key.toUpperCase();

    if (['A', 'B', 'C', 'D'].includes(keyUpper)) {
      const idx = DISPLAY_KEYS.indexOf(keyUpper);
      if (order[idx]) {
        e.preventDefault();
        handleSelectOption(order[idx]);
      }
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (order[idx]) {
        e.preventDefault();
        handleSelectOption(order[idx]);
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToQuestion(sess.currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToQuestion(sess.currentIndex + 1);
    } else if (e.key === 'Enter' && sess.mode !== 'exam' && sess.answers[qid]) {
      e.preventDefault();
      if (sess.currentIndex < sess.questionIds.length - 1) {
        goToQuestion(sess.currentIndex + 1);
      }
    } else if (keyUpper === 'S') {
      e.preventDefault();
      toggleBookmark(qid);
    } else if (keyUpper === 'F' && sess.mode === 'exam') {
      e.preventDefault();
      toggleFlag(qid);
    }
  }

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    applyTheme(state.theme);
    updateHeaderBadges();

    document.getElementById('brand-home-btn')?.addEventListener('click', () => navigateTo('home'));
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => navigateTo(tab.dataset.view));
    });

    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
    document.getElementById('storage-modal-btn')?.addEventListener('click', openStorageModal);
    document.getElementById('modal-close-btn')?.addEventListener('click', closeStorageModal);
    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeStorageModal();
    });

    const drawerBackdrop = document.getElementById('drawer-backdrop');
    document.getElementById('drawer-close-btn')?.addEventListener('click', () => {
      if (drawerBackdrop) drawerBackdrop.hidden = true;
    });
    drawerBackdrop?.addEventListener('click', (e) => {
      if (e.target.id === 'drawer-backdrop') drawerBackdrop.hidden = true;
    });

    document.getElementById('import-file-input')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleImportFile(file);
    });

    document.addEventListener('keydown', handleKeyDown);

    renderCurrentView();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
