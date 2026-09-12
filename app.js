/* ================================================================
   GoTerminal — App Controller (app.js)
   State machine, routing, event bus, localStorage persistence
   ================================================================ */

window.App = (function () {

  const STORAGE_KEY = 'goTerminal_v1';
  const DEFAULT_STATE = {
    player: {
      name: null,
      xp: 0,
      level: 1,
      badges: [],
      streak: 0,
      lastActive: null,
    },
    progress: {
      currentLessonId: 'p1-l1',
      completedLessons: [],
      completedExercises: [],
      unlockedPhases: [1],
      dailyActivity: {},
      dailyQuests: null,
      earnedAchievements: [],
      foundEasterEggs: [],
      quizScores: {},
    },
    settings: {
      soundEnabled: false,
      animationsEnabled: true,
      playgroundOpen: true,
    },
    ui: {
      expandedPhases: [1],
      currentView: 'home',
    },
  };

  let state = null;

  /* ── Load / Save State ──────────────────────────────────────── */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        // Deep merge with defaults
        state = deepMerge(JSON.parse(JSON.stringify(DEFAULT_STATE)), saved);
        // Migration: exercises were once stored as lessons — strip them out
        state.progress.completedLessons = (state.progress.completedLessons || [])
          .filter(id => !String(id).startsWith('ex_'));
      } else {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    } catch (e) {
      console.warn('State load failed, using defaults:', e);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('State save failed:', e);
    }
  }

  function resetState() {
    if (confirm('⚠️ Reset ALL progress? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      location.reload();
    }
  }

  function deepMerge(target, source) {
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        if (!target[key]) target[key] = {};
        deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
    return target;
  }

  /* ── View Routing ───────────────────────────────────────────── */
  function showView(viewId) {
    const views = ['home-view', 'dashboard-view', 'lesson-view'];
    views.forEach(v => {
      const el = document.getElementById(v);
      if (el) el.style.display = 'none';
    });
    const target = document.getElementById(viewId);
    if (target) target.style.display = 'flex';
    state.ui.currentView = viewId;
  }

  function navigateToHome() {
    const app = document.getElementById('app');
    if (app) app.className = 'view-home';
    showView('home-view');
    window.Terminal.startMatrixRain('matrix-canvas');
    window.Terminal.animateHomeTerminal('home-terminal', state.player.name);
    updateHomeStats();
  }

  function navigateToDashboard() {
    window.Terminal.stopMatrixRain();
    const app = document.getElementById('app');
    if (app) {
      app.className = 'view-app';
      if (state.settings.playgroundOpen) app.classList.add('playground-open');
    }
    showView('dashboard-view');
    renderDashboard();
  }

  function navigateToLesson(lessonId) {
    const lesson = window.Curriculum.getLesson(lessonId);
    if (!lesson) { console.warn('Lesson not found:', lessonId); return; }

    // Check if lesson is unlocked
    if (!window.Curriculum.isLessonUnlocked(lessonId, state.progress.completedLessons, state.player.level)) {
      window.Gamification.showToast({ icon: '🔒', title: 'Locked', message: 'Complete previous lessons to unlock this one.' });
      return;
    }

    // Boss battle check
    if (lesson.bossLesson) {
      App._currentBossPhase = `phase${lesson.phase}`;
      window.Gamification.startBossBattle(`phase${lesson.phase}`);
      return;
    }

    window.Terminal.stopMatrixRain();
    const app = document.getElementById('app');
    if (app) {
      app.className = 'view-app';
      if (state.settings.playgroundOpen) app.classList.add('playground-open');
    }

    state.progress.currentLessonId = lessonId;
    saveState();

    showView('lesson-view');
    renderLesson(lesson);
    updateSidebar(lessonId);

    // Set playground code
    if (window.Playground && lesson.codeExample) {
      window.Playground.setCode(lesson.codeExample);
    }
  }

  /* ── Lesson Renderer ────────────────────────────────────────── */
  let lessonRenderToken = 0;

  async function renderLesson(lesson) {
    const token = ++lessonRenderToken;
    const view = document.getElementById('lesson-view');
    if (!view) return;

    view.style.flexDirection = 'column';
    view.style.overflow = 'auto';

    // Build the lesson layout
    view.innerHTML = `
      <div id="lesson-container" style="max-width:900px;margin:0 auto;width:100%;padding:32px">
        <div class="lesson-header">
          <div class="lesson-phase-badge">
            <span class="badge badge-${window.Curriculum.getPhase(lesson.phase)?.color || 'green'}">
              Phase ${lesson.phase} · Lesson ${lesson.lesson}
            </span>
          </div>
          <h1 class="lesson-title">
            <span class="title-num">${String(lesson.lesson).padStart(2,'0')}.</span>
            ${window.Terminal.escapeHtml(lesson.title)}
          </h1>
          <div class="lesson-subtitle">${window.Terminal.escapeHtml(lesson.subtitle)}</div>
          <div class="lesson-meta">
            <span class="text-gold">⭐ +${lesson.xpReward} XP on completion</span>
            <span>·</span>
            <span>${(lesson.exercises || []).length} exercises</span>
            <span>·</span>
            <span>${(lesson.quiz || []).length} quiz questions</span>
          </div>
        </div>
        <div class="lesson-body" id="lesson-body"></div>
      </div>`;

    const body = document.getElementById('lesson-body');
    if (!body) return;

    // Render theory
    if (lesson.theory && lesson.theory.length > 0) {
      const theorySection = document.createElement('div');
      theorySection.id = 'theory-section';
      body.appendChild(theorySection);
      await window.Terminal.renderLessonTheory(lesson, theorySection);
    }

    // A newer navigation took over while theory rendered — abandon this stale render
    if (token !== lessonRenderToken) return;

    // Code Example
    if (lesson.codeExample && lesson.codeExample.trim()) {
      const exHeader = window.Terminal.buildSectionHeading('💻', 'Code Example', 'cyan');
      body.appendChild(exHeader);
      const exBlock = window.Terminal.buildCodeBlock(lesson.codeExample, 'go');
      exBlock.style.margin = '0 0 32px';

      // Add "Run in Playground" button
      const runInPG = document.createElement('button');
      runInPG.className = 'btn btn-secondary btn-sm';
      runInPG.style.marginTop = '8px';
      runInPG.textContent = '▶ Open in Playground';
      runInPG.onclick = () => {
        if (window.Playground) window.Playground.setCode(lesson.codeExample);
        const app = document.getElementById('app');
        if (app) app.classList.add('playground-open');
      };
      body.appendChild(exBlock);
      body.appendChild(runInPG);
    }

    // Exercises
    if (lesson.exercises && lesson.exercises.length > 0) {
      const exHeader = window.Terminal.buildSectionHeading('💪', 'Exercises', 'green');
      exHeader.style.marginTop = '40px';
      body.appendChild(exHeader);

      const exContainer = document.createElement('div');
      body.appendChild(exContainer);
      window.Terminal.renderExercises(lesson.exercises, exContainer, (exId, xp) => {
        window.Gamification.markExerciseComplete(exId, xp);
      });
    }

    // Quiz
    if (lesson.quiz && lesson.quiz.length > 0) {
      const qHeader = window.Terminal.buildSectionHeading('⚡', 'Knowledge Check', 'gold');
      qHeader.style.marginTop = '40px';
      body.appendChild(qHeader);

      const quizContainer = document.createElement('div');
      body.appendChild(quizContainer);
      window.Terminal.renderQuiz(lesson.quiz, quizContainer, (score, total, pct) => {
        // Store quiz score
        state.progress.quizScores[lesson.id] = pct;
        saveState();

        // Award XP based on score
        const xpBonus = Math.round(lesson.xpReward * 0.3 * (pct / 100));
        if (xpBonus > 0) window.Gamification.awardXP(xpBonus, 'Quiz completion');

        // Quest completion
        if (pct === 100) window.Gamification.completeQuest('q_ace_quiz');

        // Show completion option
        showLessonComplete(lesson);
      });
    }

    // Common Mistakes
    if (lesson.commonMistakes && lesson.commonMistakes.length > 0) {
      const mistakesHeader = window.Terminal.buildSectionHeading('⚠️', 'Common Mistakes', 'red');
      mistakesHeader.style.marginTop = '40px';
      body.appendChild(mistakesHeader);
      window.Terminal.renderCommonMistakes(lesson.commonMistakes, body);
    }

    // Navigation
    const navDiv = document.createElement('div');
    navDiv.className = 'lesson-nav';
    const prev = window.Curriculum.getPrevLesson(lesson.id);
    const next = window.Curriculum.getNextLesson(lesson.id);
    navDiv.innerHTML = `
      ${prev ? `<button class="btn btn-ghost" onclick="App.navigateToLesson('${prev.id}')">← ${window.Terminal.escapeHtml(prev.title)}</button>` : '<span></span>'}
      <button class="btn btn-primary" id="complete-lesson-btn" onclick="App._completeLessonAndNext('${lesson.id}')">
        Complete & Continue →
      </button>
      ${next ? `<button class="btn btn-ghost" onclick="App.navigateToLesson('${next.id}')">${window.Terminal.escapeHtml(next.title)} →</button>` : '<span></span>'}`;
    body.appendChild(navDiv);
  }

  function showLessonComplete(lesson) {
    const banner = document.createElement('div');
    banner.className = 'completion-banner';
    banner.style.marginTop = '32px';
    banner.innerHTML = `
      <div class="cb-icon">🎉</div>
      <div class="cb-title">Lesson Complete!</div>
      <div class="cb-sub">${lesson.title} — you've got this.</div>
      <div class="cb-xp">+${lesson.xpReward} XP</div>
      <button class="btn btn-primary btn-lg" style="margin-top:24px" onclick="App._completeLessonAndNext('${lesson.id}')">
        → Continue to Next Lesson
      </button>`;
    document.getElementById('lesson-body')?.appendChild(banner);
    banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function _completeLessonAndNext(lessonId) {
    const lesson = window.Curriculum.getLesson(lessonId);
    if (!lesson) return;

    // Award XP and mark complete
    window.Gamification.markLessonComplete(lessonId, lesson.xpReward);
    window.Gamification.completeQuest('q_complete_lesson');

    // Phase-specific badge unlocks
    const phaseBadgeMap = {
      'p1-l1':  'first_compile',
      'p1-l2':  'variable_master',
      'p1-l3':  'type_safe',
      'p1-l4':  'function_caller',
      'p1-l6':  'pointer_wizard',
      'p1-l8':  'slice_surfer',
      'p1-l9':  'map_explorer',
      'p1-l10': 'struct_builder',
      'p1-l12': 'interface_duck',
      'p1-l13': 'error_handler',
      'p1-l14': 'goroutine_god',
      'p1-l15': 'channel_surfer',
      'p1-l17': 'context_aware',
    };
    if (phaseBadgeMap[lessonId]) {
      window.Gamification.unlockBadge(phaseBadgeMap[lessonId]);
    }

    // Check phase completion
    const phaseLessons = window.Curriculum.getLessonsByPhase(lesson.phase).filter(l => !l.bossLesson);
    const allComplete = phaseLessons.every(l => state.progress.completedLessons.includes(l.id));
    if (allComplete) {
      const phaseBadges = { 1: 'phase1_complete', 2: 'phase2_complete', 3: 'phase3_complete',
                            4: 'phase4_complete', 5: 'phase5_complete', 6: 'phase6_complete' };
      if (phaseBadges[lesson.phase]) window.Gamification.unlockBadge(phaseBadges[lesson.phase]);
    }

    updateHUD();
    updateSidebar(lessonId);

    // Navigate to next lesson
    const next = window.Curriculum.getNextLesson(lessonId);
    if (next) {
      setTimeout(() => navigateToLesson(next.id), 500);
    } else {
      window.Gamification.showToast({ icon: '🏆', title: 'Course Complete!', message: 'You\'ve finished the curriculum!' });
    }
  };

  /* ── HUD ────────────────────────────────────────────────────── */
  function updateHUD() {
    if (!state) return;

    const level = window.Gamification.getLevelFromXP(state.player.xp);
    const prog  = window.Gamification.getXpProgress(state.player.xp);
    const title = window.Gamification.LEVEL_TITLES[level] || 'Gopher';

    const lvNum   = document.getElementById('hud-level-num');
    const lvTitle = document.getElementById('hud-level-title');
    const xpFill  = document.getElementById('hud-xp-fill');
    const xpCur   = document.getElementById('hud-xp-current');
    const xpNeed  = document.getElementById('hud-xp-needed');
    const streak  = document.getElementById('hud-streak-num');

    if (lvNum)   lvNum.textContent   = level;
    if (lvTitle) lvTitle.textContent = title;
    if (xpFill)  xpFill.style.width  = `${prog.percent}%`;
    if (xpCur)   xpCur.textContent   = prog.current;
    if (xpNeed)  xpNeed.textContent  = prog.needed;
    if (streak)  streak.textContent  = state.player.streak || 0;

    state.player.level = level;
    saveState();
  }

  /* ── Sidebar ────────────────────────────────────────────────── */
  function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;
    nav.innerHTML = '';

    for (const phase of window.Curriculum.PHASES) {
      const isUnlocked = window.Curriculum.isPhaseUnlocked(phase.id, state.player.level);
      const lessons = window.Curriculum.getLessonsByPhase(phase.id);
      const completedCount = lessons.filter(l => state.progress.completedLessons.includes(l.id)).length;
      const isExpanded = state.ui.expandedPhases.includes(phase.id);

      const group = document.createElement('div');
      group.className = 'phase-group';

      const header = document.createElement('div');
      header.className = `phase-header${isUnlocked ? '' : ' locked'}${isExpanded ? ' expanded' : ''}`;
      header.innerHTML = `
        <span class="phase-icon">${phase.icon}</span>
        <span>Phase ${phase.id}: ${phase.title}</span>
        ${isUnlocked ? `<span class="text-dim text-xs" style="margin-left:4px">${completedCount}/${lessons.length}</span>` : `<span class="badge badge-red text-xs">Lv.${phase.unlockLevel}</span>`}
        ${isUnlocked ? `<span class="phase-chevron">▶</span>` : `<span>🔒</span>`}`;

      if (isUnlocked) {
        header.addEventListener('click', () => togglePhase(phase.id, header, listEl));
      }

      const listEl = document.createElement('div');
      listEl.className = `lesson-list${isExpanded ? ' expanded' : ''}`;

      if (isUnlocked) {
        for (const lesson of lessons) {
          const isComplete = state.progress.completedLessons.includes(lesson.id);
          const isLocked   = !window.Curriculum.isLessonUnlocked(lesson.id, state.progress.completedLessons, state.player.level);
          const isCurrent  = lesson.id === state.progress.currentLessonId;

          const item = document.createElement('div');
          item.className = `lesson-item${isCurrent ? ' active' : ''}${isComplete ? ' completed' : ''}${isLocked ? ' locked' : ''}`;
          item.dataset.lessonId = lesson.id;
          item.innerHTML = `
            <span class="lesson-check">${isComplete ? '✓' : (lesson.bossLesson ? '⚔️' : '○')}</span>
            <span class="lesson-name">${lesson.lesson}. ${window.Terminal.escapeHtml(lesson.title)}</span>
            <span class="lesson-xp">+${lesson.xpReward}</span>
            ${isLocked ? '<span class="lesson-lock">🔒</span>' : ''}`;

          if (!isLocked) {
            item.addEventListener('click', () => navigateToLesson(lesson.id));
          }
          listEl.appendChild(item);
        }
      }

      group.appendChild(header);
      group.appendChild(listEl);
      nav.appendChild(group);
    }
  }

  function togglePhase(phaseId, headerEl, listEl) {
    const isExpanded = state.ui.expandedPhases.includes(phaseId);
    if (isExpanded) {
      state.ui.expandedPhases = state.ui.expandedPhases.filter(p => p !== phaseId);
      headerEl.classList.remove('expanded');
      listEl.classList.remove('expanded');
    } else {
      state.ui.expandedPhases.push(phaseId);
      headerEl.classList.add('expanded');
      listEl.classList.add('expanded');
    }
    saveState();
  }

  function updateSidebar(activeLessonId) {
    state.progress.currentLessonId = activeLessonId;
    renderSidebar();
  }

  /* ── Dashboard ──────────────────────────────────────────────── */
  function renderDashboard() {
    const view = document.getElementById('dashboard-view');
    if (!view) return;

    const level = window.Gamification.getLevelFromXP(state.player.xp);
    const completedTotal = state.progress.completedLessons.length;
    const badgeCount = state.player.badges.length;
    const quests = window.Gamification.getDailyQuests();

    view.innerHTML = `
      <div style="max-width:900px;margin:0 auto;width:100%;padding:32px">
        <!-- Welcome -->
        <div style="margin-bottom:32px">
          <div class="text-dim text-xs text-mono text-upper" style="margin-bottom:8px">WELCOME BACK</div>
          <h1 class="text-2xl" style="font-family:var(--font-mono);font-weight:700">
            ${window.Terminal.escapeHtml(state.player.name || 'Gopher')}
            <span class="text-green" style="font-size:1rem;margin-left:12px">Level ${level}</span>
          </h1>
          <div class="text-dim text-sm" style="margin-top:4px">
            ${window.Gamification.LEVEL_TITLES[level] || 'Go Developer'}
          </div>
        </div>

        <!-- Stats Row -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:32px" class="stagger-in">
          ${[
            { icon: '⭐', val: state.player.xp.toLocaleString(), label: 'Total XP' },
            { icon: '📚', val: completedTotal, label: 'Lessons Done' },
            { icon: '🏅', val: badgeCount, label: 'Badges Earned' },
            { icon: '🔥', val: state.player.streak || 0, label: 'Day Streak' },
          ].map(s => `
            <div class="widget" style="text-align:center">
              <div style="font-size:1.5rem;margin-bottom:8px">${s.icon}</div>
              <div class="text-2xl text-mono text-bold text-green">${s.val}</div>
              <div class="text-xs text-dim text-upper" style="margin-top:4px">${s.label}</div>
            </div>`).join('')}
        </div>

        <!-- Main Grid -->
        <div class="dashboard-grid">
          <!-- Phase Progress -->
          <div class="widget" style="grid-column:1/3">
            <div class="widget-title">🗺️ Learning Roadmap</div>
            <div class="phase-map">
              ${window.Curriculum.PHASES.map(phase => {
                const lessons = window.Curriculum.getLessonsByPhase(phase.id);
                const done = lessons.filter(l => state.progress.completedLessons.includes(l.id)).length;
                const pct  = Math.round((done / lessons.length) * 100);
                const locked = !window.Curriculum.isPhaseUnlocked(phase.id, level);
                return `<div class="phase-card${locked ? ' phase-card-locked' : ''}" onclick="${locked ? '' : `App.navigateToLesson('p${phase.id}-l1')`}">
                  <span class="phase-card-icon">${phase.icon}</span>
                  <div class="phase-card-info">
                    <div class="phase-card-title">Phase ${phase.id}: ${window.Terminal.escapeHtml(phase.title)}</div>
                    <div class="phase-card-progress">${locked ? `🔒 Requires Level ${phase.unlockLevel}` : `${done}/${lessons.length} lessons · ${pct}%`}</div>
                  </div>
                  <div class="phase-card-bar">
                    <div class="phase-card-fill" style="width:${locked ? 0 : pct}%"></div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <!-- Daily Quests -->
          <div class="widget">
            <div class="widget-title">⚔️ Daily Quests</div>
            ${quests.map(q => `
              <div class="quest-card${q.completed ? ' completed' : ''}" onclick="App._completeQuestUI('${q.id}', this)">
                <span class="quest-icon">${q.icon}</span>
                <div class="quest-info">
                  <div class="quest-name${q.completed ? ' completed' : ''}">${q.name}</div>
                  <div class="quest-desc">${q.desc}</div>
                </div>
                <span class="quest-reward">+${q.xp}</span>
                <span class="quest-check">✓</span>
              </div>`).join('')}
          </div>

          <!-- Badges -->
          <div class="widget">
            <div class="widget-title">🏅 Achievements (${badgeCount}/${window.Gamification.BADGES.length})</div>
            <div class="badge-grid">
              ${window.Gamification.BADGES.slice(0, 20).map(b => {
                const earned = state.player.badges.includes(b.id);
                return `<div class="badge-item${earned ? ' earned' : ' locked'}" data-badge="${b.id}" data-tooltip="${b.name}: ${b.desc}">
                  <span class="badge-emoji">${b.emoji}</span>
                  <span class="badge-name">${b.name}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Continue Button -->
        <div style="text-align:center;margin-top:32px">
          <button class="btn btn-primary btn-lg" onclick="App.navigateToLesson('${state.progress.currentLessonId}')">
            → Continue: ${window.Terminal.escapeHtml(window.Curriculum.getLesson(state.progress.currentLessonId)?.title || 'Learning')}
          </button>
        </div>
      </div>`;
  }

  /* ── Home Screen ────────────────────────────────────────────── */
  function renderHome() {
    updateHomeStats();
  }

  function updateHomeStats() {
    const level = window.Gamification.getLevelFromXP(state.player.xp);
    const elems = {
      'stat-level': level,
      'stat-lessons': state.progress.completedLessons.length,
      'stat-badges': state.player.badges.length,
      'stat-streak': state.player.streak || 0,
    };
    for (const [id, val] of Object.entries(elems)) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    const nameEl = document.getElementById('player-name-display');
    if (nameEl) nameEl.textContent = state.player.name || 'Gopher';
  }

  /* ── Name Prompt ────────────────────────────────────────────── */
  function showNamePrompt() {
    const overlay = document.getElementById('name-prompt-overlay');
    if (overlay) overlay.style.display = 'flex';
  }

  function hideNamePrompt() {
    const overlay = document.getElementById('name-prompt-overlay');
    if (overlay) overlay.style.display = 'none';
  }

  function submitName() {
    const input = document.getElementById('name-input');
    const name = (input ? input.value.trim() : '') || 'Gopher';
    state.player.name = name.slice(0, 30);
    state.player.lastActive = new Date().toDateString();
    saveState();
    hideNamePrompt();
    window.Gamification.showToast({ icon: '🦫', title: `Welcome, ${window.Terminal.escapeHtml(state.player.name)}!`, message: 'Your journey to Go mastery begins now.' });
    window.Terminal.animateHomeTerminal('home-terminal', state.player.name);
    updateHomeStats();
  }

  /* ── Playground Toggle ──────────────────────────────────────── */
  function togglePlayground() {
    const app = document.getElementById('app');
    const btn = document.getElementById('toggle-playground-btn');
    if (!app) return;
    state.settings.playgroundOpen = !state.settings.playgroundOpen;
    if (state.settings.playgroundOpen) {
      app.classList.add('playground-open');
      if (btn) btn.textContent = '◧ Hide Playground';
    } else {
      app.classList.remove('playground-open');
      if (btn) btn.textContent = '◨ Show Playground';
    }
    saveState();
    if (window.Playground) {
      // Trigger Monaco relayout
      setTimeout(() => {
        if (window.monaco && window.monaco.editor) {
          window.monaco.editor.getEditors().forEach(e => e.layout());
        }
      }, 350);
    }
  }

  /* ── Sidebar Toggle ─────────────────────────────────────────── */
  function toggleSidebar() {
    const app = document.getElementById('app');
    if (!app) return;
    if (window.innerWidth <= 900) {
      app.classList.toggle('sidebar-open');
    } else {
      app.classList.toggle('sidebar-collapsed');
      // Trigger Monaco relayout
      setTimeout(() => {
        if (window.monaco && window.monaco.editor) {
          window.monaco.editor.getEditors().forEach(e => e.layout());
        }
      }, 450); // wait for CSS transition
    }
  }

  /* ── Easter Egg: Konami Code ────────────────────────────────── */
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiProgress = 0;

  function setupKonami() {
    document.addEventListener('keydown', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[konamiProgress]) {
        konamiProgress++;
        if (konamiProgress === KONAMI.length) {
          konamiProgress = 0;
          window.Gamification.checkEasterEgg('konami');
        }
      } else {
        konamiProgress = key === KONAMI[0] ? 1 : 0;
      }
    });
  }

  /* ── Level Up Animation ─────────────────────────────────────── */
  function handleLevelUp(newLevel, title) {
    const flash = document.getElementById('screen-flash');
    if (flash) flash.classList.add('flashing');
    setTimeout(() => flash && flash.classList.remove('flashing'), 700);

    const overlay = document.getElementById('levelup-overlay');
    const numEl   = document.getElementById('levelup-num');
    const titleEl = document.getElementById('levelup-title-text');
    if (overlay && numEl) {
      overlay.classList.add('visible');
      numEl.textContent   = newLevel;
      if (titleEl) titleEl.textContent = title;
      setTimeout(() => { overlay.classList.remove('visible'); }, 2500);
    }

    window.Gamification.showToast({
      icon: '🎊',
      title: `LEVEL ${newLevel}!`,
      message: `You are now: ${title}`,
    });

    updateHUD();
  }

  /* ── Layout Resizers ────────────────────────────────────────── */
  function initResizers() {
    const sidebarResizer = document.getElementById('sidebar-resizer');
    const playgroundResizer = document.getElementById('playground-resizer');
    
    let isResizingSidebar = false;
    let isResizingPlayground = false;

    if (sidebarResizer) {
      sidebarResizer.addEventListener('mousedown', (e) => {
        isResizingSidebar = true;
        sidebarResizer.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
      });
    }

    if (playgroundResizer) {
      playgroundResizer.addEventListener('mousedown', (e) => {
        isResizingPlayground = true;
        playgroundResizer.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
      });
    }

    window.addEventListener('mousemove', (e) => {
      if (isResizingSidebar) {
        // Limit sidebar width between 150px and 500px
        const newWidth = Math.min(Math.max(150, e.clientX), 500);
        document.documentElement.style.setProperty('--sidebar-w', `${newWidth}px`);
      }
      
      if (isResizingPlayground) {
        // Playground width is total width minus mouse X
        const newWidth = window.innerWidth - e.clientX;
        // Limit between 200px and 80% of screen
        const maxW = window.innerWidth * 0.8;
        const bounded = Math.min(Math.max(200, newWidth), maxW);
        document.documentElement.style.setProperty('--playground-w', `${bounded}px`);
        
        // Relayout Monaco while dragging
        if (window.monaco && window.monaco.editor) {
          window.monaco.editor.getEditors().forEach(editor => editor.layout());
        }
        if (window.Playground) window.Playground.layout();
      }
    });

    window.addEventListener('mouseup', () => {
      if (isResizingSidebar) {
        isResizingSidebar = false;
        if (sidebarResizer) sidebarResizer.classList.remove('dragging');
      }
      if (isResizingPlayground) {
        isResizingPlayground = false;
        if (playgroundResizer) playgroundResizer.classList.remove('dragging');
      }
      document.body.style.cursor = '';
    });
  }

  /* ── Bootstrap ──────────────────────────────────────────────── */
  function init() {
    loadState();
    
    initResizers();

    // Initialize gamification engine
    window.Gamification.init(state, {
      onSave: saveState,
      onToast: (toast) => window.Gamification.showToast(toast),
      onLevelUp: handleLevelUp,
    });

    // Update streak
    window.Gamification.updateStreak();

    // Init playground
    window.Playground.init('monaco-editor', window.Curriculum.getLesson(state.progress.currentLessonId)?.codeExample || window.Playground.defaultCode());

    // Setup Konami code
    setupKonami();

    // Render HUD
    updateHUD();

    // Render sidebar
    renderSidebar();

    // Boot sequence
    if (!state.player.name) {
      // First time user — show home with name prompt
      navigateToHome();
      setTimeout(showNamePrompt, 1200);
    } else {
      navigateToHome();
    }
  }

  /* ── Public API ─────────────────────────────────────────────── */
  return {
    init,
    navigateToHome,
    navigateToDashboard,
    navigateToLesson,
    togglePlayground,
    toggleSidebar,
    updateHUD,
    renderSidebar,
    resetState,
    submitName,
    // Called from inline onclick handlers in dynamically-rendered HTML
    _completeLessonAndNext,
    _completeQuestUI: function(questId, el) {
      window.Gamification.completeQuest(questId);
      if (el) {
        el.classList.add('completed');
        const check = el.querySelector('.quest-check');
        if (check) check.style.display = 'block';
      }
    },
    _currentBossPhase: null,
    get state() { return state; },
  };

})();
