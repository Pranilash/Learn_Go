/* ================================================================
   GoTerminal — Code Playground (playground.js)
   Monaco Editor + Go Playground API execution
   ================================================================ */

window.Playground = (function () {

  let monacoEditor = null;
  let monacoReady  = false;
  let isRunning    = false;
  let currentCode  = '';

  /* ── Monaco Loader ──────────────────────────────────────────── */
  function loadMonaco() {
    return new Promise((resolve) => {
      if (window.monaco) { resolve(); return; }

      // Load Monaco from CDN
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs/loader.js';
      script.onload = () => {
        require.config({
          paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs' }
        });
        require(['vs/editor/editor.main'], () => {
          defineGoTheme();
          resolve();
        });
      };
      script.onerror = () => {
        console.warn('Monaco CDN failed — falling back to textarea');
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  function defineGoTheme() {
    if (!window.monaco) return;
    monaco.editor.defineTheme('go-terminal', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword',        foreground: 'ff79c6', fontStyle: 'bold' },
        { token: 'keyword.type',   foreground: '8be9fd' },
        { token: 'string',         foreground: 'ffa502' },
        { token: 'number',         foreground: 'a855f7' },
        { token: 'comment',        foreground: '484f58', fontStyle: 'italic' },
        { token: 'identifier',     foreground: 'e6edf3' },
        { token: 'delimiter',      foreground: '8b949e' },
        { token: 'type.identifier',foreground: '8be9fd' },
      ],
      colors: {
        'editor.background':            '#070a0f',
        'editor.foreground':            '#e6edf3',
        'editor.lineHighlightBackground':'#0d1117',
        'editorLineNumber.foreground':  '#2d333b',
        'editorLineNumber.activeForeground': '#8b949e',
        'editor.selectionBackground':   '#00ff4126',
        'editor.findMatchBackground':   '#00d4ff26',
        'editorCursor.foreground':      '#00ff41',
        'editorIndentGuide.background': '#1c2333',
        'editorIndentGuide.activeBackground': '#30363d',
        'scrollbar.shadow':             '#00000000',
        'scrollbarSlider.background':   '#21262d',
        'scrollbarSlider.hoverBackground': '#30363d',
        'scrollbarSlider.activeBackground': '#00cc33',
      },
    });
  }

  /* ── Init Editor ────────────────────────────────────────────── */
  async function init(containerId, initialCode) {
    const container = document.getElementById(containerId);
    if (!container) return;

    await loadMonaco();

    if (window.monaco) {
      monacoEditor = monaco.editor.create(container, {
        value: initialCode || defaultCode(),
        language: 'go',
        theme: 'go-terminal',
        fontSize: 13,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontLigatures: true,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        lineNumbers: 'on',
        roundedSelection: true,
        padding: { top: 16, bottom: 16 },
        wordWrap: 'on',
        automaticLayout: true,
        suggest: { preview: true },
        inlayHints: { enabled: 'off' },
        tabSize: 2,
        insertSpaces: false,
        renderWhitespace: 'none',
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: 'on',
        smoothScrolling: true,
        contextmenu: false,
        // Key bindings
        quickSuggestions: { other: true, comments: false, strings: false },
      });

      // Ctrl+Enter to run
      monacoEditor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        () => runCurrentCode()
      );

      monacoReady = true;
    } else {
      // Fallback: textarea
      container.innerHTML = `
        <textarea
          id="fallback-editor"
          style="width:100%;height:100%;background:#070a0f;color:#00ff41;
                 font-family:'JetBrains Mono',monospace;font-size:13px;
                 padding:16px;border:none;outline:none;resize:none;
                 tab-size:2;line-height:1.7"
          spellcheck="false"
        >${initialCode || defaultCode()}</textarea>`;
    }
  }

  function defaultCode() {
    return `package main

import "fmt"

func main() {
\tfmt.Println("Hello, Gopher! 🦫")
}
`;
  }

  /* ── Get / Set Code ─────────────────────────────────────────── */
  function getCode() {
    if (monacoEditor) return monacoEditor.getValue();
    const ta = document.getElementById('fallback-editor');
    return ta ? ta.value : '';
  }

  function setCode(code) {
    currentCode = code;
    if (monacoEditor) {
      monacoEditor.setValue(code);
      return;
    }
    const ta = document.getElementById('fallback-editor');
    if (ta) ta.value = code;
  }

  /* ── Run Code via Go Playground API ────────────────────────── */
  async function runCode(code) {
    if (isRunning) return { output: '', errors: 'Already running...' };
    isRunning = true;

    const codeToRun = code || getCode();

    try {
      // Try Go Playground API
      const result = await executeViaPlayground(codeToRun);
      isRunning = false;
      return result;
    } catch (err) {
      isRunning = false;
      // Try backup endpoint
      try {
        const result2 = await executeViaPlaygroundV2(codeToRun);
        return result2;
      } catch (err2) {
        return {
          output: '',
          errors: `Network error: ${err.message}. Try opening go.dev/play directly.`,
        };
      }
    }
  }

  async function executeViaPlayground(code) {
    const resp = await fetch('https://go.dev/play/p.run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body: code, version: 2 }),
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    let output = '';
    if (data.Events) {
      output = data.Events
        .filter(e => e.Kind === 'stdout' || e.Kind === 'stderr')
        .map(e => e.Message)
        .join('');
    }

    return {
      output: output.trim(),
      errors: data.Errors || '',
      events: data.Events || [],
    };
  }

  async function executeViaPlaygroundV2(code) {
    // Alternative: form-encoded endpoint
    const body = new URLSearchParams({ body: code, version: '2' });
    const resp = await fetch('https://play.golang.org/compile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    let output = '';
    if (data.Events) {
      output = data.Events.map(e => e.Message).join('');
    } else if (data.output) {
      output = data.output;
    }

    return {
      output: output.trim(),
      errors: data.Errors || data.errors || '',
    };
  }

  /* ── Run Current Code (with UI feedback) ────────────────────── */
  async function runCurrentCode() {
    const runBtn = document.getElementById('run-btn');
    const outputPanel = document.getElementById('output-panel');

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<span class="spin">⟳</span> Running...';
    }

    if (outputPanel) {
      outputPanel.innerHTML = `
        <div class="output-line">
          <span class="output-prefix">$</span>
          <span class="output-text info">go run main.go...</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:8px">
          <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>`;
    }

    try {
      const code = getCode();
      // Easter egg check
      window.Gamification && window.Gamification.checkEasterEgg && window.Gamification.checkEasterEgg(code);

      const result = await runCode(code);

      // Complete run quest
      window.Gamification && window.Gamification.completeQuest && window.Gamification.completeQuest('q_run_code');

      if (outputPanel) {
        renderOutput(outputPanel, result);
      }

      if (result.errors) {
        window.Gamification && window.Gamification.showToast && window.Gamification.showToast({
          icon: '⚠️',
          title: 'Compile Error',
          message: 'Check the output panel for details',
          type: 'error',
        });
      } else {
        // Small XP reward for running code
        window.Gamification && window.Gamification.awardXP && window.Gamification.awardXP(2, 'Ran code');
      }

    } catch (err) {
      if (outputPanel) {
        outputPanel.innerHTML = `
          <div class="output-line">
            <span class="output-prefix">!</span>
            <span class="output-text error">Error: ${window.Terminal.escapeHtml(err.message)}</span>
          </div>`;
      }
    } finally {
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '▶ Run <kbd>Ctrl+Enter</kbd>';
      }
      isRunning = false;
    }
  }

  function renderOutput(container, result) {
    container.innerHTML = '';

    const hasErrors = result.errors && result.errors.trim().length > 0;
    const hasOutput = result.output && result.output.trim().length > 0;

    if (hasErrors) {
      const lines = result.errors.split('\n');
      lines.forEach(line => {
        if (!line.trim()) return;
        const div = document.createElement('div');
        div.className = 'output-line';
        div.innerHTML = `
          <span class="output-prefix" style="color:var(--red-error)">!</span>
          <span class="output-text error">${window.Terminal.escapeHtml(line)}</span>`;
        container.appendChild(div);
      });
    }

    if (hasOutput) {
      const lines = result.output.split('\n');
      lines.forEach(line => {
        const div = document.createElement('div');
        div.className = 'output-line';
        div.innerHTML = `
          <span class="output-prefix">→</span>
          <span class="output-text success">${window.Terminal.escapeHtml(line)}</span>`;
        container.appendChild(div);
      });
    }

    if (!hasErrors && !hasOutput) {
      container.innerHTML = `
        <div class="output-line">
          <span class="output-prefix">→</span>
          <span class="output-text info">(no output)</span>
        </div>`;
    }

    // Show runtime info
    const info = document.createElement('div');
    info.style.cssText = 'color:var(--text-dim);font-size:0.7rem;margin-top:8px;font-family:var(--font-mono)';
    info.textContent = `Executed via go.dev/play at ${new Date().toLocaleTimeString()}`;
    container.appendChild(info);
  }

  /* ── Reset Editor ───────────────────────────────────────────── */
  function resetToDefault(lessonStartCode) {
    setCode(lessonStartCode || defaultCode());
    const outputPanel = document.getElementById('output-panel');
    if (outputPanel) {
      outputPanel.innerHTML = `
        <div class="output-line">
          <span class="output-prefix">$</span>
          <span class="output-text info">// Output will appear here after running</span>
        </div>`;
    }
  }

  /* ── Share Code (opens Go Playground) ──────────────────────── */
  function shareCode() {
    const code = getCode();
    const encoded = encodeURIComponent(code);
    const url = `https://go.dev/play/#${encoded}`;
    window.open(url, '_blank');
  }

  /* ── Format Code ────────────────────────────────────────────── */
  function formatCode() {
    if (!monacoEditor) return;
    monacoEditor.trigger('editor', 'editor.action.formatDocument');
  }

  /* ── Public API ─────────────────────────────────────────────── */
  return {
    init,
    getCode,
    setCode,
    runCode,
    runCurrentCode,
    renderOutput,
    resetToDefault,
    shareCode,
    formatCode,
    defaultCode,
    get isReady() { return monacoReady || !!document.getElementById('fallback-editor'); },
  };

})();
