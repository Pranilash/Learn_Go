/* ================================================================
   GoTerminal — Terminal Renderer (terminal.js)
   Typewriter, Matrix Rain, Syntax Highlighting, Prompt Engine
   ================================================================ */

window.Terminal = (function () {

  /* ── Matrix Rain ────────────────────────────────────────────── */
  let matrixInterval = null;
  let matrixCanvas = null;
  let matrixCtx = null;
  let matrixDrops = [];
  let matrixListenersBound = false;

  const MATRIX_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]()<>=+-*/&|!?;:,.@#$%^~`';
  const MATRIX_FONT_SIZE = 14;

  function resizeMatrixCanvas() {
    if (!matrixCanvas) return;
    matrixCanvas.width  = matrixCanvas.offsetWidth;
    matrixCanvas.height = matrixCanvas.offsetHeight;
    initMatrixDrops();
  }

  function initMatrixDrops() {
    if (!matrixCanvas) return;
    const columns = Math.floor(matrixCanvas.width / MATRIX_FONT_SIZE);
    matrixDrops = new Array(columns).fill(1);
  }

  function startMatrixRain(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    matrixCanvas = canvas;
    matrixCtx = canvas.getContext('2d');
    resizeMatrixCanvas();

    // Bind window listeners ONCE — re-entering home must not stack handlers
    if (!matrixListenersBound) {
      matrixListenersBound = true;
      window.addEventListener('resize', resizeMatrixCanvas);
    }

    function draw() {
      const canvas = matrixCanvas;
      const ctx = matrixCtx;
      ctx.fillStyle = 'rgba(7, 10, 15, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${MATRIX_FONT_SIZE}px JetBrains Mono, monospace`;

      for (let i = 0; i < matrixDrops.length; i++) {
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const x = i * MATRIX_FONT_SIZE;
        const y = matrixDrops[i] * MATRIX_FONT_SIZE;

        // Bright head
        if (matrixDrops[i] * MATRIX_FONT_SIZE < canvas.height * 0.1 + Math.random() * canvas.height * 0.9) {
          ctx.fillStyle = matrixDrops[i] % 3 === 0 ? '#ffffff' : '#00ff41';
          ctx.shadowColor = '#00ff41';
          ctx.shadowBlur = matrixDrops[i] % 5 === 0 ? 8 : 2;
        } else {
          ctx.fillStyle = `rgba(0, ${Math.floor(Math.random() * 80 + 180)}, ${Math.floor(Math.random() * 30)}, ${Math.random() * 0.5 + 0.3})`;
          ctx.shadowBlur = 0;
        }

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          matrixDrops[i] = 0;
        }
        matrixDrops[i]++;
      }
    }

    if (matrixInterval) clearInterval(matrixInterval);
    matrixInterval = setInterval(draw, 45);
  }

  function stopMatrixRain() {
    if (matrixInterval) {
      clearInterval(matrixInterval);
      matrixInterval = null;
    }
  }

  /* ── Typewriter ─────────────────────────────────────────────── */
  const typewriterQueue = [];
  let isTyping = false;

  function typewrite(element, text, options = {}) {
    return new Promise((resolve) => {
      const {
        speed      = 18,
        variance   = 10,
        onComplete = null,
        addClass   = '',
        skipable   = true,
      } = options;

      if (!element) { resolve(); return; }
      element.textContent = '';
      if (addClass) element.classList.add(addClass);

      // Add cursor element
      const cursor = document.createElement('span');
      cursor.className = 'cursor cursor-slim';
      element.appendChild(cursor);

      let i = 0;
      let skipped = false;

      function skip() {
        skipped = true;
        element.textContent = text;
        cursor.remove();
        resolve();
        if (onComplete) onComplete();
        document.removeEventListener('keydown', onSkip);
      }

      function onSkip(e) {
        if (skipable && (e.key === 'Enter' || e.key === ' ')) skip();
      }
      if (skipable) document.addEventListener('keydown', onSkip);

      // Also allow click to skip
      if (skipable) element.addEventListener('click', skip, { once: true });

      function typeChar() {
        if (skipped) return;
        if (i >= text.length) {
          cursor.remove();
          if (onComplete) onComplete();
          resolve();
          document.removeEventListener('keydown', onSkip);
          return;
        }

        // Insert character before cursor
        const textNode = document.createTextNode(text[i]);
        element.insertBefore(textNode, cursor);
        i++;

        // Vary speed: pause longer on punctuation
        let delay = speed + Math.random() * variance;
        const ch = text[i - 1];
        if ('.!?'.includes(ch)) delay += 120;
        else if (',;:'.includes(ch)) delay += 60;
        else if (ch === '\n')        delay += 80;

        setTimeout(typeChar, delay);
      }

      typeChar();
    });
  }

  async function typewriteLines(lines, container, speed = 20) {
    for (const line of lines) {
      const el = document.createElement('p');
      el.className = 'theory-text';
      container.appendChild(el);
      await typewrite(el, line, { speed, skipable: false });
      await delay(60);
    }
  }

  /* ── HTML-safe Syntax Highlighter for Go ────────────────────── */
  function highlightGo(code) {
    const keywords = /\b(package|import|func|var|const|type|struct|interface|map|chan|go|return|if|else|for|range|switch|case|default|break|continue|defer|select|goto|fallthrough|make|new|len|cap|append|copy|delete|close|panic|recover|print|println|nil|true|false|iota|_)\b/g;
    const types    = /\b(string|int|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|float32|float64|complex64|complex128|bool|byte|rune|error|any|comparable)\b/g;
    const strings  = /(\"[^\"]*\"|`[^`]*`|'[^']*')/g;
    const numbers  = /\b(\d+\.?\d*)\b/g;
    const comments = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g;
    const funcs    = /\b([A-Z][a-zA-Z0-9]*|[a-z][a-zA-Z0-9]*)\s*(?=\()/g;
    const pkgs     = /\b([a-z]+)\./g;

    // Escape HTML first
    let h = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Apply highlights (order matters — comments and strings first)
    h = h.replace(comments, '<span class="cmt">$1</span>');
    h = h.replace(strings,  '<span class="str">$1</span>');
    h = h.replace(keywords, '<span class="kw">$1</span>');
    h = h.replace(types,    '<span class="typ">$1</span>');
    h = h.replace(numbers,  '<span class="num">$1</span>');
    h = h.replace(pkgs,     '<span class="pkg">$1</span>.');
    h = h.replace(funcs,    '<span class="fn">$1</span>');

    return h;
  }

  /* ── Code Block Builder ─────────────────────────────────────── */
  function buildCodeBlock(code, lang = 'go', showCopy = true) {
    const div = document.createElement('div');
    div.className = 'code-block selectable';

    const pre = document.createElement('pre');
    pre.innerHTML = lang === 'go' ? highlightGo(code) : escapeHtml(code);

    if (showCopy) {
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'copy';
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(code).then(() => {
          copyBtn.textContent = '✓ copied';
          setTimeout(() => { copyBtn.textContent = 'copy'; }, 2000);
        });
      };
      div.appendChild(copyBtn);
    }

    div.appendChild(pre);
    return div;
  }

  /* ── Compare Block Builder ──────────────────────────────────── */
  function buildCompareBlock(cppCode, goCode) {
    const wrap = document.createElement('div');
    wrap.className = 'cpp-compare';

    const cppPanel = document.createElement('div');
    cppPanel.className = 'compare-panel';
    cppPanel.innerHTML = `
      <div class="compare-header cpp">
        <span>🔷</span> C++ (What you know)
      </div>
      <pre class="compare-code">${escapeHtml(cppCode)}</pre>`;

    const goPanel = document.createElement('div');
    goPanel.className = 'compare-panel';
    goPanel.innerHTML = `
      <div class="compare-header go">
        <span>🦫</span> Go (What you're learning)
      </div>
      <pre class="compare-code">${highlightGo(goCode)}</pre>`;

    wrap.appendChild(cppPanel);
    wrap.appendChild(goPanel);
    return wrap;
  }

  /* ── Callout Builder ────────────────────────────────────────── */
  function buildCallout(type, title, content) {
    const icons = {
      tip: '💡', warning: '⚠️', danger: '🚨', info: '📘', gopher: '🦫'
    };
    const div = document.createElement('div');
    div.className = `callout callout-${type === 'gopher' ? 'info' : type}`;
    div.innerHTML = `
      <span class="callout-icon">${icons[type] || '📌'}</span>
      <div class="callout-content">
        ${title ? `<strong>${title}</strong>` : ''}
        ${content}
      </div>`;
    return div;
  }

  /* ── Memory Diagram Builder ─────────────────────────────────── */
  function buildMemoryDiagram(ascii, title = 'Memory Layout') {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="memory-title">📊 ${title}</div>
      <div class="memory-diagram selectable">${escapeHtml(ascii)}</div>`;
    return wrap;
  }

  /* ── Section Heading Builder ────────────────────────────────── */
  function buildSectionHeading(icon, text, color = 'green') {
    const div = document.createElement('div');
    div.className = `section-heading ${color}`;
    div.innerHTML = `
      <span class="sh-icon">${icon}</span>
      ${text}
      <span class="sh-line"></span>`;
    return div;
  }

  /* ── Terminal Prompt Lines ──────────────────────────────────── */
  function buildTerminalLine(prompt, command, output) {
    const wrap = document.createElement('div');
    wrap.style.fontFamily = 'var(--font-mono)';
    wrap.style.fontSize = 'var(--text-sm)';
    wrap.style.lineHeight = '1.7';
    wrap.innerHTML = `
      <div class="term-line">
        <span class="term-prompt">${escapeHtml(prompt)}</span>
        <span class="term-command">${escapeHtml(command)}</span>
      </div>
      ${output ? `<div class="term-output">${escapeHtml(output)}</div>` : ''}`;
    return wrap;
  }

  /* ── Render Full Lesson Theory ──────────────────────────────── */
  async function renderLessonTheory(lesson, container, opts = {}) {
    const { animated = true } = opts;
    container.innerHTML = '';
    container.classList.add('stagger-in');

    for (const block of lesson.theory) {
      const wrapper = document.createElement('div');
      wrapper.className = 'theory-block';
      await delay(40);

      switch (block.type) {
        case 'text': {
          const p = document.createElement('p');
          p.className = 'theory-text';
          // Parse inline markdown-like: **bold**, `code`
          p.innerHTML = parseInlineMarkdown(block.content);
          wrapper.appendChild(p);
          break;
        }
        case 'heading': {
          const h = document.createElement('h3');
          h.style.color = 'var(--text-primary)';
          h.style.margin = '24px 0 12px';
          h.style.fontFamily = 'var(--font-mono)';
          h.textContent = block.content;
          wrapper.appendChild(h);
          break;
        }
        case 'code': {
          wrapper.appendChild(buildCodeBlock(block.content, block.lang || 'go'));
          break;
        }
        case 'compare': {
          wrapper.appendChild(buildCompareBlock(block.cpp, block.go));
          break;
        }
        case 'callout': {
          wrapper.appendChild(buildCallout(block.style || 'info', block.title, block.content));
          break;
        }
        case 'memory': {
          wrapper.appendChild(buildMemoryDiagram(block.content, block.title));
          break;
        }
        case 'section': {
          wrapper.appendChild(buildSectionHeading(block.icon || '▶', block.content, block.color));
          break;
        }
        case 'terminal': {
          const tw = document.createElement('div');
          tw.className = 'terminal-window';
          tw.style.margin = '16px 0';
          tw.innerHTML = `
            <div class="terminal-titlebar">
              <div class="traffic-lights">
                <div class="traffic-dot dot-red"></div>
                <div class="traffic-dot dot-yellow"></div>
                <div class="traffic-dot dot-green"></div>
              </div>
              <div class="terminal-title">${block.title || 'terminal'}</div>
            </div>
            <div class="terminal-body" style="padding:16px"></div>`;
          const body = tw.querySelector('.terminal-body');
          for (const line of (block.lines || [])) {
            body.appendChild(buildTerminalLine(line.prompt || '$', line.cmd || '', line.out || ''));
          }
          wrapper.appendChild(tw);
          break;
        }
        case 'list': {
          const ul = document.createElement('ul');
          ul.style.paddingLeft = '24px';
          ul.style.marginTop = '8px';
          for (const item of (block.items || [])) {
            const li = document.createElement('li');
            li.style.cssText = 'color:var(--text-primary);font-size:var(--text-base);line-height:1.8;margin-bottom:6px;list-style:disc';
            li.innerHTML = parseInlineMarkdown(item);
            ul.appendChild(li);
          }
          wrapper.appendChild(ul);
          break;
        }
        default:
          break;
      }

      container.appendChild(wrapper);
    }
  }

  /* ── Render Quiz ────────────────────────────────────────────── */
  function renderQuiz(quiz, container, onComplete) {
    container.innerHTML = '';
    let currentQ = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      if (currentQ >= quiz.length) {
        showQuizResults(score, quiz.length, container, onComplete);
        return;
      }

      const q = quiz[currentQ];
      container.innerHTML = `
        <div class="quiz-container">
          <div class="quiz-header">
            <span class="text-mono text-green">⚡ QUIZ</span>
            <span class="quiz-progress text-mono">${currentQ + 1} / ${quiz.length}</span>
          </div>
          <div class="quiz-question">${parseInlineMarkdown(q.question)}</div>
          <div class="quiz-options" id="quiz-opts"></div>
          <div class="quiz-explanation" id="quiz-exp"></div>
        </div>`;

      const opts = document.getElementById('quiz-opts');
      answered = false;

      q.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.innerHTML = `
          <span class="option-key">${String.fromCharCode(65 + idx)}</span>
          ${parseInlineMarkdown(opt)}`;
        div.addEventListener('click', () => {
          if (answered) return;
          answered = true;

          // Mark all options
          opts.querySelectorAll('.quiz-option').forEach((el, i) => {
            if (i === q.correct) {
              el.classList.add('correct');
            } else if (i === idx && idx !== q.correct) {
              el.classList.add('wrong');
              el.classList.add('shake');
            }
          });

          if (idx === q.correct) {
            score++;
            window.Gamification && window.Gamification.showXpPopup && window.Gamification.showXpPopup(10);
          }

          // Show explanation
          const exp = document.getElementById('quiz-exp');
          exp.innerHTML = `<strong>${idx === q.correct ? '✅ Correct!' : '❌ Wrong!'}</strong> ${q.explanation}`;
          exp.classList.add('visible');

          // Next question button
          setTimeout(() => {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn btn-secondary';
            nextBtn.style.marginTop = '16px';
            nextBtn.textContent = currentQ + 1 < quiz.length ? '→ Next Question' : '→ See Results';
            nextBtn.onclick = () => { currentQ++; renderQuestion(); };
            exp.appendChild(nextBtn);
          }, 600);
        });
        opts.appendChild(div);
      });
    }

    renderQuestion();
  }

  function showQuizResults(score, total, container, onComplete) {
    const pct = Math.round((score / total) * 100);
    const grade = pct === 100 ? '🏆 Perfect!' : pct >= 80 ? '⭐ Great!' : pct >= 60 ? '👍 Good' : '📚 Keep Studying';
    container.innerHTML = `
      <div class="quiz-container text-center" style="text-align:center">
        <div style="font-size:3rem;margin-bottom:16px">${pct === 100 ? '🎯' : pct >= 80 ? '⭐' : '📚'}</div>
        <div class="quiz-title" style="font-size:1.4rem;margin-bottom:8px">${grade}</div>
        <div class="text-mono text-dim" style="margin-bottom:16px">${score}/${total} correct — ${pct}%</div>
        <div class="hud-xp-bar" style="margin:16px auto;max-width:200px">
          <div class="hud-xp-fill" style="width:${pct}%"></div>
        </div>
        <button class="btn btn-primary" id="quiz-done-btn" style="margin-top:20px">
          ${pct >= 60 ? '✅ Continue Learning' : '🔄 Try Again'}
        </button>
      </div>`;

    document.getElementById('quiz-done-btn').onclick = () => {
      if (onComplete) onComplete(score, total, pct);
    };
  }

  /* ── Render Exercises ───────────────────────────────────────── */
  function renderExercises(exercises, container, onExerciseComplete) {
    container.innerHTML = '';
    exercises.forEach((ex, idx) => {
      const card = document.createElement('div');
      card.className = 'exercise-card';
      card.dataset.exerciseId = ex.id;

      card.innerHTML = `
        <div class="exercise-header">
          <div class="exercise-number" id="ex-num-${idx}">${idx + 1}</div>
          <div class="exercise-title-text">${ex.title}</div>
          <div class="exercise-xp">+${ex.xpReward} XP</div>
        </div>
        <div class="exercise-body">
          <div class="exercise-prompt">${parseInlineMarkdown(ex.prompt)}</div>
          <div class="exercise-editor">
            <div class="exercise-editor-header">
              <span>📄 solution.go</span>
              <span style="margin-left:auto;color:var(--green-dim)">Go</span>
            </div>
            <textarea class="exercise-textarea" id="ex-ta-${idx}" spellcheck="false">${ex.startCode}</textarea>
          </div>
          <div class="exercise-actions">
            <button class="btn btn-primary btn-sm" onclick="Terminal._runExercise(${idx})">
              ▶ Run Code
            </button>
            <button class="btn btn-ghost btn-sm" onclick="Terminal._openInPlayground(${idx})">
              🔗 Open in Playground
            </button>
            <button class="hint-btn" onclick="Terminal._toggleHints(${idx})">
              💡 Hints
            </button>
          </div>
          <div class="hints-panel" id="hints-${idx}">
            ${(ex.hints || []).map(h => `<div class="hint-item"><span class="hint-bullet">→</span> ${h}</div>`).join('')}
          </div>
          <div class="exercise-output" id="ex-out-${idx}"></div>
        </div>`;

      container.appendChild(card);
    });

    // Expose helpers on Terminal namespace
    window.Terminal._exercises = exercises;
    window.Terminal._onExerciseComplete = onExerciseComplete;
  }

  async function _runExercise(idx) {
    const t = window.Terminal;
    const ex = t._exercises[idx];
    const ta = document.getElementById(`ex-ta-${idx}`);
    const out = document.getElementById(`ex-out-${idx}`);
    if (!ta || !out) return;

    out.style.display = 'block';
    out.className = 'exercise-output visible';
    out.innerHTML = '<div class="output-label">OUTPUT</div><div class="typing-indicator"><span></span><span></span><span></span></div>';

    try {
      const result = await window.Playground.runCode(ta.value);
      const actual = result.output.trim();
      const expected = ex.expectedOutput.trim();
      const passed = actual === expected;

      if (passed) {
        out.className = 'exercise-output visible success';
        out.innerHTML = `
          <div class="output-label">✅ CORRECT</div>
          <pre>${escapeHtml(actual)}</pre>`;
        const numEl = document.getElementById(`ex-num-${idx}`);
        if (numEl) numEl.classList.add('completed');
        if (t._onExerciseComplete) t._onExerciseComplete(ex.id, ex.xpReward);
        window.Gamification && window.Gamification.completeQuest('q_complete_exercise');
      } else {
        out.className = 'exercise-output visible error';
        out.innerHTML = `
          <div class="output-label">❌ NOT QUITE</div>
          <pre style="color:var(--red-error)">Your output:\n${escapeHtml(actual || '(empty)')}</pre>
          <pre style="color:var(--text-dim);margin-top:8px">Expected:\n${escapeHtml(expected)}</pre>
          ${result.errors ? `<pre style="color:var(--red-error);margin-top:8px">${escapeHtml(result.errors)}</pre>` : ''}`;
      }
    } catch (err) {
      out.className = 'exercise-output visible error';
      out.innerHTML = `<div class="output-label">❌ ERROR</div><pre>${escapeHtml(err.message)}</pre>`;
    }
  }

  function _openInPlayground(idx) {
    const ta = document.getElementById(`ex-ta-${idx}`);
    if (!ta) return;
    if (window.Playground) {
      window.Playground.setCode(ta.value);
      const appEl = document.getElementById('app');
      if (appEl) appEl.classList.add('playground-open');
    }
  }

  function _toggleHints(idx) {
    const panel = document.getElementById(`hints-${idx}`);
    if (panel) panel.classList.toggle('visible');
  }

  /* ── Render Mistakes ────────────────────────────────────────── */
  function renderCommonMistakes(mistakes, container) {
    const div = document.createElement('div');
    div.className = 'mistakes-list';
    div.innerHTML = `<div class="mistakes-title"><span>⚠️</span> Common Mistakes to Avoid</div>`;
    mistakes.forEach(m => {
      const item = document.createElement('div');
      item.className = 'mistake-item';
      item.innerHTML = `<span class="mistake-icon">✗</span> ${parseInlineMarkdown(m)}`;
      div.appendChild(item);
    });
    container.appendChild(div);
  }

  /* ── Home Screen Terminal Animation ────────────────────────── */
  async function animateHomeTerminal(containerId, playerName) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const lines = [
      { prompt: 'go-terminal', cmd: '', out: '' },
      { prompt: '', cmd: '$ whoami', out: playerName || 'gopher' },
      { prompt: '', cmd: '$ go version', out: 'go version go1.22.0 linux/amd64' },
      { prompt: '', cmd: '$ ls ./curriculum/', out: 'phase1/  phase2/  phase3/  phase4/  phase5/  phase6/' },
      { prompt: '', cmd: '$ echo "Ready to become a Go engineer?"', out: 'Ready to become a Go engineer?' },
    ];

    container.innerHTML = '';
    const body = document.createElement('div');
    body.style.cssText = 'font-family:var(--font-mono);font-size:var(--text-sm);line-height:1.8;padding:8px 0';
    container.appendChild(body);

    for (const line of lines) {
      await delay(300);
      if (line.prompt === 'go-terminal') {
        const banner = document.createElement('div');
        banner.style.cssText = 'color:var(--green-primary);text-shadow:0 0 8px var(--green-glow);margin-bottom:8px;font-weight:700';
        const bannerEl = document.createElement('span');
        banner.appendChild(bannerEl);
        body.appendChild(banner);
        await typewrite(bannerEl, '┌─ GoTerminal v1.0.0 ─ Learn Go Like a Pro ─┐', { speed: 15, skipable: false });
      } else {
        const lineEl = document.createElement('div');
        lineEl.className = 'term-line';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'term-prompt';
        promptSpan.textContent = '➜';
        const cmdSpan = document.createElement('span');
        cmdSpan.className = 'term-command';
        cmdSpan.style.marginLeft = '8px';
        lineEl.appendChild(promptSpan);
        lineEl.appendChild(cmdSpan);
        body.appendChild(lineEl);
        await typewrite(cmdSpan, line.cmd, { speed: 40, variance: 20, skipable: false });

        if (line.out) {
          await delay(120);
          const outEl = document.createElement('div');
          outEl.className = 'term-output term-success';
          outEl.style.paddingLeft = '20px';
          body.appendChild(outEl);
          await typewrite(outEl, line.out, { speed: 12, skipable: false });
        }
      }
    }

    // Final blinking cursor
    await delay(200);
    const finalLine = document.createElement('div');
    finalLine.className = 'term-line';
    finalLine.innerHTML = `<span class="term-prompt">➜</span> <span class="cursor" style="margin-left:8px"></span>`;
    body.appendChild(finalLine);
  }

  /* ── Helpers ────────────────────────────────────────────────── */
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseInlineMarkdown(text) {
    return String(text || '')
      .replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--green-primary)">$1</strong>')
      .replace(/`(.+?)`/g, '<code style="background:var(--bg-void);border:1px solid var(--border-base);border-radius:4px;padding:1px 6px;font-family:var(--font-mono);color:var(--cyan-primary);font-size:0.9em">$1</code>')
      .replace(/\*(.+?)\*/g, '<em style="color:var(--text-secondary)">$1</em>');
  }

  /* ── Particle Burst ─────────────────────────────────────────── */
  function particleBurst(x, y, count = 12) {
    const colors = ['#00ff41', '#00d4ff', '#ffd700', '#a855f7'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = x + 'px';
      p.style.top  = y + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];

      const angle  = (Math.random() * Math.PI * 2);
      const dist   = 40 + Math.random() * 60;
      const dx     = Math.cos(angle) * dist;
      const dy     = Math.sin(angle) * dist;
      p.style.setProperty('--dx', dx + 'px');
      p.style.setProperty('--dy', dy + 'px');
      p.style.transform = `translate(${dx}px, ${dy}px) scale(0)`;

      document.body.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  /* ── Glitch Flash ───────────────────────────────────────────── */
  function glitchFlash(element, duration = 500) {
    if (!element) return;
    const text = element.textContent;
    element.setAttribute('data-text', text);
    element.classList.add('glitch');
    setTimeout(() => element.classList.remove('glitch'), duration);
  }

  /* ── Public API ─────────────────────────────────────────────── */
  return {
    startMatrixRain,
    stopMatrixRain,
    typewrite,
    typewriteLines,
    highlightGo,
    buildCodeBlock,
    buildCompareBlock,
    buildCallout,
    buildMemoryDiagram,
    buildSectionHeading,
    buildTerminalLine,
    renderLessonTheory,
    renderQuiz,
    renderExercises,
    renderCommonMistakes,
    animateHomeTerminal,
    particleBurst,
    glitchFlash,
    delay,
    escapeHtml,
    parseInlineMarkdown,
    // Exercise helpers — must be on window.Terminal for inline HTML onclick handlers
    _runExercise,
    _openInPlayground,
    _toggleHints,
    _exercises: null,
    _onExerciseComplete: null,
  };

})();
