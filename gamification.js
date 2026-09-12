/* ================================================================
   GoTerminal — Gamification Engine (gamification.js)
   XP, Levels, Badges, Streaks, Boss Battles, Achievements
   ================================================================ */

window.Gamification = (function() {

  /* ── Level Definitions ──────────────────────────────────────── */
  const LEVEL_TITLES = [
    '',                    // 0 (unused)
    'Absolute Beginner',   // 1
    'Syntax Learner',      // 2
    'Type Explorer',       // 3
    'Function Writer',     // 4
    'Package Builder',     // 5
    'Pointer Tamer',       // 6
    'Slice Surfer',        // 7
    'Map Mapper',          // 8
    'Struct Sculptor',     // 9
    'Interface Grazer',    // 10
    'Error Handler',       // 11
    'Goroutine Spawner',   // 12
    'Channel Operator',    // 13
    'Context Master',      // 14
    'Module Builder',      // 15
    'Go Developer',        // 16
    'Idiomatic Gopher',    // 17
    'Clean Coder',         // 18
    'API Architect',       // 19
    'Backend Engineer',    // 20
    'SQL Veteran',         // 21
    'Database Designer',   // 22
    'Redis Rider',         // 23
    'Docker Captain',      // 24
    'Production Engineer', // 25
    'System Designer',     // 26
    'Code Navigator',      // 27
    'Codebase Reader',     // 28
    'Senior Engineer',     // 29
    'Go Master',           // 30
    'Goroutine God',       // 31
    'Backend Legend',      // 32
    'Cloud Native Dev',    // 33
    'Platform Engineer',   // 34
    'Tech Lead',           // 35
    'Staff Engineer',      // 36
    'Principal Engineer',  // 37
    'Distinguished Dev',   // 38
    'VP of Engineering',   // 39
    'Gopher God',          // 40
    'FAANG Engineer',      // 41
    'Google SWE III',      // 42
    'Senior SWE',          // 43
    'Staff SWE',           // 44
    'Principal SWE',       // 45
    'Distributed Systems', // 46
    'Platform Architect',  // 47
    'CTO Material',        // 48
    'Software Sage',       // 49
    'GoTerminal Legend',   // 50
  ];

  /* XP required to reach each level (index = level) */
  function xpForLevel(level) {
    if (level <= 1) return 0;
    return Math.floor(100 * Math.pow(1.45, level - 1));
  }

  function totalXpForLevel(level) {
    let total = 0;
    for (let l = 2; l <= level; l++) total += xpForLevel(l);
    return total;
  }

  function getLevelFromXP(xp) {
    let level = 1;
    let accumulated = 0;
    for (let l = 2; l <= 50; l++) {
      const needed = xpForLevel(l);
      if (accumulated + needed > xp) break;
      accumulated += needed;
      level = l;
    }
    return Math.min(level, 50);
  }

  function getXpProgress(xp) {
    const level = getLevelFromXP(xp);
    if (level >= 50) return { current: xp, needed: 0, percent: 100 };
    let accumulated = 0;
    for (let l = 2; l <= level; l++) accumulated += xpForLevel(l);
    const current = xp - accumulated;
    const needed = xpForLevel(level + 1);
    return { current, needed, percent: Math.min(Math.round((current / needed) * 100), 100) };
  }

  /* ── Badge Definitions ──────────────────────────────────────── */
  const BADGES = [
    // Phase 1 — Fundamentals
    { id: 'first_compile',    emoji: '🚀', name: 'Hello, Gopher!',    desc: 'Run your first Go program',               xp: 50  },
    { id: 'variable_master',  emoji: '📦', name: 'Box Stacker',       desc: 'Complete the Variables lesson',           xp: 30  },
    { id: 'type_safe',        emoji: '🔒', name: 'Type Safe',         desc: 'Complete the Types lesson',               xp: 30  },
    { id: 'function_caller',  emoji: '📞', name: 'Caller ID',         desc: 'Complete the Functions lesson',           xp: 30  },
    { id: 'pointer_wizard',   emoji: '🧙', name: 'Pointer Wizard',    desc: 'Master pointers and references',          xp: 75  },
    { id: 'slice_surfer',     emoji: '🏄', name: 'Slice Surfer',      desc: 'Complete the Slices lesson',              xp: 50  },
    { id: 'map_explorer',     emoji: '🗺️', name: 'Map Explorer',      desc: 'Complete the Maps lesson',               xp: 50  },
    { id: 'struct_builder',   emoji: '🏗️', name: 'Struct Builder',    desc: 'Complete the Structs lesson',            xp: 50  },
    { id: 'interface_duck',   emoji: '🦆', name: 'Duck Typer',        desc: 'Understand Go interfaces',                xp: 75  },
    { id: 'error_handler',    emoji: '🛡️', name: 'Error Handler',     desc: 'Master Go error handling',               xp: 75  },
    { id: 'goroutine_god',    emoji: '⚡', name: 'Goroutine Spawner', desc: 'Launch your first goroutine',             xp: 100 },
    { id: 'channel_surfer',   emoji: '📡', name: 'Channel Surfer',    desc: 'Send data through channels',              xp: 100 },
    { id: 'context_aware',    emoji: '🎯', name: 'Context Aware',     desc: 'Master context cancellation',             xp: 75  },
    { id: 'phase1_complete',  emoji: '🏆', name: 'Phase I Clear',     desc: 'Complete all Phase 1 lessons',           xp: 500 },

    // Phase 2 — Idiomatic Go
    { id: 'idiomatic_go',     emoji: '🦫', name: 'True Gopher',       desc: 'Write idiomatic Go code',                 xp: 100 },
    { id: 'clean_coder',      emoji: '✨', name: 'Clean Coder',       desc: 'Complete Clean Code lesson',              xp: 75  },
    { id: 'test_writer',      emoji: '🧪', name: 'Test Alchemist',    desc: 'Write your first Go test',                xp: 100 },
    { id: 'benchmarker',      emoji: '⏱️', name: 'Benchmarker',       desc: 'Run your first benchmark',               xp: 75  },
    { id: 'phase2_complete',  emoji: '💎', name: 'Phase II Clear',    desc: 'Complete all Phase 2 lessons',           xp: 750 },

    // Phase 3 — APIs
    { id: 'http_hero',        emoji: '🌐', name: 'HTTP Hero',         desc: 'Build your first API endpoint',           xp: 100 },
    { id: 'rest_master',      emoji: '🔌', name: 'REST Master',       desc: 'Complete the REST fundamentals',          xp: 100 },
    { id: 'jwt_wizard',       emoji: '🔑', name: 'JWT Wizard',        desc: 'Implement JWT authentication',            xp: 150 },
    { id: 'api_builder',      emoji: '🏭', name: 'API Factory',       desc: 'Build 5 API projects',                   xp: 300 },
    { id: 'phase3_complete',  emoji: '🚢', name: 'Phase III Clear',   desc: 'Complete all Phase 3 lessons',           xp: 1000 },

    // Phase 4 — Databases
    { id: 'sql_beginner',     emoji: '🗄️', name: 'SQL Sorcerer',     desc: 'Complete your first SQL query',           xp: 100 },
    { id: 'postgres_pro',     emoji: '🐘', name: 'Postgres Pro',      desc: 'Connect to PostgreSQL',                   xp: 150 },
    { id: 'transaction_master',emoji:'💳', name: 'Transaction Boss',  desc: 'Use database transactions',               xp: 150 },
    { id: 'phase4_complete',  emoji: '🗃️', name: 'Phase IV Clear',   desc: 'Complete all Phase 4 lessons',           xp: 1000 },

    // Phase 5 — Production
    { id: 'architect',        emoji: '🏛️', name: 'Architect',         desc: 'Understand Clean Architecture',          xp: 200 },
    { id: 'docker_captain',   emoji: '🐳', name: 'Docker Captain',    desc: 'Containerize a Go app',                  xp: 200 },
    { id: 'redis_rider',      emoji: '⚡', name: 'Redis Rider',       desc: 'Implement caching with Redis',           xp: 150 },
    { id: 'phase5_complete',  emoji: '🎖️', name: 'Phase V Clear',    desc: 'Complete all Phase 5 lessons',           xp: 1500 },

    // Phase 6 — Enterprise
    { id: 'code_navigator',   emoji: '🧭', name: 'Code Navigator',   desc: 'Navigate a 100-file codebase',            xp: 300 },
    { id: 'phase6_complete',  emoji: '👑', name: 'Phase VI Clear',   desc: 'Complete all Phase 6 lessons',            xp: 2000 },

    // Special
    { id: 'boss_slayer_1',    emoji: '⚔️', name: 'Phase 1 Boss',      desc: 'Defeat the Phase 1 Boss Battle',         xp: 200 },
    { id: 'boss_slayer_2',    emoji: '🗡️', name: 'Phase 2 Boss',      desc: 'Defeat the Phase 2 Boss Battle',         xp: 300 },
    { id: 'boss_slayer_3',    emoji: '🏹', name: 'Phase 3 Boss',      desc: 'Defeat the Phase 3 Boss Battle',         xp: 400 },
    { id: 'boss_slayer_4',    emoji: '🗄️', name: 'Query Slayer',      desc: 'Defeat the Phase 4 Boss Battle',         xp: 500 },
    { id: 'boss_slayer_5',    emoji: '🚀', name: 'Production Slayer', desc: 'Defeat the Phase 5 Boss Battle',         xp: 750 },
    { id: 'boss_slayer_6',    emoji: '🧭', name: 'Legacy Decoder',    desc: 'Defeat the Phase 6 Boss Battle',         xp: 1000 },
    { id: 'streak_7',         emoji: '🔥', name: '7-Day Streak',      desc: 'Learn for 7 days in a row',              xp: 150 },
    { id: 'streak_30',        emoji: '💫', name: '30-Day Streak',     desc: 'Learn for 30 days in a row',             xp: 500 },
    { id: 'speed_learner',    emoji: '⚡', name: 'Speed Learner',     desc: 'Complete 3 lessons in one day',          xp: 100 },
    { id: 'night_owl',        emoji: '🦉', name: 'Night Owl',         desc: 'Code after midnight',                    xp: 50  },
    { id: 'perfectionist',    emoji: '💯', name: 'Perfectionist',     desc: 'Score 100% on 5 quizzes in a row',       xp: 200 },
    { id: 'easter_hunter',    emoji: '🐣', name: 'Easter Hunter',     desc: 'Find a hidden easter egg',               xp: 100 },
    { id: 'konami_master',    emoji: '🕹️', name: 'Konami Master',    desc: 'Enter the Konami code',                  xp: 25  },
    { id: 'capstone_hero',    emoji: '🌟', name: 'Capstone Hero',     desc: 'Complete the final capstone project',    xp: 2000 },
  ];

  /* ── Boss Battle Definitions ────────────────────────────────── */
  const BOSS_BATTLES = {
    phase1: {
      id: 'boss1',
      title: '⚔️  BOSS BATTLE: THE CONCURRENCY GAUNTLET',
      subtitle: 'Phase 1 — Go Fundamentals',
      description: 'You have 10 minutes. Build a concurrent word frequency counter.',
      timeLimit: 600, // seconds
      prompt: `Build a Go program that:
1. Takes a string of text (hardcoded is fine)
2. Uses goroutines to count word frequencies concurrently
3. Uses a channel to collect results
4. Prints the top 5 most frequent words

Example text: "the quick brown fox jumps over the lazy dog the fox"
Expected: the(3) fox(2) ...`,
      startCode: `package main

import (
\t"fmt"
\t"strings"
)

func main() {
\ttext := "the quick brown fox jumps over the lazy dog the fox"
\twords := strings.Fields(text)
\t_ = words
\t// TODO: Count word frequencies using goroutines
\t// TODO: Use channels to collect results
\t// TODO: Print top 5 words
\tfmt.Println("Good luck, Gopher!")
}`,
      xpReward: 500,
      badge: 'boss_slayer_1',
    },
    phase2: {
      id: 'boss2',
      title: '⚔️  BOSS BATTLE: THE INTERFACE INQUISITION',
      subtitle: 'Phase 2 — Idiomatic Go',
      timeLimit: 600,
      prompt: `Design and implement a plugin system using Go interfaces:
1. Define a Plugin interface with Execute() and Name() methods
2. Implement 3 different plugins (Logger, Validator, Transformer)
3. Write a PluginManager that runs all registered plugins
4. Write tests for your implementation`,
      startCode: `package main

import "fmt"

// TODO: Define the Plugin interface

// TODO: Implement LoggerPlugin

// TODO: Implement ValidatorPlugin

// TODO: Implement TransformerPlugin

// TODO: Implement PluginManager

func main() {
\tfmt.Println("Design your plugin system!")
}`,
      xpReward: 750,
      badge: 'boss_slayer_2',
    },
    phase3: {
      id: 'boss3',
      title: '⚔️  BOSS BATTLE: THE API AVALANCHE',
      subtitle: 'Phase 3 — APIs',
      timeLimit: 900,
      prompt: `Build a REST API for a Todo application:
1. GET    /todos        — list all todos
2. POST   /todos        — create a new todo
3. GET    /todos/:id    — get a specific todo
4. PUT    /todos/:id    — update a todo
5. DELETE /todos/:id    — delete a todo

Use Go's net/http package. Store todos in memory.
Add proper status codes and JSON responses.`,
      startCode: `package main

import (
\t"encoding/json"
\t"net/http"
\t"fmt"
)

type Todo struct {
\tID    int    \`json:"id"\`
\tTitle string \`json:"title"\`
\tDone  bool   \`json:"done"\`
}

// TODO: In-memory store

// TODO: Handler functions

func main() {
\tfmt.Println("Building the Todo API...")
\t// TODO: Register routes and start server
}`,
      xpReward: 1000,
      badge: 'boss_slayer_3',
    },
    phase4: {
      id: 'boss4',
      title: '⚔️  BOSS BATTLE: THE QUERY LEVIATHAN',
      subtitle: 'Phase 4 — Databases',
      timeLimit: 900,
      prompt: `Build an in-memory key-value database — no external DB, just Go:
1. Implement a Store backed by map[string]string with Set, Get, Delete and Len
2. Add transactions: Begin() returns a *Tx that stages writes privately
3. Tx.Commit() applies all staged writes atomically; Tx.Rollback() discards them
4. Prove it works: stage writes in a Tx and Rollback (store unchanged),
   then Begin again, stage, and Commit (store updated)
5. Print the store state after each step`,
      startCode: `package main

import "fmt"

// TODO: type Store — internal map[string]string + a mutex if you feel fancy

// TODO: NewStore() *Store

// TODO: (s *Store) Set(key, value string)
// TODO: (s *Store) Get(key string) (string, bool)
// TODO: (s *Store) Delete(key string)
// TODO: (s *Store) Len() int

// TODO: type Tx — stages writes, applied on Commit

func main() {
\tstore := NewStore()

\ttx := store.Begin()
\t// TODO: stage some writes on tx, then tx.Rollback()
\tfmt.Println("After rollback:", store.Snapshot())

\ttx2 := store.Begin()
\t// TODO: stage writes on tx2, then tx2.Commit()
\tfmt.Println("After commit:", store.Snapshot())
}`,
      xpReward: 1250,
      badge: 'boss_slayer_4',
    },
    phase5: {
      id: 'boss5',
      title: '⚔️  BOSS BATTLE: THE PRODUCTION OVERLORD',
      subtitle: 'Phase 5 — Production Backend',
      timeLimit: 900,
      prompt: `Build a composable HTTP middleware chain — the backbone of every production Go API:
1. Define  type Middleware func(http.Handler) http.Handler
2. Implement Chain(mws ...Middleware) Middleware that wraps them in order
3. Write a Logger middleware: prints "method path" before calling next
4. Write a Recoverer middleware: recovers from panics and responds 500 instead of crashing
5. Demonstrate with httptest: one handler that panics (Recoverer saves it)
   and one that succeeds — print each response code

Your program must compile AND terminate in the playground.
Do NOT call http.ListenAndServe — use httptest.NewRequest + httptest.NewRecorder.`,
      startCode: `package main

import (
\t"fmt"
\t"net/http"
)

// TODO: type Middleware func(http.Handler) http.Handler

// TODO: Chain(mws ...Middleware) Middleware

// TODO: Logger — log method+path, then call next

// TODO: Recoverer — recover() panics, respond http.StatusInternalServerError

func main() {
\t// TODO: build a chain of Recoverer(Logger(...))
\t// TODO: wrap a panicking handler and a healthy handler
\t// TODO: fire httptest requests at them, print status codes
\tfmt.Println("Chain your middlewares!")
}`,
      xpReward: 1500,
      badge: 'boss_slayer_5',
    },
    phase6: {
      id: 'boss6',
      title: '⚔️  BOSS BATTLE: THE LEGACY LABYRINTH',
      subtitle: 'Phase 6 — Reading Enterprise Code',
      timeLimit: 1200,
      prompt: `A departed engineer left this behind. It compiles. Nobody knows why.

func pipeline(steps []string, done chan bool) {
\ti := 0
L:
\tif i < len(steps) {
\t\tif steps[i] == "test" { fmt.Print("[PASS] ") } else { fmt.Print("<" + steps[i] + "> ") }
\t\ti++
\t\tgoto L
\t}
\tdone <- true
}

Refactor it WITHOUT changing its output. Requirements:
1. Kill the goto — use range over the slice
2. Extract the step-formatting into a named function
3. Introduce clear types/names where they aid reading
4. The program must print EXACTLY:
   <build> [PASS] <deploy> done
5. Keep it runnable in the playground (no packages, just main)`,
      startCode: `package main

import (
\t"fmt"
)

// Legacy behavior to preserve — output must stay byte-for-byte identical:
//
//\tfunc pipeline(steps []string, done chan bool) {
//\t\ti := 0
//\tL:
//\t\tif i < len(steps) {
//\t\t\tif steps[i] == "test" { fmt.Print("[PASS] ") } else { fmt.Print("<" + steps[i] + "> ") }
//\t\t\ti++
//\t\t\tgoto L
//\t\t}
//\t\tdone <- true
//\t}

func main() {
\tsteps := []string{"build", "test", "deploy"}
\tdone := make(chan bool)
\tgo pipeline(steps, done)
\t<-done
\tfmt.Println("done")
}`,
      xpReward: 2000,
      badge: 'boss_slayer_6',
    },
  };

  /* ── Achievement Milestones ─────────────────────────────────── */
  const ACHIEVEMENTS = [
    {
      id: 'first_lesson',
      check: (state) => state.progress.completedLessons.length >= 1,
      badge: null,
      xp: 25,
      toast: { icon: '🎯', title: 'First Step!', message: 'Completed your first lesson' },
    },
    {
      id: 'five_lessons',
      check: (state) => state.progress.completedLessons.length >= 5,
      badge: null,
      xp: 50,
      toast: { icon: '📚', title: 'Getting Into It', message: 'Completed 5 lessons!' },
    },
    {
      id: 'ten_lessons',
      check: (state) => state.progress.completedLessons.length >= 10,
      badge: null,
      xp: 100,
      toast: { icon: '🔥', title: 'On Fire!', message: '10 lessons down — keep it up!' },
    },
    {
      id: 'night_owl',
      check: () => { const h = new Date().getHours(); return h >= 0 && h < 5; },
      badge: 'night_owl',
      xp: 50,
      toast: { icon: '🦉', title: 'Night Owl!', message: 'Coding past midnight... respect.' },
    },
    {
      id: 'speed_learner',
      check: (state) => {
        const today = new Date().toDateString();
        const todayLessons = (state.progress.dailyActivity[today] || 0);
        return todayLessons >= 3;
      },
      badge: 'speed_learner',
      xp: 100,
      toast: { icon: '⚡', title: 'Speed Learner!', message: '3 lessons in one day!' },
    },
    {
      id: 'easter_hunter',
      check: (state) => state.progress.foundEasterEggs && state.progress.foundEasterEggs.length >= 1,
      badge: 'easter_hunter',
      xp: 100,
      toast: { icon: '🐣', title: 'Easter Hunter!', message: 'You found a hidden secret!' },
    },
  ];

  /* ── State Reference ────────────────────────────────────────── */
  let _state = null;
  let _saveCallback = null;
  let _toastCallback = null;
  let _levelUpCallback = null;

  /* ── Public API ─────────────────────────────────────────────── */
  function init(state, { onSave, onToast, onLevelUp }) {
    _state = state;
    _saveCallback = onSave;
    _toastCallback = onToast;
    _levelUpCallback = onLevelUp;
  }

  function awardXP(amount, reason) {
    if (!_state) return;
    const oldLevel = getLevelFromXP(_state.player.xp);
    _state.player.xp += amount;
    const newLevel = getLevelFromXP(_state.player.xp);

    // Show XP popup
    showXpPopup(amount);

    // Level up?
    if (newLevel > oldLevel) {
      _state.player.level = newLevel;
      if (_levelUpCallback) _levelUpCallback(newLevel, LEVEL_TITLES[newLevel] || 'Master');
    }

    if (_saveCallback) _saveCallback();
    checkAchievements();
    return newLevel;
  }

  function unlockBadge(badgeId) {
    if (!_state) return;
    if (_state.player.badges.includes(badgeId)) return; // already earned

    _state.player.badges.push(badgeId);
    const badge = BADGES.find(b => b.id === badgeId);
    if (!badge) return;

    // Award badge XP
    awardXP(badge.xp, `Badge: ${badge.name}`);

    // Show toast
    showToast({
      icon: badge.emoji,
      title: '🏅 Achievement Unlocked!',
      message: badge.name,
      sub: badge.desc,
      type: 'badge',
    });

    // Animate badge in badge grid
    const el = document.querySelector(`[data-badge="${badgeId}"]`);
    if (el) {
      el.classList.remove('locked');
      el.classList.add('earned', 'badge-unlocking');
    }

    if (_saveCallback) _saveCallback();
  }

  function checkAchievements() {
    if (!_state) return;
    for (const ach of ACHIEVEMENTS) {
      if (_state.progress.earnedAchievements && _state.progress.earnedAchievements.includes(ach.id)) continue;
      if (ach.check(_state)) {
        if (!_state.progress.earnedAchievements) _state.progress.earnedAchievements = [];
        _state.progress.earnedAchievements.push(ach.id);
        _state.player.xp += ach.xp;
        if (ach.badge) unlockBadge(ach.badge);
        if (ach.toast && _toastCallback) {
          showToast({ ...ach.toast, type: 'achievement' });
        }
        if (_saveCallback) _saveCallback();
      }
    }
  }

  function updateStreak() {
    if (!_state) return;
    const today = new Date().toDateString();
    const lastActive = _state.player.lastActive;
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    if (lastActive === today) return; // Already updated today

    if (lastActive === yesterday) {
      _state.player.streak = (_state.player.streak || 0) + 1;
    } else if (lastActive !== today) {
      _state.player.streak = 1; // Streak broken
    }

    _state.player.lastActive = today;

    // Streak badges
    if (_state.player.streak >= 7)  unlockBadge('streak_7');
    if (_state.player.streak >= 30) unlockBadge('streak_30');

    if (_saveCallback) _saveCallback();
    return _state.player.streak;
  }

  function markLessonComplete(lessonId, xpReward) {
    if (!_state) return;
    if (_state.progress.completedLessons.includes(lessonId)) return;

    _state.progress.completedLessons.push(lessonId);

    // Daily activity tracking
    const today = new Date().toDateString();
    if (!_state.progress.dailyActivity) _state.progress.dailyActivity = {};
    _state.progress.dailyActivity[today] = (_state.progress.dailyActivity[today] || 0) + 1;

    if (xpReward > 0) awardXP(xpReward, `Lesson: ${lessonId}`);
    checkAchievements();
    if (_saveCallback) _saveCallback();
  }

  /* Track exercise completions separately — exercises must NOT pollute
     completedLessons (they'd inflate stats and lesson-count achievements) */
  function markExerciseComplete(exerciseId, xpReward) {
    if (!_state) return;
    if (!_state.progress.completedExercises) _state.progress.completedExercises = [];
    if (_state.progress.completedExercises.includes(exerciseId)) return;

    _state.progress.completedExercises.push(exerciseId);

    if (xpReward > 0) awardXP(xpReward, `Exercise: ${exerciseId}`);
    checkAchievements();
    if (_saveCallback) _saveCallback();
  }

  /* ── Boss Battle ────────────────────────────────────────────── */
  let bossTimer = null;
  let bossTimeLeft = 0;

  function startBossBattle(phaseKey) {
    const boss = BOSS_BATTLES[phaseKey];
    if (!boss) return;

    const overlay = document.getElementById('boss-overlay');
    if (!overlay) return;

    bossTimeLeft = boss.timeLimit;

    // Populate overlay
    document.getElementById('boss-title').textContent = boss.title;
    document.getElementById('boss-subtitle').textContent = boss.subtitle;
    document.getElementById('boss-prompt').textContent = boss.prompt;

    // Set editor content
    if (window.Playground) {
      window.Playground.setCode(boss.startCode);
    }

    overlay.classList.add('active');

    // Glitch the title
    const titleEl = document.getElementById('boss-title');
    titleEl.setAttribute('data-text', boss.title);
    titleEl.classList.add('glitch');

    // Start countdown
    updateBossTimer();
    bossTimer = setInterval(() => {
      bossTimeLeft--;
      updateBossTimer();
      if (bossTimeLeft <= 0) {
        clearInterval(bossTimer);
        bossTimeout(boss);
      }
    }, 1000);
  }

  function updateBossTimer() {
    const el = document.getElementById('boss-timer');
    if (!el) return;
    const mins = Math.floor(bossTimeLeft / 60);
    const secs = bossTimeLeft % 60;
    el.textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    if (bossTimeLeft <= 60) el.style.color = 'var(--red-error)';
    if (bossTimeLeft <= 30) el.classList.add('heartbeat');
  }

  function completeBossBattle(phaseKey) {
    clearInterval(bossTimer);
    const boss = BOSS_BATTLES[phaseKey];
    if (!boss) return;

    document.getElementById('boss-overlay').classList.remove('active');

    awardXP(boss.xpReward, `Boss Battle: Phase ${phaseKey}`);
    if (boss.badge) unlockBadge(boss.badge);

    // Mark the boss lesson itself complete (0 extra XP — battle XP already awarded)
    const phaseNum = parseInt(String(phaseKey).replace('phase', ''), 10);
    if (!isNaN(phaseNum) && window.Curriculum) {
      const bossLesson = window.Curriculum.getLessonsByPhase(phaseNum).find(l => l.bossLesson);
      if (bossLesson) markLessonComplete(bossLesson.id, 0);
    }

    showToast({
      icon: '⚔️',
      title: 'BOSS DEFEATED!',
      message: `Phase boss destroyed! +${boss.xpReward} XP`,
      type: 'boss',
    });

    // Refresh sidebar checkmarks and HUD
    if (window.App && window.App.renderSidebar) window.App.renderSidebar();
    if (window.App && window.App.updateHUD) window.App.updateHUD();
  }

  function bossTimeout(boss) {
    showToast({
      icon: '💀',
      title: 'Time\'s Up!',
      message: 'The boss won this round. Try again!',
      type: 'error',
    });
    document.getElementById('boss-overlay').classList.remove('active');
  }

  function exitBossBattle() {
    clearInterval(bossTimer);
    const overlay = document.getElementById('boss-overlay');
    if (overlay) overlay.classList.remove('active');
  }

  /* ── Toast Notifications ────────────────────────────────────── */
  function showToast({ icon, title, message, sub, type = 'default' }) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    if (type === 'boss') toast.style.borderColor = 'var(--red-error)';
    if (type === 'badge') toast.style.borderColor = 'var(--gold-primary)';

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
        ${sub ? `<div class="text-dim text-xs mt-2">${sub}</div>` : ''}
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-leaving');
      setTimeout(() => toast.remove(), 350);
    }, 4000);
  }

  /* ── XP Popup ───────────────────────────────────────────────── */
  function showXpPopup(amount) {
    const el = document.createElement('div');
    el.className = 'xp-popup';
    el.textContent = `+${amount} XP`;

    // Position near XP bar
    const hud = document.getElementById('hud');
    if (hud) {
      const rect = hud.getBoundingClientRect();
      el.style.left = `${rect.width / 2}px`;
      el.style.top = `${rect.bottom + 10}px`;
    } else {
      el.style.left = '50%';
      el.style.top = '70px';
    }

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }

  /* ── Easter Eggs ────────────────────────────────────────────── */
  const EASTER_EGGS = {
    'konami': {
      trigger: 'konami',
      action: () => {
        showToast({
          icon: '🕹️',
          title: 'KONAMI CODE!',
          message: '+25 XP — You know the classics!',
          type: 'easter',
        });
        if (_state) {
          if (!_state.progress.foundEasterEggs) _state.progress.foundEasterEggs = [];
          if (!_state.progress.foundEasterEggs.includes('konami')) {
            _state.progress.foundEasterEggs.push('konami');
            awardXP(25, 'Easter Egg: Konami');
            unlockBadge('konami_master');
            checkAchievements();
          }
        }
      },
    },
    'gopher': {
      trigger: 'gopher',
      action: () => {
        showToast({
          icon: '🦫',
          title: 'THE GOPHER AWAKENS',
          message: 'You summoned the Go mascot!',
          type: 'easter',
        });
        if (_state && !(_state.progress.foundEasterEggs || []).includes('gopher')) {
          if (!_state.progress.foundEasterEggs) _state.progress.foundEasterEggs = [];
          _state.progress.foundEasterEggs.push('gopher');
          awardXP(50, 'Easter Egg: Gopher');
          checkAchievements();
        }
      },
    },
    'sudo rm -rf': {
      trigger: 'sudo rm -rf',
      action: () => {
        showToast({
          icon: '💀',
          title: 'DANGEROUS COMMAND!',
          message: 'Just kidding — no files deleted. +10 XP for bravery',
          type: 'easter',
        });
        if (_state) awardXP(10, 'Easter Egg: sudo');
      },
    },
    'why go': {
      trigger: 'why go',
      action: () => {
        showToast({
          icon: '🤔',
          title: 'WHY GO?',
          message: '"Go is expressive, concise, clean, and efficient." — golang.org',
          type: 'easter',
        });
      },
    },
    'rob pike': {
      trigger: 'rob pike',
      action: () => {
        showToast({
          icon: '👨‍💻',
          title: 'ROB PIKE',
          message: '"A little copying is better than a little dependency."',
          type: 'easter',
        });
        if (_state) awardXP(15, 'Easter Egg: Rob Pike quote');
      },
    },
  };

  let terminalInputBuffer = '';
  function checkEasterEgg(input) {
    terminalInputBuffer = (terminalInputBuffer + input).toLowerCase().slice(-30);
    for (const egg of Object.values(EASTER_EGGS)) {
      if (terminalInputBuffer.includes(egg.trigger)) {
        terminalInputBuffer = '';
        egg.action();
        return true;
      }
    }
    return false;
  }

  /* ── Daily Quests ───────────────────────────────────────────── */
  const QUEST_POOL = [
    { id: 'q_complete_lesson',  icon: '📖', name: 'Lesson Learner',   desc: 'Complete 1 lesson today',     xp: 30  },
    { id: 'q_run_code',         icon: '▶️',  name: 'Code Runner',     desc: 'Run code in the playground',  xp: 20  },
    { id: 'q_ace_quiz',         icon: '🎯', name: 'Quiz Ace',         desc: 'Score 100% on a quiz',        xp: 50  },
    { id: 'q_complete_exercise',icon: '💪', name: 'Exercise Warrior', desc: 'Complete an exercise',        xp: 25  },
    { id: 'q_3_lessons',        icon: '🔥', name: 'Triple Threat',    desc: 'Complete 3 lessons today',    xp: 100 },
  ];

  function getDailyQuests() {
    const today = new Date().toDateString();
    if (!_state) return QUEST_POOL.slice(0, 3);
    if (!_state.progress.dailyQuests) _state.progress.dailyQuests = {};
    if (_state.progress.dailyQuests.date !== today) {
      // Generate new quests for today
      const shuffled = [...QUEST_POOL].sort(() => Math.random() - 0.5);
      _state.progress.dailyQuests = {
        date: today,
        quests: shuffled.slice(0, 3).map(q => ({ ...q, completed: false })),
      };
      if (_saveCallback) _saveCallback();
    }
    return _state.progress.dailyQuests.quests;
  }

  function completeQuest(questId) {
    if (!_state || !_state.progress.dailyQuests) return;
    const quest = _state.progress.dailyQuests.quests.find(q => q.id === questId);
    if (quest && !quest.completed) {
      quest.completed = true;
      awardXP(quest.xp, `Quest: ${quest.name}`);
      showToast({
        icon: quest.icon,
        title: 'Quest Complete!',
        message: `${quest.name} — +${quest.xp} XP`,
        type: 'quest',
      });
      if (_saveCallback) _saveCallback();
    }
  }

  /* ── Public Exports ─────────────────────────────────────────── */
  return {
    init,
    awardXP,
    unlockBadge,
    checkAchievements,
    updateStreak,
    markLessonComplete,
    markExerciseComplete,
    startBossBattle,
    completeBossBattle,
    exitBossBattle,
    showToast,
    showXpPopup,
    checkEasterEgg,
    getDailyQuests,
    completeQuest,
    getLevelFromXP,
    getXpProgress,
    LEVEL_TITLES,
    BADGES,
    BOSS_BATTLES,
  };

})();
