# GoTerminal: Learn Go Like a Pro 🚀

**GoTerminal** is a gamified, terminal-themed interactive learning platform designed to teach Go (Golang) from scratch to production-grade backend engineering. Built completely locally with zero external framework dependencies, it offers an immersive, distraction-free environment for C++ and DSA-experienced developers to transition smoothly into the Go ecosystem.

![GoTerminal Dashboard](https://img.shields.io/badge/Status-Active-brightgreen)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-blue)
![Built with Vanilla JS](https://img.shields.io/badge/Tech-Vanilla_JS-f7df1e)

## ✨ Key Features
- **Immersive CRT Aesthetic:** Matrix rain, phosphor glow, scanlines, and typewriter effects.
- **Interactive Code Editor:** Embedded Monaco editor (VS Code's core) with a custom Go syntax theme.
- **Built-in Shell:** An xterm.js-powered terminal in the playground — run `go run main.go`, `help`, `whoami`, and more.
- **Live Code Execution:** Compiles and runs your Go code natively through the official `go.dev/play` API (with a legacy endpoint fallback).
- **Gamification Engine:** Earn XP, climb 50 developer titles, unlock 48 badges, complete daily quests, and maintain learning streaks.
- **Boss Battles:** Every phase ends with a timed boss battle that tests everything you've learned — beat it to claim rare badges and big XP.
- **Offline-First State Machine:** Progress is seamlessly persisted to your browser's local storage.

## 🛠️ Installation & Setup

GoTerminal requires no build steps or bundlers! It is a pure native web application. 

1. **Clone the repository**
   ```bash
   git clone https://github.com/Pranilash/Learn_Go.git
   cd Learn_Go
   ```

2. **Serve the application**
   Because the application loads JavaScript modules and accesses local storage, it must be served over a local HTTP server rather than opening the file directly (to avoid CORS/file protocol restrictions).
   
   If you have Node.js installed, you can use `http-server`:
   ```bash
   npx http-server ./ -p 8080 -c-1
   ```
   
   *Alternatively, using Python 3:*
   ```bash
   python -m http.server 8080
   ```

3. **Open your browser**
   Navigate to [http://localhost:8080](http://localhost:8080) and enter your developer name to begin!

## 📚 Curriculum / Chapters

69 lessons across 6 sequential phases. Phase 1 is fully authored; later phases are rolling out progressively (their first lessons are live, the rest carry "Coming Soon" placeholders that unlock as content lands).

### 🟢 Phase 1: Go Fundamentals (20 lessons)
- Program Structure & Packages (`main` vs `iostream`)
- Variables, Constants, and Zero Values
- Control Structures (`if`, `switch`, `for`)
- Functions, Multiple Returns, and `defer`
- Pointers (no pointer arithmetic!), Arrays, Slices, and Maps
- Structs, Methods, and Interfaces (duck typing, embedding)
- Error Handling Patterns (no exceptions!)
- Goroutines, Channels, `select` & Timeouts
- WaitGroups, Mutexes & the Race Detector
- `context` Cancellation, Go Modules (`go mod`), and Testing (`testing`, table-driven tests)
- **Boss Battle:** ⚔️ *The Concurrency Gauntlet*

### 🔵 Phase 2: Thinking Like a Gopher (8 lessons)
- Idiomatic Go patterns, gofmt discipline, and zero-value design ✅
- Table-driven tests, mocks, and testable architecture ✅
- Clean code, composition patterns, error wrapping, logging, benchmarking *(rolling out)*
- **Boss Battle:** ⚔️ *The Interface Inquisition*

### 🟡 Phase 3: APIs: Zero to Advanced (15 lessons)
- What an API actually is; the HTTP request-response cycle ✅
- Building servers with `net/http` — handlers, ServeMux, JSON responses ✅
- Routing, middleware, authentication, JWT, and full API projects *(rolling out)*
- **Boss Battle:** ⚔️ *The API Avalanche*

### 🟠 Phase 4: Databases (8 lessons) *(rolling out)*
- SQL fundamentals → PostgreSQL in Go, CRUD, transactions, indexes, migrations
- **Boss Battle:** ⚔️ *The Query Leviathan*

### 🔴 Phase 5: Production Backend (12 lessons) *(rolling out)*
- Clean architecture, dependency injection, structured logging, Redis caching, Docker, CI/CD
- **Boss Battle:** ⚔️ *The Production Overlord*

### 🟣 Phase 6: Reading Enterprise Code (6 lessons) *(rolling out)*
- Navigating large codebases, finding entry points, tracing request flow, debugging strategies
- **Boss Battle:** ⚔️ *The Legacy Labyrinth*

## 💡 Technologies Used
- **HTML5 / CSS3** (Custom Grid system, CSS Variables, Keyframe Animations)
- **Vanilla JavaScript (ES6+)** (IIFE Modules, State Machine, LocalStorage API)
- **Monaco Editor** (Loaded via CDN for code editing)
- **xterm.js** (Terminal emulation for the playground shell)
- **Go Playground API** (For remote code execution)

## ⌨️ Easter Eggs & Secrets
Keep an eye out for hidden developer commands! Try entering classic cheat codes on your keyboard (↑↑↓↓←→←→BA), type secret words anywhere on the page (`gopher`…?), or run suspicious commands in the playground shell to unlock hidden badges.

---
*Built with ❤️ for backend engineers looking to level up their stack.*
