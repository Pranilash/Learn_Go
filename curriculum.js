/* ================================================================
   GoTerminal — Curriculum Data (curriculum.js)
   Full Phase 1 (20 lessons) + Phase 2-6 stubs with first lessons
   ================================================================ */

window.Curriculum = (function () {

  /* ── Phase Metadata ─────────────────────────────────────────── */
  const PHASES = [
    { id: 1, title: 'Go Fundamentals',          icon: '🔰', unlockLevel: 1,  color: 'green',  lessons: 20 },
    { id: 2, title: 'Thinking Like a Gopher',   icon: '🦫', unlockLevel: 10, color: 'cyan',   lessons: 8  },
    { id: 3, title: 'APIs: Zero to Advanced',   icon: '🌐', unlockLevel: 16, color: 'cyan',   lessons: 15 },
    { id: 4, title: 'Databases',                icon: '🗄️', unlockLevel: 22, color: 'gold',   lessons: 8  },
    { id: 5, title: 'Production Backend',       icon: '🚀', unlockLevel: 28, color: 'gold',   lessons: 12 },
    { id: 6, title: 'Reading Enterprise Code',  icon: '🧭', unlockLevel: 35, color: 'purple', lessons: 6  },
  ];

  /* ================================================================
     PHASE 1 — GO FUNDAMENTALS (All 20 lessons)
     ================================================================ */
  const phase1 = [

    /* ── Lesson 1: Welcome to Go ─────────────────────────────── */
    {
      id: 'p1-l1', phase: 1, lesson: 1,
      title: 'Welcome to Go', subtitle: 'The language that powers the modern internet',
      xpReward: 50, bossLesson: false,
      theory: [
        { type: 'section', icon: '🚀', content: 'What is Go?', color: 'green' },
        { type: 'text', content: '**Go** (also called Golang) was born at Google in 2007, created by three legendary engineers: Robert Griesemer, Rob Pike, and Ken Thompson — the same Ken Thompson who co-created Unix and the C language.' },
        { type: 'text', content: 'Google was drowning in C++ and Java code that took 45 minutes to compile. Engineers were writing complex code to solve simple problems. Go was their answer: a language that\'s **as fast as C++**, **as readable as Python**, and **built for concurrency from day one**.' },
        { type: 'callout', style: 'info', title: 'Go by the Numbers', content: 'Go powers: <strong>Docker</strong>, <strong>Kubernetes</strong>, <strong>Terraform</strong>, <strong>Prometheus</strong>, <strong>Cloudflare</strong>, <strong>Uber</strong>, <strong>Stripe</strong>, <strong>Dropbox</strong>. It\'s the backbone of modern cloud infrastructure.' },
        { type: 'section', icon: '🤔', content: 'Why Go Over C++?', color: 'cyan' },
        { type: 'text', content: 'Since you know C++, here\'s the honest comparison:' },
        { type: 'compare',
          cpp: `// C++: Header files, manual memory, complexity
#include <iostream>
#include <vector>
#include <memory>

int main() {
    auto v = std::make_unique<std::vector<int>>();
    v->push_back(42);
    std::cout << (*v)[0] << std::endl;
    return 0;
}`,
          go: `// Go: No headers, garbage collected, simple
package main

import "fmt"

func main() {
    v := []int{42}
    fmt.Println(v[0])
}` },
        { type: 'callout', style: 'gopher', title: 'The Go Philosophy', content: '"There should be only one way to do something." — Go is opinionated by design. This means every Go codebase looks similar, which makes reading others\' code dramatically easier.' },
        { type: 'section', icon: '⚡', content: 'Go\'s Superpowers', color: 'green' },
        { type: 'list', items: [
          '**Goroutines**: Launch 100,000 concurrent tasks with minimal overhead (C++ threads are expensive)',
          '**Garbage Collection**: No `delete`, no memory leaks, no use-after-free bugs',
          '**25 keywords**: The entire language. C++ has 97. Python has 35.',
          '**Compile in seconds**: A 500k-line codebase compiles in ~5 seconds',
          '**Single binary output**: `go build` → one executable, no dependencies, deploy anywhere',
          '**Built-in tooling**: formatter, linter, test runner, profiler — all included',
        ]},
        { type: 'section', icon: '📦', content: 'Your First Go Program', color: 'cyan' },
        { type: 'code', content: `package main  // Every Go file starts with a package declaration

import "fmt"  // fmt = "format" — Go's printing package

func main() {  // main() is the entry point — same as C++
    fmt.Println("Hello, Gopher! 🦫")
    // No semicolons! The compiler inserts them automatically
    // No return statement needed in main
}` },
        { type: 'terminal', title: 'bash', lines: [
          { cmd: 'go run hello.go', out: 'Hello, Gopher! 🦫' },
          { cmd: 'go build hello.go && ./hello', out: 'Hello, Gopher! 🦫' },
        ]},
        { type: 'callout', style: 'tip', title: 'Key Difference from C++', content: '`package main` and `func main()` are required in every executable Go program. There are no header files — packages are imported directly.' },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, Gopher! 🦫")\n}`,
      exercises: [
        {
          id: 'p1l1-ex1', title: 'Hello, World!',
          prompt: 'Write a Go program that prints exactly: `Hello, Gopher!`',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\t// Write your code here\n}',
          expectedOutput: 'Hello, Gopher!',
          xpReward: 25,
          hints: ['Use `fmt.Println()` to print a line', 'The string goes inside double quotes `"..."`.', 'Make sure the output matches exactly — capital H, comma, space, exclamation mark'],
        },
        {
          id: 'p1l1-ex2', title: 'Multi-line Output',
          prompt: 'Print your name on the first line and "I am a Gopher" on the second line.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\t// Print two lines\n}',
          expectedOutput: 'Alex\nI am a Gopher',
          xpReward: 25,
          hints: ['Call `fmt.Println()` twice', 'Replace "Alex" with any name — the test checks the second line', 'Each `fmt.Println()` call adds a newline automatically'],
        },
      ],
      quiz: [
        { question: 'Who created Go?', options: ['Google engineers (Griesemer, Pike, Thompson)', 'Facebook engineers', 'Amazon engineers', 'Linus Torvalds'], correct: 0, explanation: 'Go was created at Google in 2007 by Robert Griesemer, Rob Pike, and Ken Thompson.' },
        { question: 'What is the entry point function in Go?', options: ['main()', 'start()', 'run()', 'init()'], correct: 0, explanation: 'Just like C++, Go programs start at `func main()` inside `package main`.' },
        { question: 'Which of these is NOT a feature of Go?', options: ['Manual memory management', 'Garbage collection', 'Goroutines', 'Fast compilation'], correct: 0, explanation: 'Go uses garbage collection — you don\'t manually allocate or free memory. This prevents entire classes of bugs.' },
        { question: 'How many keywords does Go have?', options: ['25', '97', '35', '52'], correct: 0, explanation: 'Go has only 25 keywords. C++ has 97. This simplicity is deliberate — it makes Go fast to learn and read.' },
      ],
      commonMistakes: [
        'Forgetting `package main` — every Go file must declare its package',
        'Using `printf` instead of `fmt.Printf` — Go has no built-in print, you must import "fmt"',
        'Adding semicolons — Go\'s formatter (gofmt) removes them; let the compiler handle it',
        'Thinking `import "fmt"` is like C++ `#include` — it\'s more like a module import: the entire package becomes available, not just declarations',
      ],
    },

    /* ── Lesson 2: Variables & Constants ─────────────────────── */
    {
      id: 'p1-l2', phase: 1, lesson: 2,
      title: 'Variables & Constants', subtitle: 'How Go stores and names data',
      xpReward: 60, bossLesson: false,
      theory: [
        { type: 'section', icon: '📦', content: 'Declaring Variables', color: 'green' },
        { type: 'text', content: 'Go gives you **two ways** to declare variables. Understanding both is essential because you\'ll see both in every real Go codebase.' },
        { type: 'code', content: `// Method 1: var keyword (explicit — works anywhere)
var name string = "Alice"       // with type and value
var age  int    = 25            // integers default to int
var score float64               // zero value: 0.0 (no need to initialize!)

// Method 2: Short declaration with := (inside functions only)
city    := "London"             // Go infers the type as string
count   := 42                   // Go infers int
pi      := 3.14159              // Go infers float64
active  := true                 // Go infers bool

// Multiple assignment — Go style
x, y, z := 1, 2, 3             // x=1, y=2, z=3
a, b     := b, a                // SWAP — no temp variable needed!` },
        { type: 'section', icon: '🔮', content: 'Zero Values — Go\'s Safety Net', color: 'cyan' },
        { type: 'callout', style: 'info', title: 'The Zero Value Concept', content: 'In C++, uninitialized variables contain garbage memory. In Go, every variable has a guaranteed **zero value**. This eliminates an entire class of bugs.' },
        { type: 'code', content: `var i   int     // 0
var f   float64 // 0.0
var b   bool    // false
var s   string  // "" (empty string)
var p   *int    // nil

// This is ALWAYS safe — no garbage values
fmt.Println(i, f, b, s) // prints: 0 0 false ` },
        { type: 'memory', title: 'Variable Memory Layout', content: `Stack:
┌──────────────────────────────────┐
│  name  │ "Alice"  │ string (16B) │
│  age   │ 25       │ int    (8B)  │
│  score │ 0.0      │ float64(8B)  │
│  active│ false    │ bool   (1B)  │
└──────────────────────────────────┘
Note: In Go, local vars live on the stack.
If they escape (e.g., returned by pointer), 
the compiler moves them to the heap automatically.` },
        { type: 'section', icon: '🔒', content: 'Constants', color: 'green' },
        { type: 'code', content: `const Pi = 3.14159       // untyped numeric constant
const Version = "1.0.0"  // untyped string constant
const MaxRetries int = 3  // typed constant

// iota — Go's built-in enumerator (like C++ enum)
type Weekday int
const (
    Sunday    Weekday = iota  // 0
    Monday                    // 1
    Tuesday                   // 2
    Wednesday                 // 3
    Thursday                  // 4
    Friday                    // 5
    Saturday                  // 6
)

// iota with expressions
const (
    KB = 1 << (10 * (iota + 1))  // 1024
    MB                            // 1048576
    GB                            // 1073741824
)` },
        { type: 'compare',
          cpp: `// C++: const, constexpr, #define
#define MAX_SIZE 100  // preprocessor — no type safety
const int pi = 3.14;  // typed const
enum Weekday { Sunday, Monday, ... };

// constexpr for compile-time computation
constexpr int KB = 1 << 10;`,
          go: `// Go: const and iota
const MaxSize = 100  // typed, compile-time, safe

const (
    Sunday Weekday = iota
    Monday
    // ...auto-increments
)

// iota with bit-shifting
const (
    KB = 1 << (10 * (iota + 1))
    MB
    GB
)` },
        { type: 'callout', style: 'warning', title: 'The Blank Identifier', content: 'Go will **not compile** if you declare a variable and don\'t use it. Use `_` (blank identifier) to explicitly discard a value:\n`_, err := someFunc()` — discards the first return value.' },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// Zero values\n\tvar counter int\n\tvar greeting string\n\n\tcounter = 5\n\tgreeting = "Hello"\n\n\t// Short declaration\n\tname := "Gopher"\n\n\t// iota example\n\tconst (\n\t\tSmall = iota // 0\n\t\tMedium       // 1\n\t\tLarge        // 2\n\t)\n\n\tfmt.Println(counter, greeting, name)\n\tfmt.Println("Sizes:", Small, Medium, Large)\n}`,
      exercises: [
        {
          id: 'p1l2-ex1', title: 'Zero Values',
          prompt: 'Declare variables of type `int`, `float64`, `bool`, and `string` WITHOUT assigning values. Print them all on one line separated by spaces.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\t// Declare variables without values\n\t// Then print them\n}',
          expectedOutput: '0 0 false ',
          xpReward: 30,
          hints: ['Use `var x int` without `= value`', 'Use `fmt.Println(a, b, c, d)` to print all on one line', 'Remember: string zero value is empty string (appears as nothing in print)'],
        },
        {
          id: 'p1l2-ex2', title: 'Swap Without Temp',
          prompt: 'Declare `a := 10` and `b := 20`. Swap their values using Go\'s multiple assignment. Print `b` then `a` (the swapped values).',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\ta := 10\n\tb := 20\n\t// Swap a and b without a temp variable\n\t// Print: b then a (after swap)\n}',
          expectedOutput: '10\n20',
          xpReward: 40,
          hints: ['In Go you can do: `a, b = b, a`', 'After the swap, a will be 20 and b will be 10', 'Print b first, then a'],
        },
      ],
      quiz: [
        { question: 'What is the zero value of an `int` in Go?', options: ['0', 'null', 'undefined', '-1'], correct: 0, explanation: 'Go guarantees every type has a zero value: int→0, bool→false, string→"", pointer→nil. No garbage values!' },
        { question: 'Which declaration is ONLY valid inside a function?', options: [':= (short declaration)', 'var with type', 'const', 'All of the above'], correct: 0, explanation: '`:=` can only be used inside functions. `var` and `const` can be used at package level.' },
        { question: 'What is `iota` used for?', options: ['Auto-incrementing constants', 'Random number generation', 'Type conversion', 'Memory allocation'], correct: 0, explanation: 'iota is a constant generator that starts at 0 and increments with each constant in a const block.' },
        { question: 'What happens if you declare a variable but never use it?', options: ['Compile error', 'Runtime warning', 'Nothing happens', 'Compile warning'], correct: 0, explanation: 'Go enforces "no unused variables" at compile time. This forces cleaner code. Use `_` to discard values.' },
      ],
      commonMistakes: [
        'Using `:=` at package level — it\'s only valid inside functions, use `var` at the top level',
        'Declaring a variable and not using it — Go\'s compiler refuses to compile with unused variables',
        'Confusing `var x = 5` (inferred) with `var x int = 5` (explicit) — both are valid, both produce `int`',
        'Using `const` for values that change at runtime — consts are compile-time only',
      ],
    },

    /* ── Lesson 3: Types ──────────────────────────────────────── */
    {
      id: 'p1-l3', phase: 1, lesson: 3,
      title: 'Types in Go', subtitle: 'Strong typing, type safety, and conversions',
      xpReward: 65, bossLesson: false,
      theory: [
        { type: 'section', icon: '🔑', content: 'Basic Types', color: 'green' },
        { type: 'code', content: `// Booleans
var active bool = true

// Strings (UTF-8 encoded, immutable, value type)
var name string = "Gopher"

// Integers — choose the right size!
var a  int    = 42       // platform-dependent: 32 or 64-bit
var b  int8   = 127      // -128 to 127
var c  int16  = 32767    // -32768 to 32767
var d  int32  = 2147483647
var e  int64  = 9223372036854775807
var f  uint   = 42       // unsigned: 0 to max
var g  uint8  = 255      // also called "byte"
var h  uint32 = 4294967295

// Floating point
var x  float32 = 3.14     // 32-bit IEEE 754
var y  float64 = 3.14159  // 64-bit (use this by default)

// Complex numbers (rarely used)
var z complex128 = 2 + 3i

// Special aliases
var ch byte = 'A'    // byte = uint8 (for raw bytes)
var r  rune = '🦫'   // rune = int32 (for Unicode characters)` },
        { type: 'callout', style: 'tip', title: 'Which integer type to use?', content: 'Use <strong>int</strong> by default. Use <strong>int64</strong> when dealing with large numbers (timestamps, file sizes). Use <strong>uint8/byte</strong> for raw binary data. Use <strong>int32/rune</strong> for Unicode characters.' },
        { type: 'section', icon: '⚠️', content: 'Type Safety — No Implicit Conversions', color: 'cyan' },
        { type: 'text', content: 'This is Go\'s most important type rule: **you cannot mix types without explicit conversion**. Unlike C++, Go never silently converts between types.' },
        { type: 'compare',
          cpp: `// C++: implicit conversion (can hide bugs)
int a = 42;
double b = a;     // OK: implicit int → double
float f = 3.14;
int i = f;        // OK: implicit truncation (BUG!)

// Mixing types works
long x = a + b;  // implicit promotion`,
          go: `// Go: explicit conversion ALWAYS required
a := 42
var b float64 = float64(a) // OK: explicit cast

f := 3.14
i := int(f)    // OK: explicit truncation (you chose this)

// Mixing types is a compile error:
var x int32 = 5
var y int64 = 10
// z := x + y     // ERROR: mismatched types
z := int64(x) + y // OK: explicit cast first` },
        { type: 'section', icon: '🔤', content: 'Strings in Go', color: 'green' },
        { type: 'code', content: `// Strings are immutable byte slices (UTF-8 encoded)
s := "Hello, 世界"

// Length — BYTES not characters!
fmt.Println(len(s))     // 13 (not 9 — Chinese chars = 3 bytes each)

// Iterating by rune (Unicode characters)
for i, ch := range s {
    fmt.Printf("index %d: %c\\n", i, ch)
}

// String concatenation
first := "Go"
last  := "lang"
full  := first + last   // "Golang"

// Formatted strings (like printf)
greeting := fmt.Sprintf("Hello, %s! You are %d years old", name, age)

// Raw string literals (backticks — no escape processing)
json := \`{
    "name": "Alice",
    "age": 25
}\`` },
        { type: 'memory', title: 'String Internal Layout', content: `String header (16 bytes on 64-bit):
┌────────────┬────────────┐
│  ptr       │  len       │
│  (8 bytes) │  (8 bytes) │
└────────────┴────────────┘
      │
      ▼
Heap: [ H ][ e ][ l ][ l ][ o ] — UTF-8 bytes

"Hello, 世界" → 13 bytes (not 9 chars)
'世' = [E4][B8][96] — 3 bytes in UTF-8` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// Type conversions\n\tvar i int = 42\n\tf := float64(i)\n\tu := uint(f)\n\n\tfmt.Println(i, f, u)\n\n\t// Strings\n\ts := "Hello, 世界"\n\tfmt.Println("Length (bytes):", len(s))\n\tfmt.Println("String:", s)\n\n\t// Format string\n\tresult := fmt.Sprintf("Pi is approximately %.2f", 3.14159)\n\tfmt.Println(result)\n}`,
      exercises: [
        {
          id: 'p1l3-ex1', title: 'Type Conversion',
          prompt: 'Declare an `int` with value `100`. Convert it to `float64`, then to `uint`. Print all three values.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\ti := 100\n\t// Convert to float64\n\t// Convert float64 to uint\n\t// Print all three\n}',
          expectedOutput: '100 100 100',
          xpReward: 30,
          hints: ['Use `float64(i)` to convert', 'Use `uint(f)` to convert the float', 'Print all three: `fmt.Println(i, f, u)`'],
        },
        {
          id: 'p1l3-ex2', title: 'String Formatting',
          prompt: 'Use `fmt.Sprintf` to create the string "Go version 1.22 is awesome" and print it.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tlang := "Go"\n\tversion := 1.22\n\t// Create the formatted string and print it\n}',
          expectedOutput: 'Go version 1.22 is awesome',
          xpReward: 35,
          hints: ['Use fmt.Sprintf("...", args...)', 'Use %s for string, %.2f for float with 2 decimals', 'fmt.Println the result'],
        },
      ],
      quiz: [
        { question: 'What is the zero value of a `string` in Go?', options: ['Empty string ""', '"null"', 'nil', 'undefined'], correct: 0, explanation: 'Strings in Go have an empty string `""` as their zero value — never nil. Only pointers, interfaces, maps, slices, channels, and functions can be nil.' },
        { question: 'What does `len("Hello, 世界")` return?', options: ['13 (bytes)', '9 (characters)', '7 (ASCII chars)', '2 (words)'], correct: 0, explanation: 'len() on a string returns the NUMBER OF BYTES, not characters. Chinese characters are 3 bytes in UTF-8. Use `utf8.RuneCountInString()` for character count.' },
        { question: 'Can you add an int32 and an int64 directly?', options: ['No — compile error', 'Yes — always works', 'Yes — with a warning', 'Yes — int32 becomes int64'], correct: 0, explanation: 'Go requires explicit conversion. `int32(x) + y` works if y is int64. This prevents subtle overflow bugs.' },
        { question: 'What is a rune in Go?', options: ['An int32 representing a Unicode code point', 'A byte (uint8)', 'A special string type', 'A character pointer'], correct: 0, explanation: 'rune is an alias for int32. It represents a Unicode code point. Use rune when iterating over strings with non-ASCII characters.' },
      ],
      commonMistakes: [
        'Using `len()` on a string to count characters — it counts bytes! Use `[]rune(s)` to count Unicode characters',
        'Expecting implicit type conversion like C++ — always cast explicitly with `float64(x)`, `int(y)`, etc.',
        'Using `float32` by default — always use `float64` unless you have a specific memory constraint',
        'Comparing strings with `==` after modifying them — Go strings are immutable, `==` always compares by value',
      ],
    },

    /* ── Lesson 4: Functions ──────────────────────────────────── */
    {
      id: 'p1-l4', phase: 1, lesson: 4,
      title: 'Functions', subtitle: 'First-class citizens, multiple returns, and variadic functions',
      xpReward: 75, bossLesson: false,
      theory: [
        { type: 'section', icon: '📞', content: 'Declaring Functions', color: 'green' },
        { type: 'code', content: `// Basic function
func greet(name string) string {
    return "Hello, " + name + "!"
}

// Multiple parameters of same type — shorthand
func add(a, b int) int {
    return a + b
}

// No return value
func printLine(text string) {
    fmt.Println(text)
    // no return statement needed
}` },
        { type: 'section', icon: '🎯', content: 'Multiple Return Values — Go\'s Killer Feature', color: 'cyan' },
        { type: 'text', content: 'This is one of Go\'s most powerful features. Functions can return **multiple values** — no need for output parameters or exceptions like in C++.' },
        { type: 'compare',
          cpp: `// C++: use output params or exceptions
bool divide(int a, int b, double& result) {
    if (b == 0) return false;
    result = (double)a / b;
    return true;
}

double result;
if (divide(10, 2, result)) {
    cout << result; // 5.0
}`,
          go: `// Go: return multiple values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}

result, err := divide(10, 2)
if err != nil {
    fmt.Println("Error:", err)
    return
}
fmt.Println(result) // 5.0` },
        { type: 'code', content: `// Named return values (self-documenting)
func minMax(arr []int) (min, max int) {
    min, max = arr[0], arr[0]
    for _, v := range arr {
        if v < min { min = v }
        if v > max { max = v }
    }
    return  // "naked return" — returns named values
}

// Variadic functions (like printf)
func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

// Usage:
fmt.Println(sum(1, 2, 3))       // 6
fmt.Println(sum(1, 2, 3, 4, 5)) // 15

// Spread a slice into variadic args
nums := []int{1, 2, 3}
fmt.Println(sum(nums...)) // 6` },
        { type: 'section', icon: '🎭', content: 'Functions as Values', color: 'green' },
        { type: 'code', content: `// Functions are first-class values in Go
add := func(a, b int) int { return a + b }
result := add(3, 4) // 7

// Pass functions as parameters
func apply(f func(int, int) int, a, b int) int {
    return f(a, b)
}
fmt.Println(apply(add, 5, 3)) // 8

// Closures — functions capturing their environment
func counter() func() int {
    count := 0
    return func() int {
        count++
        return count
    }
}
c := counter()
fmt.Println(c(), c(), c()) // 1 2 3` },
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n\t"errors"\n)\n\nfunc divide(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New("division by zero")\n\t}\n\treturn a / b, nil\n}\n\nfunc sum(nums ...int) int {\n\ttotal := 0\n\tfor _, n := range nums {\n\t\ttotal += n\n\t}\n\treturn total\n}\n\nfunc main() {\n\tresult, err := divide(10, 3)\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t\treturn\n\t}\n\tfmt.Printf("10 / 3 = %.2f\\n", result)\n\n\tfmt.Println("Sum:", sum(1, 2, 3, 4, 5))\n}`,
      exercises: [
        {
          id: 'p1l4-ex1', title: 'Function with Multiple Returns',
          prompt: 'Write a function `minMax(a, b, c int) (int, int)` that returns the minimum and maximum of three integers. In main, call it with 5, 2, 8 and print the min then max.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc minMax(a, b, c int) (int, int) {\n\t// Return min, max\n}\n\nfunc main() {\n\tmin, max := minMax(5, 2, 8)\n\tfmt.Println(min)\n\tfmt.Println(max)\n}',
          expectedOutput: '2\n8',
          xpReward: 50,
          hints: ['Compare all three values to find the smallest', 'Use if statements: `if a < b && a < c { min = a }`', 'Return two values: `return min, max`'],
        },
      ],
      quiz: [
        { question: 'What is the idiomatic way to handle errors in Go functions?', options: ['Return error as the last return value', 'Use try/catch', 'Use exceptions', 'Use global error variable'], correct: 0, explanation: 'Go functions return errors explicitly as the last value. Callers check `if err != nil`. This forces explicit error handling.' },
        { question: 'How do you pass a slice to a variadic function?', options: ['Using `slice...` (spread operator)', 'Just pass the slice directly', 'Convert to array first', 'Cannot pass slices to variadic functions'], correct: 0, explanation: 'Use `...` after the slice to "spread" it into individual variadic arguments: `sum(nums...)`' },
        { question: 'What is a closure?', options: ['A function that captures variables from its surrounding scope', 'A function with no return value', 'A function that closes a file', 'A private function'], correct: 0, explanation: 'A closure is a function value that references variables from outside its body. The function can access and modify those variables.' },
        { question: 'What is a "naked return"?', options: ['A return statement with no values, returning named return values', 'A return with nil', 'A panic/recover return', 'A return from goroutine'], correct: 0, explanation: 'In functions with named return values, a bare `return` statement returns those named values. Use sparingly — they reduce readability in long functions.' },
      ],
      commonMistakes: [
        'Ignoring the error return value — always check `err != nil` or use `_` explicitly if you intentionally ignore it',
        'Using naked returns in long functions — they hurt readability; only use them in very short functions',
        'Forgetting that variadic params `...int` creates a `[]int` inside the function — you can use `len()`, `range`, etc.',
        'Not handling the case where a variadic function is called with 0 arguments — always guard with `if len(nums) == 0`',
      ],
    },

    /* ── Lesson 5: Packages & Imports ────────────────────────── */
    {
      id: 'p1-l5', phase: 1, lesson: 5,
      title: 'Packages & Imports', subtitle: 'Go\'s module system and standard library',
      xpReward: 70, bossLesson: false,
      theory: [
        { type: 'section', icon: '📦', content: 'The Package System', color: 'green' },
        { type: 'text', content: 'Every Go file belongs to a package. Packages are Go\'s unit of code organization — they replace C++ headers and namespaces.' },
        { type: 'code', content: `// File: math/calculator.go
package math  // package name — matches directory name by convention

// Exported function (uppercase first letter)
func Add(a, b int) int {
    return a + b
}

// Unexported function (lowercase — package-private)
func helper(x int) int {
    return x * 2
}

// Exported type
type Calculator struct {
    History []string
}` },
        { type: 'callout', style: 'info', title: 'Export Rule', content: 'In Go, <strong>capitalization IS the access modifier</strong>. Uppercase = exported (public). Lowercase = unexported (package-private). No `public`, `private`, `protected` keywords.' },
        { type: 'section', icon: '🔌', content: 'Importing Packages', color: 'cyan' },
        { type: 'code', content: `// Single import
import "fmt"

// Multiple imports (preferred style)
import (
    "fmt"
    "math"
    "strings"
    "time"
    "os"
)

// Import with alias
import (
    f "fmt"                    // f.Println(...)
    m "math"                   // m.Sqrt(...)
    _ "database/sql/driver"    // blank import (side effects only)
)

// Using packages
fmt.Println(math.Sqrt(16))           // 4
fmt.Println(strings.ToUpper("go"))   // GO
fmt.Println(time.Now().Unix())       // Unix timestamp` },
        { type: 'section', icon: '📚', content: 'The Standard Library', color: 'green' },
        { type: 'list', items: [
          '**fmt** — printing, formatting (Printf, Scanf, Sprintf, Errorf)',
          '**os** — OS interaction (files, env vars, exit, args)',
          '**io** — input/output interfaces (Reader, Writer)',
          '**strings** — string manipulation (Contains, Split, Join, TrimSpace)',
          '**strconv** — string ↔ number conversions (Atoi, Itoa, ParseFloat)',
          '**math** — math functions (Sqrt, Abs, Floor, Ceil, Round)',
          '**time** — time and duration (Now, Since, Sleep, Format)',
          '**errors** — error creation (New, Is, As)',
          '**sync** — synchronization (Mutex, WaitGroup, Once)',
          '**net/http** — HTTP client and server',
          '**encoding/json** — JSON encoding/decoding',
          '**sort** — sorting slices and custom types',
        ]},
        { type: 'terminal', title: 'bash', lines: [
          { cmd: 'go doc fmt.Println', out: 'func Println(a ...any) (n int, err error)' },
          { cmd: 'go doc strings', out: 'Package strings implements simple functions to manipulate UTF-8 encoded strings.' },
        ]},
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n\t"math"\n\t"strings"\n\t"time"\n)\n\nfunc main() {\n\t// math package\n\tfmt.Printf("Sqrt(144) = %.0f\\n", math.Sqrt(144))\n\tfmt.Printf("Pi = %.4f\\n", math.Pi)\n\n\t// strings package\n\ts := "  Hello, Go!  "\n\tfmt.Println(strings.TrimSpace(s))\n\tfmt.Println(strings.ToUpper(s))\n\tfmt.Println(strings.Contains(s, "Go"))\n\n\t// time package\n\tnow := time.Now()\n\tfmt.Println(now.Format("2006-01-02"))\n}`,
      exercises: [
        {
          id: 'p1l5-ex1', title: 'Standard Library Explorer',
          prompt: 'Import `strings` and `fmt`. Print "hello world" reversed as "dlrow olleh" using `strings` (hint: use `strings.NewReplacer` or split/join). Actually, print the string in ALL CAPS using `strings.ToUpper`.',
          startCode: 'package main\n\nimport (\n\t"fmt"\n\t"strings"\n)\n\nfunc main() {\n\ts := "hello world"\n\t// Print s in all caps\n}',
          expectedOutput: 'HELLO WORLD',
          xpReward: 30,
          hints: ['Use `strings.ToUpper(s)` to convert to uppercase', 'Then `fmt.Println()` the result'],
        },
      ],
      quiz: [
        { question: 'How does Go determine if a function is exported?', options: ['Uppercase first letter', 'The `export` keyword', 'The `public` keyword', 'A special comment'], correct: 0, explanation: 'In Go, any identifier (function, type, variable) that starts with an uppercase letter is automatically exported and accessible from other packages.' },
        { question: 'What does a blank import `import _ "pkg"` do?', options: ['Runs the package\'s init() function only', 'Imports all functions', 'Does nothing', 'Imports only exported names'], correct: 0, explanation: 'A blank import runs the package\'s `init()` function but doesn\'t expose any names. Used for side effects like database driver registration.' },
        { question: 'What is the convention for package names?', options: ['Lowercase, single word, matches directory name', 'PascalCase like types', 'UPPERCASE', 'snake_case'], correct: 0, explanation: 'Go convention: package names are lowercase, single words. The package name should match the directory name. Example: package `http` lives in the `net/http` directory.' },
        { question: 'What does `go doc fmt.Println` do?', options: ['Shows the documentation for fmt.Println', 'Generates documentation', 'Compiles fmt package', 'Formats fmt package'], correct: 0, explanation: '`go doc` is Go\'s built-in documentation tool. It reads doc comments from source code and displays them.' },
      ],
      commonMistakes: [
        'Naming packages with uppercase — package names must be lowercase',
        'Importing a package and not using it — Go refuses to compile with unused imports',
        'Confusing the package name with the import path — `import "net/http"` gives you `http.Get()`, not `net.Get()`',
        'Using relative imports — Go uses module paths, not relative file paths (except in some test scenarios)',
      ],
    },

    /* ── Lesson 6: Pointers ───────────────────────────────────── */
    {
      id: 'p1-l6', phase: 1, lesson: 6,
      title: 'Pointers', subtitle: 'References without the danger — Go\'s safe pointer model',
      xpReward: 85, bossLesson: false,
      theory: [
        { type: 'section', icon: '👆', content: 'Pointers in Go', color: 'green' },
        { type: 'text', content: 'Pointers in Go work similarly to C++, but with key safety improvements: **no pointer arithmetic**, **no dangling pointers** (GC handles lifetime), and **no need to manually free memory**.' },
        { type: 'compare',
          cpp: `// C++: raw pointers, manual management
int* p = new int(42);
*p = 100;           // dereference
cout << *p;         // 100
delete p;           // MUST free, or memory leak!
p = nullptr;        // good practice

// Pointer arithmetic (dangerous)
int arr[5] = {1,2,3,4,5};
int* q = arr;
q++;  // moves to next element — Go disallows this`,
          go: `// Go: safe pointers, GC manages memory
x := 42
p := &x     // & = address-of operator
*p = 100    // * = dereference operator
fmt.Println(*p) // 100
fmt.Println(x)  // 100 — same memory!

// new() allocates and returns a pointer
p2 := new(int)  // *int, value = 0
*p2 = 77
// No delete! GC collects when no references` },
        { type: 'memory', title: 'Pointer Memory Diagram', content: `Stack:
┌──────────┬──────────────┐
│  x  = 42 │ addr: 0xc000 │  ← x lives here
│  p       │ → 0xc000     │  ← p holds x's address
└──────────┴──────────────┘

*p = 100 changes the value AT 0xc000:
┌──────────┬──────────────┐
│  x  = 100│ addr: 0xc000 │  ← x is now 100
│  p       │ → 0xc000     │  ← p still points to x
└──────────┴──────────────┘` },
        { type: 'section', icon: '🔄', content: 'Why Pointers Matter', color: 'cyan' },
        { type: 'code', content: `// Problem: Go passes values by copy
func doubleWrong(n int) {
    n *= 2  // only modifies the local copy!
}

// Solution: pass a pointer to modify the original
func doubleCorrect(n *int) {
    *n *= 2  // modifies the value at the pointer's address
}

x := 5
doubleWrong(x)
fmt.Println(x)   // 5 — unchanged!

doubleCorrect(&x) // pass address of x
fmt.Println(x)   // 10 — modified!` },
        { type: 'callout', style: 'tip', title: 'When to use pointers', content: '1. When you need to <strong>modify</strong> a value in a function\n2. When a struct is large (avoids copying)\n3. For optional values (pointer can be nil = "no value")\n4. For method receivers that modify struct state' },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc increment(n *int) {\n\t*n++\n}\n\nfunc main() {\n\tx := 10\n\tfmt.Println("Before:", x) // 10\n\tincrement(&x)\n\tfmt.Println("After:", x)  // 11\n\n\t// Pointer to a new int\n\tp := new(int)\n\t*p = 42\n\tfmt.Println("Pointer value:", *p) // 42\n\n\t// nil pointer\n\tvar nilPtr *int\n\tfmt.Println("Nil pointer:", nilPtr) // <nil>\n}`,
      exercises: [
        {
          id: 'p1l6-ex1', title: 'Pointer Modifier',
          prompt: 'Write a function `triple(n *int)` that multiplies the value at the pointer by 3. In main, declare `x := 7`, call `triple(&x)`, and print x.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc triple(n *int) {\n\t// Multiply the value at n by 3\n}\n\nfunc main() {\n\tx := 7\n\ttriple(&x)\n\tfmt.Println(x)\n}',
          expectedOutput: '21',
          xpReward: 45,
          hints: ['Use `*n` to access the value at the pointer', 'Multiply: `*n = *n * 3` or `*n *= 3`'],
        },
      ],
      quiz: [
        { question: 'What does `&x` mean in Go?', options: ['The memory address of x', 'Logical AND with x', 'A reference to x', 'The value at address x'], correct: 0, explanation: '`&` is the address-of operator. `&x` gives you a pointer to x — the memory address where x is stored.' },
        { question: 'What does `*p` mean when p is a pointer?', options: ['The value stored at the address p points to', 'p multiplied by something', 'A wildcard pointer', 'A nil check'], correct: 0, explanation: '`*p` dereferences the pointer — it gives you the value stored at the address p points to. This is identical to C++.' },
        { question: 'What is the zero value of a pointer?', options: ['nil', '0', 'empty', 'undefined'], correct: 0, explanation: 'Uninitialized pointers in Go are `nil`. Dereferencing a nil pointer causes a runtime panic. Always check `if ptr != nil` before dereferencing.' },
        { question: 'What is the difference between `new(T)` and `make(T)`?', options: ['new allocates and returns *T (zeroed); make creates slices/maps/channels', 'They are identical', 'make allocates, new initializes', 'new is for primitives, make is for structs'], correct: 0, explanation: '`new(T)` allocates a zeroed T and returns a *T. `make(T, ...)` is only for slices, maps, and channels — it initializes the internal data structures.' },
      ],
      commonMistakes: [
        'Dereferencing a nil pointer — always check `if ptr != nil` first or you\'ll get a runtime panic',
        'Forgetting to use `&` when calling a function that expects a pointer: `double(x)` vs `double(&x)`',
        'Thinking Go has pointer arithmetic — it doesn\'t. `p++` on a pointer is a compile error in Go',
        'Using pointers unnecessarily for small values — an `int` or `bool` is cheaper to copy than to pointer-chase',
      ],
    },

    /* ── Lessons 7-18: Slices through Context ─────────────────── */
    {
      id: 'p1-l7', phase: 1, lesson: 7,
      title: 'Arrays', subtitle: 'Fixed-size sequences and their limitations',
      xpReward: 60, bossLesson: false,
      theory: [
        { type: 'section', icon: '📋', content: 'Arrays in Go', color: 'green' },
        { type: 'text', content: 'Arrays in Go are **fixed-size** and **value types** — unlike C++ arrays which decay to pointers. This means assigning an array copies all elements.' },
        { type: 'code', content: `// Declaration — size is part of the type!
var a [5]int                      // [0 0 0 0 0]
b := [5]int{1, 2, 3, 4, 5}       // [1 2 3 4 5]
c := [...]int{10, 20, 30}         // [3]int — compiler counts
matrix := [3][3]int{{1,2,3},{4,5,6},{7,8,9}}

// Access and modify
b[0] = 100
fmt.Println(b[0], b[len(b)-1])   // 100 5

// Iterate
for i, v := range b {
    fmt.Printf("b[%d] = %d\\n", i, v)
}

// Arrays are VALUE types — copies on assignment!
x := [3]int{1, 2, 3}
y := x          // full copy
y[0] = 99
fmt.Println(x[0]) // 1 — x unchanged!
fmt.Println(y[0]) // 99` },
        { type: 'callout', style: 'warning', title: 'Arrays are rarely used directly', content: 'In production Go code, you\'ll almost always use <strong>slices</strong> instead of arrays. Arrays are mostly used as the backing storage for slices.' },
        { type: 'compare', cpp: `// C++: arrays decay to pointers
int arr[5] = {1, 2, 3, 4, 5};
int* p = arr;  // decay to pointer
// size info is LOST

// std::array preserves size
#include <array>
std::array<int, 5> a = {1, 2, 3, 4, 5};
size_t n = a.size(); // 5`, go: `// Go: [5]int is a full value type
a := [5]int{1, 2, 3, 4, 5}
n := len(a) // 5 — always known

// [5]int and [6]int are DIFFERENT types
// You cannot assign one to the other` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// Array of 5 integers\n\ta := [5]int{10, 20, 30, 40, 50}\n\n\t// Sum all elements\n\tsum := 0\n\tfor _, v := range a {\n\t\tsum += v\n\t}\n\tfmt.Println("Sum:", sum)\n\n\t// 2D array\n\tmatrix := [2][3]int{{1, 2, 3}, {4, 5, 6}}\n\tfor _, row := range matrix {\n\t\tfmt.Println(row)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l7-ex1', title: 'Array Sum',
          prompt: 'Create an array of 5 integers: [3, 1, 4, 1, 5]. Calculate and print their sum.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\ta := [5]int{3, 1, 4, 1, 5}\n\t// Calculate sum\n\t// Print the sum\n}',
          expectedOutput: '14',
          xpReward: 30,
          hints: ['Use a for/range loop: `for _, v := range a`', 'Accumulate into a sum variable', 'fmt.Println(sum)'],
        },
      ],
      quiz: [
        { question: 'What makes [5]int and [6]int different in Go?', options: ['They are completely different types', 'Only the capacity differs', 'They are the same type', 'Only the length tag differs'], correct: 0, explanation: 'In Go, the size is part of the array\'s type. [5]int and [6]int are completely incompatible types and cannot be assigned to each other.' },
        { question: 'What happens when you assign one array to another in Go?', options: ['A full copy is made', 'They share the same memory', 'Only the pointer is copied', 'A compile error occurs'], correct: 0, explanation: 'Arrays in Go are value types. Assigning `y := x` creates a complete copy of all elements. Modifying y does not affect x.' },
        { question: 'What does `[...]int{1,2,3}` do?', options: ['Creates a [3]int with compiler-counted length', 'Creates a slice', 'Creates an unbounded array', 'Syntax error'], correct: 0, explanation: '`[...]` tells the compiler to count the elements and set the size automatically. `[...]int{1,2,3}` becomes `[3]int{1,2,3}`.' },
        { question: 'How do you get the length of an array?', options: ['len(a)', 'a.size()', 'a.length', 'sizeof(a)'], correct: 0, explanation: '`len(a)` returns the number of elements in an array (and also works on slices, strings, and maps).' },
      ],
      commonMistakes: ['Using arrays when you need dynamic sizing — use slices instead', 'Forgetting that arrays are value types — passing to functions copies the entire array (use slices or pointers for efficiency)'],
    },

    {
      id: 'p1-l8', phase: 1, lesson: 8,
      title: 'Slices', subtitle: 'The workhorse of Go — dynamic, flexible arrays',
      xpReward: 100, bossLesson: false,
      theory: [
        { type: 'section', icon: '🍕', content: 'Slices — Go\'s Dynamic Array', color: 'green' },
        { type: 'text', content: 'Slices are **the most important data structure in Go**. Every real Go program uses slices constantly. A slice is a reference to a portion of an underlying array.' },
        { type: 'code', content: `// Creating slices
s1 := []int{1, 2, 3, 4, 5}   // slice literal
s2 := make([]int, 5)           // make(type, len) — all zeros
s3 := make([]int, 3, 10)       // make(type, len, cap)

// Slicing (like Python slicing)
a := []int{0, 1, 2, 3, 4, 5, 6, 7}
s4 := a[2:5]   // [2 3 4] — indices 2,3,4
s5 := a[:3]    // [0 1 2] — from start
s6 := a[4:]    // [4 5 6 7] — to end
s7 := a[:]     // full slice

// append — THE key slice operation
s := []int{1, 2, 3}
s = append(s, 4)          // [1 2 3 4]
s = append(s, 5, 6, 7)   // [1 2 3 4 5 6 7]
s = append(s, s...)       // double it!` },
        { type: 'memory', title: 'Slice Internal Structure', content: `A slice has 3 fields (24 bytes on 64-bit):
┌──────────┬──────────┬──────────┐
│  ptr     │  len     │  cap     │
│ (8 bytes)│ (8 bytes)│ (8 bytes)│
└──────────┴──────────┴──────────┘
      │
      ▼ Points to underlying array:
[  1 ][  2 ][  3 ][  4 ][  5 ][  _ ][  _ ][  _ ]
  0     1     2     3     4     5     6     7
 ▲─────────────────────────────▲─────────────────▲
 ptr                         len=5             cap=8

When cap is exceeded, append allocates a new array (2x size)` },
        { type: 'callout', style: 'warning', title: 'Slices Share Underlying Arrays!', content: 'When you slice a slice, both share the same backing array. Modifying one WILL affect the other. Use `copy()` to make a true independent copy.' },
        { type: 'code', content: `// copy() — make a true independent copy
src := []int{1, 2, 3, 4, 5}
dst := make([]int, len(src))
n   := copy(dst, src)          // n = number of elements copied
dst[0] = 99
fmt.Println(src[0]) // 1 — unaffected
fmt.Println(dst[0]) // 99

// nil slice vs empty slice
var nilSlice []int          // nil — no underlying array
emptySlice := []int{}       // empty — underlying array exists
emptySlice2 := make([]int, 0)

fmt.Println(nilSlice == nil)    // true
fmt.Println(emptySlice == nil)  // false
fmt.Println(len(nilSlice))      // 0 — safe to append to nil slice!` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// Build a slice dynamically\n\tnums := []int{}\n\tfor i := 1; i <= 5; i++ {\n\t\tnums = append(nums, i*i)\n\t}\n\tfmt.Println("Squares:", nums)\n\n\t// Slice of a slice\n\tmid := nums[1:4]\n\tfmt.Println("Middle:", mid)\n\n\t// copy\n\tcopy2 := make([]int, len(nums))\n\tcopy(copy2, nums)\n\tcopy2[0] = 999\n\tfmt.Println("Original:", nums[0])  // unchanged\n\tfmt.Println("Copy:", copy2[0])      // 999\n}`,
      exercises: [
        {
          id: 'p1l8-ex1', title: 'Dynamic Slice Builder',
          prompt: 'Start with an empty slice. Append only even numbers from 1 to 10. Print the resulting slice.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tevens := []int{}\n\t// Append even numbers 2,4,6,8,10\n\tfmt.Println(evens)\n}',
          expectedOutput: '[2 4 6 8 10]',
          xpReward: 50,
          hints: ['Use a for loop: `for i := 1; i <= 10; i++`', 'Check if i is even: `if i%2 == 0`', 'Use `append(evens, i)` to add to the slice'],
        },
      ],
      quiz: [
        { question: 'What are the three components of a slice?', options: ['Pointer, length, capacity', 'Pointer, length, type', 'Start, end, step', 'Data, size, growthFactor'], correct: 0, explanation: 'A slice header contains: (1) a pointer to the underlying array, (2) the length (current elements), (3) the capacity (total space before reallocation).' },
        { question: 'What does `append` do when capacity is exceeded?', options: ['Allocates a new larger array and copies elements', 'Returns an error', 'Overwrites the first element', 'Panics'], correct: 0, explanation: 'When append needs more space than available capacity, it allocates a new array (typically 2x the old capacity), copies all elements, and updates the slice header.' },
        { question: 'What is the difference between nil slice and empty slice?', options: ['nil has no backing array; empty has a zero-length array', 'They are identical', 'nil panics on append; empty doesn\'t', 'nil has length -1'], correct: 0, explanation: 'Nil slices (`var s []int`) have no backing array. Empty slices (`s := []int{}`) have a backing array of length 0. Both have len=0. Both are safe to append to. Use nil for "not initialized" semantics.' },
        { question: 'How do you make a completely independent copy of a slice?', options: ['make + copy()', 'Just assign: y := x', 'y := x[:]', 'y := &x'], correct: 0, explanation: 'Assignment `y := x` makes both point to the same backing array. Use `make([]int, len(x))` then `copy(dest, src)` to get a truly independent copy.' },
      ],
      commonMistakes: [
        '`s = append(s, val)` — always reassign append\'s result; the original slice header may be stale after reallocation',
        'Modifying a sub-slice and expecting the original to be unchanged — they share the same backing array',
        'Checking `if s == nil` when you mean "is empty" — use `len(s) == 0` instead',
        'Forgetting that `len()` returns the current elements and `cap()` returns total space',
      ],
    },

    /* Lessons 9-17 abbreviated for brevity — full content follows same pattern */
    {
      id: 'p1-l9', phase: 1, lesson: 9,
      title: 'Maps', subtitle: 'Key-value stores — Go\'s built-in hash map',
      xpReward: 85, bossLesson: false,
      theory: [
        { type: 'section', icon: '🗺️', content: 'Maps in Go', color: 'green' },
        { type: 'text', content: 'A map is Go\'s built-in hash map (like `std::unordered_map` in C++). Maps provide **O(1) average** lookup, insert, and delete.' },
        { type: 'code', content: `// Creating maps
m := map[string]int{          // map literal
    "Alice": 90,
    "Bob":   85,
    "Carol": 92,
}
m2 := make(map[string]int)   // empty map — MUST use make!

// CRUD operations
m["Dave"] = 78               // create / update
score := m["Alice"]          // read: 90
delete(m, "Bob")             // delete

// Check if key exists — the "comma-ok" idiom
val, ok := m["Alice"]
if ok {
    fmt.Println("Found:", val)
} else {
    fmt.Println("Not found")
}

// Iterating (random order — maps are NOT ordered)
for key, val := range m {
    fmt.Printf("%s: %d\\n", key, val)
}

// Length
fmt.Println(len(m)) // 2` },
        { type: 'callout', style: 'warning', title: 'Never use a nil map for writing', content: 'Reading from a nil map returns zero value (safe). Writing to a nil map PANICS. Always use `make(map[K]V)` or a map literal before writing.' },
        { type: 'compare', cpp: `#include <unordered_map>
unordered_map<string,int> m;
m["Alice"] = 90;
auto it = m.find("Alice");
if (it != m.end()) {
    cout << it->second;
}`, go: `m := make(map[string]int)
m["Alice"] = 90
val, ok := m["Alice"]
if ok {
    fmt.Println(val)
}` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// Word frequency counter\n\twords := []string{"go", "is", "great", "go", "is", "fast", "go"}\n\tfreq := make(map[string]int)\n\n\tfor _, w := range words {\n\t\tfreq[w]++\n\t}\n\n\tfor word, count := range freq {\n\t\tfmt.Printf("%s: %d\\n", word, count)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l9-ex1', title: 'Phone Book',
          prompt: 'Create a map of string→string (name→phone). Add: "Alice"→"555-1234", "Bob"→"555-5678". Look up "Alice" and print her number. If not found, print "not found".',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tphonebook := map[string]string{\n\t\t"Alice": "555-1234",\n\t\t"Bob":   "555-5678",\n\t}\n\t// Look up Alice and print\n}',
          expectedOutput: '555-1234',
          xpReward: 40,
          hints: ['Use the comma-ok idiom: `num, ok := phonebook["Alice"]`', 'Check ok before printing'],
        },
      ],
      quiz: [
        { question: 'What is the "comma-ok" idiom for maps?', options: ['`val, ok := m[key]` — ok is true if key exists', '`ok, val := m[key]` — ok is error', '`val := m[key]; val != nil`', '`m.Get(key, &ok)`'], correct: 0, explanation: '`val, ok := m[key]` is Go\'s idiomatic way to check if a key exists. `ok` is true if found. Without ok, you get the zero value for missing keys — which can hide bugs.' },
        { question: 'What is the order of iteration over a map?', options: ['Random — maps have no guaranteed order', 'Insertion order', 'Alphabetical by key', 'Numerical by value'], correct: 0, explanation: 'Map iteration order in Go is intentionally randomized. Go even randomizes it between runs to prevent code from accidentally depending on a specific order.' },
        { question: 'What happens when you write to a nil map?', options: ['Runtime panic', 'Silently ignored', 'Zero value returned', 'Compile error'], correct: 0, explanation: 'Writing to a nil map causes a runtime panic: "assignment to entry in nil map". Always initialize with make() or a map literal.' },
        { question: 'What does `delete(m, "key")` do if the key doesn\'t exist?', options: ['Nothing — it\'s a no-op', 'Panics', 'Returns false', 'Returns an error'], correct: 0, explanation: '`delete` is safe to call on a non-existent key — it simply does nothing. No panic, no error.' },
      ],
      commonMistakes: ['Writing to a nil map without make()', 'Relying on map iteration order', 'Not using the comma-ok idiom when missing keys matter', 'Not considering concurrency — maps are not goroutine-safe; use sync.Map or Mutex'],
    },

    {
      id: 'p1-l10', phase: 1, lesson: 10,
      title: 'Structs', subtitle: 'Custom types — Go\'s answer to classes',
      xpReward: 90, bossLesson: false,
      theory: [
        { type: 'section', icon: '🏗️', content: 'Structs in Go', color: 'green' },
        { type: 'text', content: 'Go does not have classes. Instead it has **structs** — custom data types that group related fields. This is Go\'s primary mechanism for defining your own types.' },
        { type: 'code', content: `// Define a struct type
type Person struct {
    Name string
    Age  int
    Email string
}

// Creating instances
p1 := Person{Name: "Alice", Age: 30, Email: "alice@example.com"}
p2 := Person{"Bob", 25, "bob@example.com"}  // positional (avoid this)
p3 := Person{}  // zero value: {"", 0, ""}
p4 := &Person{Name: "Carol", Age: 28}       // pointer to struct

// Accessing fields
fmt.Println(p1.Name)   // Alice
p1.Age = 31            // modify field

// Pointer to struct — same dot syntax
p4.Age = 29            // automatic dereference: (*p4).Age = 29` },
        { type: 'section', icon: '🔗', content: 'Struct Embedding', color: 'cyan' },
        { type: 'text', content: 'Go uses **embedding** instead of inheritance. An embedded struct\'s fields and methods are promoted to the outer struct — this is **composition over inheritance**.' },
        { type: 'code', content: `type Address struct {
    Street string
    City   string
    Country string
}

type Employee struct {
    Person          // embedded — no field name!
    Address         // embedded
    Salary float64
    Department string
}

// Access promoted fields directly
e := Employee{
    Person:  Person{Name: "Dave", Age: 32},
    Address: Address{City: "London", Country: "UK"},
    Salary:  85000,
}
fmt.Println(e.Name)    // "Dave" — promoted from Person
fmt.Println(e.City)    // "London" — promoted from Address
fmt.Println(e.Salary)  // 85000` },
        { type: 'section', icon: '🏷️', content: 'Struct Tags', color: 'green' },
        { type: 'code', content: `// Tags add metadata (used by encoding/json, databases, validation)
type User struct {
    ID       int    \`json:"id" db:"user_id"\`
    Username string \`json:"username" validate:"required,min=3"\`
    Password string \`json:"-"\`   // "-" = exclude from JSON
    Email    string \`json:"email,omitempty"\`  // omit if empty
}` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\ntype Rectangle struct {\n\tWidth  float64\n\tHeight float64\n}\n\nfunc (r Rectangle) Area() float64 {\n\treturn r.Width * r.Height\n}\n\nfunc (r Rectangle) Perimeter() float64 {\n\treturn 2 * (r.Width + r.Height)\n}\n\nfunc main() {\n\trect := Rectangle{Width: 10, Height: 5}\n\tfmt.Printf("Area: %.1f\\n", rect.Area())\n\tfmt.Printf("Perimeter: %.1f\\n", rect.Perimeter())\n}`,
      exercises: [
        {
          id: 'p1l10-ex1', title: 'Build a Point Struct',
          prompt: 'Define a struct `Point` with `X` and `Y` float64 fields. Create a point at (3, 4). Write a function `distance(p Point) float64` that returns the distance from the origin using `math.Sqrt(p.X*p.X + p.Y*p.Y)`. Print the distance.',
          startCode: 'package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\n// Define Point struct\n\n// Define distance function\n\nfunc main() {\n\tp := Point{X: 3, Y: 4}\n\tfmt.Printf("%.1f\\n", distance(p))\n}',
          expectedOutput: '5.0',
          xpReward: 60,
          hints: ['`type Point struct { X, Y float64 }`', '`func distance(p Point) float64 { return math.Sqrt(p.X*p.X + p.Y*p.Y) }`', 'Pythagorean theorem: √(3²+4²) = √25 = 5'],
        },
      ],
      quiz: [
        { question: 'How does Go achieve code reuse instead of inheritance?', options: ['Struct embedding (composition)', 'Class inheritance', 'Mixins', 'Multiple inheritance'], correct: 0, explanation: 'Go uses composition via struct embedding. An embedded type\'s methods and fields are "promoted" to the outer struct, achieving code reuse without inheritance hierarchies.' },
        { question: 'What is a struct tag?', options: ['Metadata added to struct fields as string literals', 'A label for the struct type', 'A compiler directive', 'A test annotation'], correct: 0, explanation: 'Struct tags are string literals after field declarations, wrapped in backticks. They\'re used by packages like encoding/json, gorm, and validators to customize behavior.' },
        { question: 'What is the zero value of a struct?', options: ['All fields set to their respective zero values', 'nil', 'An empty struct{}', 'Compilation error'], correct: 0, explanation: 'The zero value of a struct has all fields set to their type\'s zero value. `var p Person` gives `Person{Name:"", Age:0, Email:""}`.' },
        { question: 'When accessing fields through a pointer, do you need `(*p).field`?', options: ['No — Go automatically dereferences with just `p.field`', 'Yes — always use (*p)', 'Only for non-primitive fields', 'Only for exported fields'], correct: 0, explanation: 'Go automatically dereferences struct pointers. `p.Name` is syntactic sugar for `(*p).Name`. This makes pointer and value usage look identical.' },
      ],
      commonMistakes: ['Copying large structs when a pointer would be more efficient', 'Using struct literals without field names — breaks when fields are added', 'Forgetting that struct copy is deep for primitive fields but shallow for pointer/slice/map fields'],
    },

    {
      id: 'p1-l11', phase: 1, lesson: 11,
      title: 'Methods', subtitle: 'Attaching behavior to types',
      xpReward: 80, bossLesson: false,
      theory: [
        { type: 'section', icon: '🔧', content: 'Methods in Go', color: 'green' },
        { type: 'text', content: 'Methods are **functions with a receiver**. The receiver is a special parameter that binds the function to a type — like `this` in C++, but explicit.' },
        { type: 'code', content: `type Circle struct {
    Radius float64
}

// Value receiver — works on a COPY
func (c Circle) Area() float64 {
    return math.Pi * c.Radius * c.Radius
}

// Pointer receiver — can MODIFY the original
func (c *Circle) Scale(factor float64) {
    c.Radius *= factor  // modifies the actual circle
}

c := Circle{Radius: 5}
fmt.Println(c.Area())  // 78.53...
c.Scale(2)             // Go auto-takes address: (&c).Scale(2)
fmt.Println(c.Radius)  // 10` },
        { type: 'callout', style: 'tip', title: 'Pointer vs Value Receiver — The Rule', content: '<strong>Use pointer receiver when:</strong> you need to modify the struct, or the struct is large (avoid copying).<br><br><strong>Use value receiver when:</strong> the method is read-only and the struct is small.<br><br>Be consistent: if ANY method has a pointer receiver, ALL methods should have pointer receivers.' },
        { type: 'section', icon: '🎯', content: 'Methods on Non-Struct Types', color: 'cyan' },
        { type: 'code', content: `// You can define methods on ANY type you define — not just structs
type Celsius float64
type Fahrenheit float64

func (c Celsius) ToFahrenheit() Fahrenheit {
    return Fahrenheit(c*9/5 + 32)
}

func (f Fahrenheit) ToCelsius() Celsius {
    return Celsius((f - 32) * 5 / 9)
}

temp := Celsius(100)
fmt.Println(temp.ToFahrenheit()) // 212

// Stringer interface — implement String() to control fmt output
func (c Circle) String() string {
    return fmt.Sprintf("Circle(r=%.2f)", c.Radius)
}
fmt.Println(c) // Circle(r=10.00) — fmt calls String() automatically` },
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\ntype Circle struct {\n\tRadius float64\n}\n\nfunc (c Circle) Area() float64 {\n\treturn math.Pi * c.Radius * c.Radius\n}\n\nfunc (c *Circle) Scale(f float64) {\n\tc.Radius *= f\n}\n\nfunc (c Circle) String() string {\n\treturn fmt.Sprintf("Circle(r=%.1f, area=%.1f)", c.Radius, c.Area())\n}\n\nfunc main() {\n\tc := Circle{Radius: 3}\n\tfmt.Println(c)\n\tc.Scale(2)\n\tfmt.Println(c)\n}`,
      exercises: [
        {
          id: 'p1l11-ex1', title: 'Bank Account',
          prompt: 'Create a struct `BankAccount` with a `Balance float64`. Add methods: `Deposit(amount float64)` (pointer receiver, adds to balance) and `String() string` (value receiver, returns "Balance: $X.XX"). Create an account with $100, deposit $50, and print it.',
          startCode: 'package main\n\nimport "fmt"\n\ntype BankAccount struct {\n\tBalance float64\n}\n\n// Add Deposit method\n\n// Add String method\n\nfunc main() {\n\tacc := BankAccount{Balance: 100}\n\tacc.Deposit(50)\n\tfmt.Println(acc)\n}',
          expectedOutput: 'Balance: $150.00',
          xpReward: 65,
          hints: ['`func (a *BankAccount) Deposit(amount float64) { a.Balance += amount }`', '`func (a BankAccount) String() string { return fmt.Sprintf("Balance: $%.2f", a.Balance) }`'],
        },
      ],
      quiz: [
        { question: 'When should you use a pointer receiver?', options: ['When the method needs to modify the struct or the struct is large', 'Always — pointer receivers are always better', 'Never — use value receivers always', 'Only for exported methods'], correct: 0, explanation: 'Use pointer receivers when you need to modify the struct, or when the struct is large enough that copying would be expensive. Be consistent within a type.' },
        { question: 'What does Go do when you call a pointer receiver method on a value?', options: ['Automatically takes the address: (&v).Method()', 'Compile error', 'Creates a copy', 'Runtime error'], correct: 0, explanation: 'Go automatically takes the address when calling a pointer receiver method on an addressable value. `v.Scale(2)` becomes `(&v).Scale(2)` automatically.' },
        { question: 'Can you define methods on built-in types like int?', options: ['No — only on types defined in the same package', 'Yes — any type', 'Yes — but only in package main', 'Only with type assertions'], correct: 0, explanation: 'You can only define methods on types defined in the same package. To add methods to int, create a type alias: `type MyInt int`, then define methods on MyInt.' },
        { question: 'What interface does implementing `String() string` satisfy?', options: ['fmt.Stringer', 'fmt.Printer', 'io.Writer', 'io.Stringer'], correct: 0, explanation: 'The `fmt.Stringer` interface requires `String() string`. Any type implementing this is printed using its String() method when passed to fmt functions.' },
      ],
      commonMistakes: ['Mixing pointer and value receivers on the same type', 'Using pointer receiver but passing the struct by value (method won\'t modify original)', 'Forgetting that `(*T).Method` and `T.Method` are different method sets'],
    },

    {
      id: 'p1-l12', phase: 1, lesson: 12,
      title: 'Interfaces', subtitle: 'Duck typing — the most powerful feature in Go',
      xpReward: 120, bossLesson: false,
      theory: [
        { type: 'section', icon: '🦆', content: 'Interfaces — Implicit Satisfaction', color: 'green' },
        { type: 'text', content: 'Go interfaces are **implicitly satisfied**. A type implements an interface just by having the required methods — no `implements` keyword, no explicit declaration.' },
        { type: 'callout', style: 'info', title: 'Duck Typing', content: '"If it walks like a duck and quacks like a duck, it\'s a duck." — Go applies this: if a type has all the methods an interface requires, it implements that interface.' },
        { type: 'compare',
          cpp: `// C++: explicit inheritance
class Animal {
public:
    virtual std::string Sound() = 0;
};
class Dog : public Animal {  // explicit "implements"
public:
    std::string Sound() override { return "Woof"; }
};`,
          go: `// Go: implicit satisfaction
type Animal interface {
    Sound() string
}
type Dog struct{}
// No "implements Animal" — just have the method!
func (d Dog) Sound() string { return "Woof" }

// Dog satisfies Animal automatically
var a Animal = Dog{} // Works!` },
        { type: 'code', content: `// Practical example: Write to anything
type Writer interface {
    Write(p []byte) (n int, err error)
}

// Satisfy Writer — multiple types
type FileWriter struct{ Name string }
type NetworkWriter struct{ Addr string }
type BufferWriter struct{ Data []byte }

func (f *FileWriter) Write(p []byte) (int, error) {
    fmt.Printf("File %s: writing %d bytes\\n", f.Name, len(p))
    return len(p), nil
}

// Function that accepts ANY writer
func sendData(w Writer, data string) {
    w.Write([]byte(data))
}

// All of these work!
sendData(&FileWriter{"log.txt"}, "hello")
sendData(os.Stdout, "world")     // os.File satisfies Writer!` },
        { type: 'section', icon: '🎯', content: 'The Empty Interface and Type Assertions', color: 'cyan' },
        { type: 'code', content: `// The empty interface — satisfied by EVERYTHING
var anything any = 42           // any = interface{}
anything = "hello"
anything = []int{1, 2, 3}

// Type assertion — extract the concrete value
s, ok := anything.(string)
if ok {
    fmt.Println("It's a string:", s)
}

// Type switch
func describe(v any) string {
    switch val := v.(type) {
    case int:    return fmt.Sprintf("int: %d", val)
    case string: return fmt.Sprintf("string: %s", val)
    case bool:   return fmt.Sprintf("bool: %v", val)
    default:     return fmt.Sprintf("unknown type: %T", val)
    }
}` },
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n\t"math"\n)\n\ntype Shape interface {\n\tArea() float64\n\tPerimeter() float64\n}\n\ntype Circle struct{ Radius float64 }\ntype Rectangle struct{ Width, Height float64 }\n\nfunc (c Circle) Area() float64      { return math.Pi * c.Radius * c.Radius }\nfunc (c Circle) Perimeter() float64 { return 2 * math.Pi * c.Radius }\nfunc (r Rectangle) Area() float64      { return r.Width * r.Height }\nfunc (r Rectangle) Perimeter() float64 { return 2 * (r.Width + r.Height) }\n\nfunc printShape(s Shape) {\n\tfmt.Printf("Area: %.2f, Perimeter: %.2f\\n", s.Area(), s.Perimeter())\n}\n\nfunc main() {\n\tshapes := []Shape{\n\t\tCircle{Radius: 5},\n\t\tRectangle{Width: 4, Height: 6},\n\t}\n\tfor _, s := range shapes {\n\t\tprintShape(s)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l12-ex1', title: 'Stringer Interface',
          prompt: 'Create a `Temperature` struct with a `Value float64` and `Unit string`. Implement `String() string` so that it prints like "100.0°C" or "212.0°F". Create temps of 100°C and 212°F and print both.',
          startCode: 'package main\n\nimport "fmt"\n\ntype Temperature struct {\n\tValue float64\n\tUnit  string\n}\n\n// Implement String() method\n\nfunc main() {\n\tt1 := Temperature{Value: 100, Unit: "C"}\n\tt2 := Temperature{Value: 212, Unit: "F"}\n\tfmt.Println(t1)\n\tfmt.Println(t2)\n}',
          expectedOutput: '100.0°C\n212.0°F',
          xpReward: 70,
          hints: ['`func (t Temperature) String() string`', 'Use `fmt.Sprintf("%.1f°%s", t.Value, t.Unit)`'],
        },
      ],
      quiz: [
        { question: 'How does a type "implement" an interface in Go?', options: ['By having all the required methods — no explicit declaration', 'Using the `implements` keyword', 'By embedding the interface', 'By registering with the interface'], correct: 0, explanation: 'Go uses implicit interface satisfaction. If a type has all the methods required by an interface, it satisfies that interface automatically. No `implements` keyword needed.' },
        { question: 'What does a type assertion `v.(string)` do if v is not a string?', options: ['Panics (single value) or returns ok=false (two-value form)', 'Returns nil', 'Returns the zero value silently', 'Compile error'], correct: 0, explanation: 'Single-value form `s := v.(string)` panics if wrong type. Two-value form `s, ok := v.(string)` safely returns ok=false. Always use the two-value form in production code.' },
        { question: 'What is `any` in Go?', options: ['An alias for `interface{}` — satisfied by all types', 'A wildcard type keyword', 'A special null type', 'Only in Go 1.18+'], correct: 0, explanation: '`any` is an alias for `interface{}` introduced in Go 1.18. Both mean "any type". The empty interface is satisfied by every type in Go.' },
        { question: 'What is the key advantage of Go\'s implicit interfaces over C++ virtual classes?', options: ['Types can satisfy interfaces they were never designed for', 'Better performance', 'Stronger type safety', 'Easier debugging'], correct: 0, explanation: 'With implicit interfaces, you can create a new interface that existing types already satisfy — without modifying those types. This enables retrofitting behavior onto third-party types.' },
      ],
      commonMistakes: ['Using `any`/`interface{}` when a specific interface would be clearer', 'Single-value type assertions without ok check — causes panics', 'Defining large interfaces (10+ methods) — Go prefers small, focused interfaces (1-3 methods)', 'Pointer receiver vs value receiver confusion when implementing interfaces'],
    },

    {
      id: 'p1-l13', phase: 1, lesson: 13,
      title: 'Error Handling', subtitle: 'Explicit, honest errors — no exceptions',
      xpReward: 110, bossLesson: false,
      theory: [
        { type: 'section', icon: '🛡️', content: 'Go\'s Error Philosophy', color: 'green' },
        { type: 'text', content: 'Go has **no exceptions**. Errors are values — just like any other return value. This forces you to think about errors at every step and makes error handling explicit and visible.' },
        { type: 'code', content: `// The error interface (built-in)
type error interface {
    Error() string
}

// Creating errors
import "errors"
err1 := errors.New("file not found")
err2 := fmt.Errorf("user %d not found", userID)  // with formatting

// The idiom
result, err := doSomething()
if err != nil {
    return nil, fmt.Errorf("doSomething failed: %w", err) // wrap with %w
}

// Custom error types
type ValidationError struct {
    Field   string
    Message string
}
func (e *ValidationError) Error() string {
    return fmt.Sprintf("validation failed on %s: %s", e.Field, e.Message)
}

// Unwrapping errors (Go 1.13+)
var ve *ValidationError
if errors.As(err, &ve) {
    fmt.Println("Field:", ve.Field)
}
if errors.Is(err, ErrNotFound) {
    // handle specific error type
}` },
        { type: 'compare',
          cpp: `// C++: exceptions
try {
    auto result = parseFile("data.txt");
    process(result);
} catch (const FileNotFound& e) {
    cerr << e.what();
} catch (const std::exception& e) {
    cerr << e.what();
}
// Easy to forget try/catch`,
          go: `// Go: explicit error values
result, err := parseFile("data.txt")
if err != nil {
    var fnf *FileNotFound
    if errors.As(err, &fnf) {
        log.Println("File missing:", fnf.Path)
        return err
    }
    return fmt.Errorf("parseFile: %w", err)
}
process(result)
// Impossible to forget — compiler warns if err unused` },
        { type: 'callout', style: 'tip', title: 'Error Wrapping Pattern', content: 'Always wrap errors with context: `fmt.Errorf("doing X: %w", err)`. The `%w` verb wraps the error so callers can use `errors.Is()` and `errors.As()` to inspect the chain.' },
        { type: 'section', icon: '💀', content: 'Panic and Recover', color: 'cyan' },
        { type: 'code', content: `// panic: for truly unrecoverable situations
func mustPositive(n int) int {
    if n <= 0 {
        panic(fmt.Sprintf("must be positive, got %d", n))
    }
    return n
}

// recover: catch panics in deferred functions
func safeDiv(a, b int) (result int, err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("recovered from panic: %v", r)
        }
    }()
    return a / b, nil  // panics if b == 0
}` },
      ],
      codeExample: `package main\n\nimport (\n\t"errors"\n\t"fmt"\n)\n\nvar ErrNegative = errors.New("negative number")\n\nfunc sqrt(n float64) (float64, error) {\n\tif n < 0 {\n\t\treturn 0, fmt.Errorf("sqrt(%g): %w", n, ErrNegative)\n\t}\n\t// Simple approximation\n\tresult := n\n\tfor i := 0; i < 100; i++ {\n\t\tresult = (result + n/result) / 2\n\t}\n\treturn result, nil\n}\n\nfunc main() {\n\tfor _, n := range []float64{16, -4, 9} {\n\t\tresult, err := sqrt(n)\n\t\tif err != nil {\n\t\t\tif errors.Is(err, ErrNegative) {\n\t\t\t\tfmt.Printf("Error: %v\\n", err)\n\t\t\t}\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Printf("sqrt(%.0f) = %.0f\\n", n, result)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l13-ex1', title: 'Safe Division',
          prompt: 'Write `safeDivide(a, b float64) (float64, error)`. If b is 0, return an error with message "division by zero". Otherwise return a/b, nil. In main, try 10/2 (print result) and 5/0 (print error).',
          startCode: 'package main\n\nimport (\n\t"errors"\n\t"fmt"\n)\n\nfunc safeDivide(a, b float64) (float64, error) {\n\t// Check for zero divisor\n\t// Return result or error\n}\n\nfunc main() {\n\t// Call with 10, 2 and print result\n\t// Call with 5, 0 and print error\n}',
          expectedOutput: '5\ndivision by zero',
          xpReward: 60,
          hints: ['Use `errors.New("division by zero")` for the error', 'Check `if b == 0 { return 0, errors.New(...) }`', 'For 10/2 → 5.0, use `fmt.Printf("%.0f\\n", result)`'],
        },
      ],
      quiz: [
        { question: 'What is the error type in Go?', options: ['A built-in interface with a single Error() string method', 'A built-in struct', 'A special keyword', 'An OS-level signal'], correct: 0, explanation: 'error is a built-in interface: `type error interface { Error() string }`. Any type implementing this interface is an error. This allows custom error types.' },
        { question: 'What does `%w` in fmt.Errorf do?', options: ['Wraps the error for use with errors.Is and errors.As', 'Formats the error as a warning', 'Converts to string', 'Creates a new error type'], correct: 0, explanation: '`%w` wraps an error, creating an error chain. `errors.Is(err, target)` and `errors.As(err, &target)` can then inspect the entire error chain.' },
        { question: 'When should you use panic?', options: ['Only for truly unrecoverable situations (programming errors, not user errors)', 'Instead of returning errors', 'For all error conditions', 'Never — errors are always sufficient'], correct: 0, explanation: 'Panic is for unrecoverable situations: nil pointer dereference, index out of bounds, impossible states. User errors (bad input, file not found) should always use the error return pattern.' },
        { question: 'What does `errors.Is(err, target)` do?', options: ['Checks if err or any wrapped error matches target', 'Checks pointer equality only', 'Checks error message equality', 'Type asserts err to target'], correct: 0, explanation: '`errors.Is` traverses the entire error chain using Unwrap(), checking if any error in the chain matches the target. It replaces `== ErrSomething` comparisons for wrapped errors.' },
      ],
      commonMistakes: ['Returning error without context — always wrap with `fmt.Errorf("action: %w", err)`', 'Using panic for expected errors — only panic for programmer errors', 'Not checking errors — Go compiles if you ignore them, but this hides real failures', 'Using == to compare errors — use errors.Is() to handle wrapped error chains'],
    },

    {
      id: 'p1-l14', phase: 1, lesson: 14,
      title: 'Goroutines', subtitle: 'Concurrency built into the language — your superpower',
      xpReward: 140, bossLesson: false,
      theory: [
        { type: 'section', icon: '⚡', content: 'Goroutines — Lightweight Threads', color: 'green' },
        { type: 'text', content: 'A goroutine is a **lightweight thread managed by the Go runtime**. You can run thousands of goroutines simultaneously. A goroutine starts with just **2-8KB of stack** (vs 1MB+ for OS threads).' },
        { type: 'compare',
          cpp: `// C++: OS threads (expensive, complex)
#include <thread>
#include <mutex>

std::mutex mtx;
void worker(int id) {
    std::lock_guard<std::mutex> lock(mtx);
    std::cout << "Worker " << id << std::endl;
}
// Creating 1000 threads is costly
std::thread t(worker, 1);
t.join();`,
          go: `// Go: goroutines (cheap, simple)
func worker(id int) {
    fmt.Println("Worker", id)
}
// Launch with just "go"!
go worker(1)
// You can launch 100,000 goroutines easily
for i := 0; i < 100000; i++ {
    go worker(i)
}` },
        { type: 'code', content: `// Synchronizing goroutines with WaitGroup
import "sync"

func main() {
    var wg sync.WaitGroup

    for i := 0; i < 5; i++ {
        wg.Add(1)         // increment counter
        go func(id int) {
            defer wg.Done() // decrement when done
            fmt.Printf("Goroutine %d running\\n", id)
        }(i)
    }

    wg.Wait() // block until all done
    fmt.Println("All goroutines finished")
}` },
        { type: 'callout', style: 'warning', title: 'Data Races', content: 'When multiple goroutines access shared data without synchronization, you get a data race — undefined behavior. Use `sync.Mutex` or channels to protect shared state. Run `go run -race main.go` to detect races.' },
        { type: 'code', content: `// Mutex — protecting shared state
type SafeCounter struct {
    mu    sync.Mutex
    count int
}

func (c *SafeCounter) Increment() {
    c.mu.Lock()
    defer c.mu.Unlock()
    c.count++
}

func (c *SafeCounter) Value() int {
    c.mu.Lock()
    defer c.mu.Unlock()
    return c.count
}` },
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tresults := make([]int, 5)\n\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func(idx int) {\n\t\t\tdefer wg.Done()\n\t\t\tresults[idx] = idx * idx\n\t\t}(i)\n\t}\n\n\twg.Wait()\n\tfmt.Println("Squares:", results)\n}`,
      exercises: [
        {
          id: 'p1l14-ex1', title: 'Concurrent Counter',
          prompt: 'Launch 5 goroutines that each increment a shared counter 100 times (total = 500). Use sync.Mutex to protect the counter. Print the final count.',
          startCode: 'package main\n\nimport (\n\t"fmt"\n\t"sync"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar counter int\n\tvar wg sync.WaitGroup\n\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := 0; j < 100; j++ {\n\t\t\t\t// Protect counter with mutex\n\t\t\t}\n\t\t}()\n\t}\n\n\twg.Wait()\n\tfmt.Println(counter)\n}',
          expectedOutput: '500',
          xpReward: 85,
          hints: ['Inside the inner loop: `mu.Lock(); counter++; mu.Unlock()`', 'Or use `defer mu.Unlock()` in a separate function', 'WaitGroup ensures you wait for all goroutines'],
        },
      ],
      quiz: [
        { question: 'How much stack does a goroutine start with?', options: ['2-8 KB (grows as needed)', '1 MB (fixed)', '64 KB (fixed)', '4 MB (fixed)'], correct: 0, explanation: 'Goroutines start with a tiny stack (2-8 KB) that grows and shrinks as needed. OS threads typically start with 1MB. This is why you can run millions of goroutines.' },
        { question: 'What does `go func(){}()` do?', options: ['Launches the anonymous function as a goroutine', 'Defines a closure', 'Compiles but does nothing', 'Creates a new thread'], correct: 0, explanation: '`go` before any function call launches it as a goroutine. `go func(){}()` launches an immediately-invoked anonymous function in a new goroutine.' },
        { question: 'What is a data race?', options: ['Two goroutines accessing shared memory without synchronization', 'A goroutine that runs too fast', 'A panic in a goroutine', 'A deadlock condition'], correct: 0, explanation: 'A data race occurs when two goroutines access the same memory location concurrently and at least one access is a write. Results are unpredictable. Use `-race` flag to detect them.' },
        { question: 'What is `defer wg.Done()` equivalent to?', options: ['Calling wg.Done() just before the function returns', 'Calling wg.Done() immediately', 'An async callback', 'A goroutine join'], correct: 0, explanation: '`defer` schedules a function call to run when the enclosing function returns. `defer wg.Done()` ensures Done is called no matter how the goroutine exits — even on panic.' },
      ],
      commonMistakes: ['Forgetting to call wg.Add(1) before launching goroutine (not inside it)', 'Closing over loop variable without capturing by argument: `go func(){ use(i) }()` vs `go func(i int){ use(i) }(i)`', 'Not using the race detector during development: `go run -race`', 'Using goroutines for CPU-bound work without understanding GOMAXPROCS'],
    },

    {
      id: 'p1-l15', phase: 1, lesson: 15,
      title: 'Channels', subtitle: 'Communicate, don\'t share memory',
      xpReward: 140, bossLesson: false,
      theory: [
        { type: 'section', icon: '📡', content: 'Channels — The Go Way of Concurrency', color: 'green' },
        { type: 'text', content: '**"Do not communicate by sharing memory; share memory by communicating."** — This is Go\'s concurrency motto. Channels let goroutines send data to each other safely.' },
        { type: 'code', content: `// Creating channels
ch   := make(chan int)          // unbuffered: synchronous
bch  := make(chan int, 10)      // buffered: capacity 10
done := make(chan struct{})      // signal-only channel

// Sending and receiving (unbuffered: BLOCKS until other side ready)
go func() {
    ch <- 42   // send — blocks until someone receives
}()
val := <-ch    // receive — blocks until goroutine sends

// Buffered channels: don't block until buffer full
bch <- 1  // doesn't block (buffer has space)
bch <- 2
v := <-bch // 1

// Closing a channel
close(ch)
// Receiving from closed channel returns zero value + false
val, ok := <-ch
if !ok { fmt.Println("channel closed") }

// Range over channel (until closed)
for v := range ch {
    fmt.Println(v)  // processes until channel closed
}` },
        { type: 'section', icon: '🎛️', content: 'Select — Multi-Channel Control', color: 'cyan' },
        { type: 'code', content: `// select: like switch but for channels
func main() {
    ch1 := make(chan string)
    ch2 := make(chan string)

    go func() { time.Sleep(1*time.Second); ch1 <- "one" }()
    go func() { time.Sleep(2*time.Second); ch2 <- "two" }()

    for i := 0; i < 2; i++ {
        select {
        case msg := <-ch1:
            fmt.Println("Received from ch1:", msg)
        case msg := <-ch2:
            fmt.Println("Received from ch2:", msg)
        case <-time.After(3 * time.Second):
            fmt.Println("Timeout!")
        }
    }
}

// Fan-out: one producer, many consumers
// Fan-in:  many producers, one consumer (select)` },
        { type: 'callout', style: 'tip', title: 'Channels as Signals', content: 'Use `chan struct{}` (zero-size type) for pure signaling channels. `done <- struct{}{}` sends a signal. This is idiomatic Go for "I\'m done" or "please stop" messages.' },
      ],
      codeExample: `package main\n\nimport (\n\t"fmt"\n)\n\nfunc producer(ch chan<- int, n int) {\n\tfor i := 0; i < n; i++ {\n\t\tch <- i * i\n\t}\n\tclose(ch)\n}\n\nfunc main() {\n\tch := make(chan int, 10)\n\tgo producer(ch, 5)\n\n\tfor val := range ch {\n\t\tfmt.Println(val)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l15-ex1', title: 'Pipeline',
          prompt: 'Create a pipeline: generate numbers 1-5 in one goroutine sending to ch1. Square them in another goroutine reading from ch1 and writing squares to ch2. Print all squares from ch2.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc generate(ch chan<- int) {\n\t// Send 1,2,3,4,5 then close\n}\n\nfunc square(in <-chan int, out chan<- int) {\n\t// Read from in, square, send to out, then close out\n}\n\nfunc main() {\n\tch1 := make(chan int)\n\tch2 := make(chan int)\n\tgo generate(ch1)\n\tgo square(ch1, ch2)\n\tfor v := range ch2 {\n\t\tfmt.Println(v)\n\t}\n}',
          expectedOutput: '1\n4\n9\n16\n25',
          xpReward: 90,
          hints: ['In generate: `for i := 1; i <= 5; i++ { ch <- i }; close(ch)`', 'In square: `for v := range in { out <- v*v }; close(out)`'],
        },
      ],
      quiz: [
        { question: 'What is an unbuffered channel?', options: ['A channel where send blocks until a receiver is ready', 'A channel with no data', 'A closed channel', 'A channel with infinite buffer'], correct: 0, explanation: 'Unbuffered channels synchronize sender and receiver. Send blocks until a receiver is ready, and receive blocks until a sender sends. This guarantees rendezvous synchronization.' },
        { question: 'What happens when you receive from a closed channel?', options: ['Returns zero value and ok=false immediately', 'Panics', 'Blocks forever', 'Returns an error'], correct: 0, explanation: 'Receiving from a closed channel immediately returns the zero value of the channel\'s type and ok=false. `val, ok := <-ch` where ok is false means the channel is closed.' },
        { question: 'What does `chan<- int` mean?', options: ['Send-only channel (write-only from this side)', 'A channel that can only hold one int', 'Receive-only channel', 'A bidirectional channel'], correct: 0, explanation: '`chan<- int` is a send-only channel. `<-chan int` is receive-only. These directional types are used in function parameters to express intent and catch bugs at compile time.' },
        { question: 'What does select do?', options: ['Waits on multiple channel operations and executes the first ready one', 'Selects a random goroutine', 'Picks the fastest channel', 'Queries channel state'], correct: 0, explanation: 'select waits until one of its cases can proceed, then executes it. If multiple cases are ready, one is chosen at random. This enables multiplexing multiple channels.' },
      ],
      commonMistakes: ['Sending to a closed channel (panics)', 'Goroutine leak — goroutine blocks on channel send with no receiver', 'Using shared memory instead of channels for complex coordination', 'Closing a channel from the receiver — only the sender should close'],
    },

    {
      id: 'p1-l16', phase: 1, lesson: 16,
      title: 'Control Flow', subtitle: 'if, for, switch, defer — Go\'s clean control structures',
      xpReward: 70, bossLesson: false,
      theory: [
        { type: 'section', icon: '🔀', content: 'for — The Only Loop in Go', color: 'green' },
        { type: 'text', content: 'Go has **only one looping construct**: `for`. It replaces `while`, `do-while`, and `for` from C++. Despite this, it\'s incredibly flexible.' },
        { type: 'code', content: `// 1. Classic C-style for
for i := 0; i < 5; i++ { fmt.Println(i) }

// 2. Like while (condition only)
x := 0
for x < 10 { x++ }

// 3. Infinite loop
for {
    // runs forever — use break to exit
    if condition { break }
}

// 4. range — iterate over collections
for i, v := range slice  { } // index, value
for k, v := range mapVar { } // key, value
for i, ch := range "hello" { } // index, rune
for v  := range channel  { } // value (until closed)
for range things         { } // just count iterations

// 5. Labels and break/continue
outer:
for i := 0; i < 3; i++ {
    for j := 0; j < 3; j++ {
        if i == j { continue outer }  // skip to next i iteration
        if i+j > 3 { break outer }    // break the outer loop
    }
}` },
        { type: 'section', icon: '🔘', content: 'switch — More Powerful Than C++', color: 'cyan' },
        { type: 'code', content: `// No break needed — Go switch doesn't fall through by default
switch x {
case 1: fmt.Println("one")
case 2: fmt.Println("two")
default: fmt.Println("other")
}

// Switch with no expression (replaces if/else chains)
switch {
case temp < 0:   fmt.Println("freezing")
case temp < 10:  fmt.Println("cold")
case temp < 25:  fmt.Println("comfortable")
default:          fmt.Println("hot")
}

// Explicit fallthrough (rare)
switch x {
case 1:
    fmt.Println("one")
    fallthrough  // continues to next case
case 2:
    fmt.Println("two or after one")
}` },
        { type: 'section', icon: '⏰', content: 'defer — Run Last', color: 'green' },
        { type: 'code', content: `// defer runs when the enclosing function returns
func processFile(name string) error {
    f, err := os.Open(name)
    if err != nil { return err }
    defer f.Close()  // always closes, even if panic occurs

    // ... work with f
    return nil
}

// defer uses FIFO stack — last in, first out
func main() {
    defer fmt.Println("3")  // runs last
    defer fmt.Println("2")  // runs second
    defer fmt.Println("1")  // runs first
}
// Output: 1, 2, 3` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\t// FizzBuzz with switch\n\tfor i := 1; i <= 15; i++ {\n\t\tswitch {\n\t\tcase i%15 == 0:\n\t\t\tfmt.Println("FizzBuzz")\n\t\tcase i%3 == 0:\n\t\t\tfmt.Println("Fizz")\n\t\tcase i%5 == 0:\n\t\t\tfmt.Println("Buzz")\n\t\tdefault:\n\t\t\tfmt.Println(i)\n\t\t}\n\t}\n}`,
      exercises: [
        {
          id: 'p1l16-ex1', title: 'Range and Map',
          prompt: 'Given `words := []string{"apple", "banana", "apple", "cherry", "banana", "apple"}`, count how many times each word appears using a map. Print "apple: 3", "banana: 2", "cherry: 1" (any order is fine).',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\twords := []string{"apple", "banana", "apple", "cherry", "banana", "apple"}\n\tcount := make(map[string]int)\n\t// Count each word\n\t// Print counts\n}',
          expectedOutput: 'apple: 3',
          xpReward: 45,
          hints: ['Use `for _, w := range words { count[w]++ }`', 'Then `for word, c := range count { fmt.Printf(...) }`', 'The expected output just checks for "apple: 3" — other lines can appear'],
        },
      ],
      quiz: [
        { question: 'How many loop keywords does Go have?', options: ['1 — just `for`', '3 — for, while, do', '2 — for, foreach', '4 — for, while, loop, range'], correct: 0, explanation: 'Go has only `for`, which can be used as a while loop (`for condition {}`), infinite loop (`for {}`), classic loop, or range loop.' },
        { question: 'What order do deferred functions run in?', options: ['LIFO (last deferred runs first)', 'FIFO (first deferred runs first)', 'Alphabetical', 'Random'], correct: 0, explanation: 'Deferred functions run in LIFO (stack) order — the last defer statement runs first. This is why you often see `open → defer close → defer close2` patterns.' },
        { question: 'Does Go\'s switch fall through by default?', options: ['No — use `fallthrough` keyword to explicitly fall through', 'Yes — like C and C++', 'Only for integer types', 'Only in type switches'], correct: 0, explanation: 'Go switch cases do NOT fall through by default (unlike C/C++). This eliminates the most common switch bug. Use `fallthrough` keyword to explicitly request fall-through behavior.' },
        { question: 'When does `defer` execute?', options: ['When the enclosing function returns (or panics)', 'At the end of the file', 'When the goroutine exits', 'After the current block exits'], correct: 0, explanation: 'defer runs when the enclosing **function** returns — not the block. Deferred functions run in LIFO order, after the function body completes but before returning to the caller.' },
      ],
      commonMistakes: ['Using `defer` inside a loop thinking it runs each iteration — it defers to function exit', 'Expecting switch fallthrough from C++ — Go switches don\'t fall through', 'Forgetting `i` in `for i := range slice` captures the value of i at the time of the loop iteration (not when the goroutine runs)'],
    },

    {
      id: 'p1-l17', phase: 1, lesson: 17,
      title: 'Context', subtitle: 'Cancellation, timeouts, and request-scoped values',
      xpReward: 120, bossLesson: false,
      theory: [
        { type: 'section', icon: '🎯', content: 'What is Context?', color: 'green' },
        { type: 'text', content: 'Context is how Go programs propagate **cancellation, deadlines, and request-scoped values** across goroutines. It\'s used in virtually every production Go service — especially in HTTP handlers, database queries, and gRPC.' },
        { type: 'code', content: `import "context"

// Creating contexts
ctx := context.Background()    // root context, never cancelled
ctx2 := context.TODO()         // placeholder when unsure

// With cancellation
ctx, cancel := context.WithCancel(context.Background())
defer cancel()  // always call cancel to release resources

// With timeout
ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()

// With deadline
deadline := time.Now().Add(10 * time.Second)
ctx, cancel := context.WithDeadline(context.Background(), deadline)
defer cancel()

// With values (request-scoped data)
type key string
ctx = context.WithValue(ctx, key("userID"), 42)
userID := ctx.Value(key("userID")).(int)` },
        { type: 'code', content: `// How context is used in practice
func fetchUser(ctx context.Context, id int) (*User, error) {
    // Select: race context cancellation vs actual query
    select {
    case <-ctx.Done():
        return nil, ctx.Err()  // context cancelled or timed out
    case result := <-doQuery(id):
        return result.user, result.err
    }
}

// Always pass ctx as FIRST parameter by convention
func processRequest(ctx context.Context, req Request) Response {
    // Check context before expensive operations
    if err := ctx.Err(); err != nil {
        return Response{Error: err}
    }
    // ... do work
}` },
        { type: 'callout', style: 'warning', title: 'The Context Rules', content: '1. Always pass ctx as the <strong>first parameter</strong> — never store in struct.\n2. Always call <strong>cancel()</strong> when done (use defer).\n3. Never use <strong>context.Background()</strong> in library functions — accept a ctx parameter.\n4. Use <strong>context.WithValue</strong> sparingly — only for request-scoped metadata.' },
      ],
      codeExample: `package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"time"\n)\n\nfunc doWork(ctx context.Context, id int) error {\n\tselect {\n\tcase <-time.After(2 * time.Second):\n\t\tfmt.Printf("Work %d done\\n", id)\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\tfmt.Printf("Work %d cancelled: %v\\n", id, ctx.Err())\n\t\treturn ctx.Err()\n\t}\n}\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 1*time.Second)\n\tdefer cancel()\n\n\tif err := doWork(ctx, 1); err != nil {\n\t\tfmt.Println("Error:", err)\n\t}\n}`,
      exercises: [
        {
          id: 'p1l17-ex1', title: 'Timeout Context',
          prompt: 'Write a function `slowOperation(ctx context.Context) error` that sleeps for 2 seconds using time.After. If the context is cancelled first, return ctx.Err(). Call it with a 500ms timeout and print the error.',
          startCode: 'package main\n\nimport (\n\t"context"\n\t"fmt"\n\t"time"\n)\n\nfunc slowOperation(ctx context.Context) error {\n\tselect {\n\t// Wait for 2 seconds\n\t// Or check ctx.Done()\n\t}\n}\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 500*time.Millisecond)\n\tdefer cancel()\n\tif err := slowOperation(ctx); err != nil {\n\t\tfmt.Println(err)\n\t}\n}',
          expectedOutput: 'context deadline exceeded',
          xpReward: 75,
          hints: ['Use `select { case <-time.After(2*time.Second): return nil; case <-ctx.Done(): return ctx.Err() }`', 'The 500ms timeout cancels before 2s completes', 'ctx.Err() returns "context deadline exceeded"'],
        },
      ],
      quiz: [
        { question: 'Where should the ctx parameter be in a function signature?', options: ['First parameter', 'Last parameter', 'Anywhere', 'In a struct field'], correct: 0, explanation: 'Go convention: ctx is always the first parameter. `func DoSomething(ctx context.Context, ...)`. Never store context in struct fields — it\'s a request-scoped value.' },
        { question: 'What happens when context is cancelled?', options: ['ctx.Done() channel is closed, ctx.Err() returns non-nil', 'A panic is raised', 'A goroutine is killed', 'The function returns automatically'], correct: 0, explanation: 'When cancelled, ctx.Done() channel is closed. Any select waiting on <-ctx.Done() will proceed. ctx.Err() returns context.Canceled or context.DeadlineExceeded.' },
        { question: 'When should you call cancel() from WithCancel or WithTimeout?', options: ['Always — use defer cancel() immediately after creation', 'Only when done with work', 'Only on error', 'Never — Go handles it automatically'], correct: 0, explanation: 'Always call cancel() — use `defer cancel()` immediately. Even WithTimeout contexts must have cancel called to release resources when done early. Forgetting causes goroutine leaks.' },
        { question: 'What is context.Background() used for?', options: ['As the root context when you have no existing context', 'For background goroutines that run forever', 'As a fallback when ctx is nil', 'For HTTP background handlers'], correct: 0, explanation: 'context.Background() is the root of a context tree. Use it in main functions, tests, and when starting an operation that has no external context to propagate.' },
      ],
      commonMistakes: ['Not calling cancel() — causes goroutine/resource leaks', 'Storing context in struct fields — breaks the request-scoped model', 'Creating context.WithValue with plain string keys — use typed keys to avoid collisions', 'Not checking ctx.Err() before expensive operations'],
    },

    {
      id: 'p1-l18', phase: 1, lesson: 18,
      title: 'Go Modules', subtitle: 'Dependency management the Go way',
      xpReward: 80, bossLesson: false,
      theory: [
        { type: 'section', icon: '📦', content: 'Go Modules', color: 'green' },
        { type: 'text', content: 'Go Modules are the official dependency management system (introduced Go 1.11, required since 1.16). Every Go project is a module defined by a `go.mod` file.' },
        { type: 'terminal', title: 'bash', lines: [
          { cmd: 'go mod init github.com/myname/myproject', out: 'go: creating new go.mod: module github.com/myname/myproject' },
          { cmd: 'go get github.com/gin-gonic/gin@v1.9.1', out: 'go: added github.com/gin-gonic/gin v1.9.1' },
          { cmd: 'go mod tidy', out: '# removes unused deps, downloads missing deps' },
          { cmd: 'go mod vendor', out: '# copies deps to ./vendor/ for offline builds' },
        ]},
        { type: 'code', content: `// go.mod — your project's identity card
module github.com/myname/myproject

go 1.22

require (
    github.com/gin-gonic/gin v1.9.1
    github.com/stretchr/testify v1.8.4
)

// go.sum — cryptographic checksums (commit this!)
// github.com/gin-gonic/gin v1.9.1 h1:...
// github.com/gin-gonic/gin v1.9.1/go.mod h1:...` },
        { type: 'list', items: [
          '`go mod init <module-path>` — create a new module',
          '`go get <package>@<version>` — add dependency',
          '`go mod tidy` — add missing and remove unused deps',
          '`go mod vendor` — copy deps to vendor/ directory',
          '`go list -m all` — list all dependencies',
          '`go mod why <package>` — why is this dep included?',
          '`GOPATH` is no longer required — modules work anywhere',
        ]},
        { type: 'callout', style: 'info', title: 'Semantic Versioning', content: 'Go modules use semver (v1.2.3). Major version changes (v2+) require changing the import path: `import "pkg/v2"`. Minor/patch are compatible.' },
      ],
      codeExample: `// go.mod example\nmodule github.com/myapp/todo-api\n\ngo 1.22\n\nrequire (\n    github.com/gin-gonic/gin v1.9.1\n    gorm.io/gorm v1.25.0\n    gorm.io/driver/postgres v1.5.0\n)`,
      exercises: [
        {
          id: 'p1l18-ex1', title: 'Module Commands Quiz',
          prompt: 'Write the command to initialize a new Go module called "github.com/gopher/calculator". Then write the command to clean up unused dependencies.',
          startCode: '// This is a text exercise — write your answers in comments:\n// 1. Initialize module command:\n//\n// 2. Tidy module command:\n//\n\npackage main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Module commands")\n}',
          expectedOutput: 'Module commands',
          xpReward: 30,
          hints: ['`go mod init github.com/gopher/calculator`', '`go mod tidy`'],
        },
      ],
      quiz: [
        { question: 'What file defines a Go module?', options: ['go.mod', 'package.json', 'go.sum', 'Makefile'], correct: 0, explanation: 'go.mod is the module definition file. It contains the module path, Go version, and all direct dependencies.' },
        { question: 'What does `go mod tidy` do?', options: ['Adds missing and removes unused dependencies', 'Formats all Go files', 'Runs all tests', 'Updates all deps to latest'], correct: 0, explanation: '`go mod tidy` ensures go.mod and go.sum are in sync with your code. It adds missing deps and removes unused ones. Run it before committing.' },
        { question: 'Should you commit go.sum?', options: ['Yes — always commit go.sum for reproducible builds', 'No — it\'s auto-generated', 'Only in CI/CD', 'Optional'], correct: 0, explanation: 'Always commit go.sum. It contains cryptographic checksums that ensure builds are reproducible and deps haven\'t been tampered with.' },
        { question: 'What is the module path for the standard library?', options: ['It has no module path — it\'s always available', '"std"', '"golang.org/std"', '"go/stdlib"'], correct: 0, explanation: 'The Go standard library has no module path. It\'s always available without importing via go get. Just `import "fmt"`, `import "net/http"`, etc.' },
      ],
      commonMistakes: ['Not committing go.sum', 'Using go get without @version (gets latest, may break)', 'Ignoring go mod tidy before commits', 'Storing deps in GOPATH instead of using modules'],
    },

    {
      id: 'p1-l19', phase: 1, lesson: 19,
      title: 'Testing in Go', subtitle: 'Testing is built in — no excuses',
      xpReward: 100, bossLesson: false,
      theory: [
        { type: 'section', icon: '🧪', content: 'Go\'s Built-in Test Runner', color: 'green' },
        { type: 'text', content: 'Go has testing built into the standard library. No external frameworks needed. Just run `go test ./...` to run all tests in a project.' },
        { type: 'code', content: `// File: calculator_test.go (must end in _test.go)
package calculator

import "testing"

// Test functions start with "Test" and take *testing.T
func TestAdd(t *testing.T) {
    got  := Add(2, 3)
    want := 5
    if got != want {
        t.Errorf("Add(2,3) = %d, want %d", got, want)
    }
}

// Table-driven tests — Go's idiomatic pattern
func TestAddTable(t *testing.T) {
    tests := []struct {
        name string
        a, b int
        want int
    }{
        {"positive", 2, 3, 5},
        {"negative", -1, -2, -3},
        {"zero", 0, 0, 0},
    }
    for _, tc := range tests {
        t.Run(tc.name, func(t *testing.T) {
            if got := Add(tc.a, tc.b); got != tc.want {
                t.Errorf("Add(%d,%d) = %d, want %d", tc.a, tc.b, got, tc.want)
            }
        })
    }
}` },
        { type: 'terminal', title: 'bash', lines: [
          { cmd: 'go test ./...', out: 'ok\tgithub.com/myapp/calculator\t0.002s' },
          { cmd: 'go test -v ./...', out: '=== RUN   TestAdd\n--- PASS: TestAdd (0.00s)' },
          { cmd: 'go test -run TestAdd ./...', out: '# runs only tests matching "TestAdd"' },
          { cmd: 'go test -cover ./...', out: 'coverage: 87.5% of statements' },
        ]},
        { type: 'code', content: `// Benchmarks — measure performance
func BenchmarkAdd(b *testing.B) {
    for i := 0; i < b.N; i++ {  // b.N is set by the runner
        Add(100, 200)
    }
}
// go test -bench=. -benchmem

// Subtests and setup/teardown
func TestDatabase(t *testing.T) {
    db := setupTestDB(t)
    t.Cleanup(func() { db.Close() })  // runs after test

    t.Run("create", func(t *testing.T) { /* ... */ })
    t.Run("read",   func(t *testing.T) { /* ... */ })
}` },
      ],
      codeExample: `// calculator.go\npackage calculator\n\nfunc Add(a, b int) int { return a + b }\nfunc Sub(a, b int) int { return a - b }\nfunc Mul(a, b int) int { return a * b }\n\n// calculator_test.go\npackage calculator\n\nimport "testing"\n\nfunc TestOperations(t *testing.T) {\n\tif Add(2,3) != 5 { t.Error("Add failed") }\n\tif Sub(5,3) != 2 { t.Error("Sub failed") }\n\tif Mul(4,3) != 12 { t.Error("Mul failed") }\n}`,
      exercises: [
        {
          id: 'p1l19-ex1', title: 'Write a Test',
          prompt: 'The program already has a function `double(n int) int` that returns n*2. Write it in main and confirm it returns correct values for 0, 5, and -3.',
          startCode: 'package main\n\nimport "fmt"\n\nfunc double(n int) int {\n\treturn n * 2\n}\n\nfunc main() {\n\t// Test double(0), double(5), double(-3)\n\t// Print: "0 10 -6"\n}',
          expectedOutput: '0 10 -6',
          xpReward: 40,
          hints: ['`fmt.Println(double(0), double(5), double(-3))`'],
        },
      ],
      quiz: [
        { question: 'Where must test files be located in Go?', options: ['Same package directory, file name ends in _test.go', 'A separate test/ directory', 'Any location with go test flag', 'Only in package main'], correct: 0, explanation: 'Test files must be in the same directory as the code being tested and must end in `_test.go`. Go automatically identifies and runs these files with `go test`.' },
        { question: 'How do you mark a test as failed in Go?', options: ['t.Error() or t.Fatal()', 'return error', 'throw exception', 'panic()'], correct: 0, explanation: '`t.Error()` marks the test as failed and continues. `t.Fatal()` marks as failed and stops the test immediately. `t.Errorf()` / `t.Fatalf()` add formatted messages.' },
        { question: 'What is a table-driven test?', options: ['A slice of test cases run in a loop with t.Run()', 'A test using a database table', 'A test with tabular output', 'A parameterized test framework'], correct: 0, explanation: 'Table-driven tests define test cases as a slice of structs, then loop over them using t.Run(name, func). This is Go\'s idiomatic testing pattern — it\'s easy to add new cases.' },
        { question: 'What flag shows test coverage?', options: ['-cover', '-verbose', '-race', '-profile'], correct: 0, explanation: '`go test -cover` shows statement coverage percentage. `go test -coverprofile=c.out` generates a coverage file you can view with `go tool cover -html=c.out`.' },
      ],
      commonMistakes: ['Not using table-driven tests (leads to duplicated test code)', 'Testing only happy paths — always test error cases', 'Making tests order-dependent — each test should be independent', 'Not running tests before committing code'],
    },

    /* ── Lesson 20: BOSS BATTLE ─────────────────────────────── */
    {
      id: 'p1-l20', phase: 1, lesson: 20,
      title: '⚔️ BOSS BATTLE', subtitle: 'The Concurrency Gauntlet — prove your Phase 1 mastery',
      xpReward: 500, bossLesson: true,
      theory: [
        { type: 'section', icon: '⚔️', content: 'Final Challenge: Phase 1 Boss Battle', color: 'red' },
        { type: 'callout', style: 'danger', title: '10 MINUTE TIMER STARTS NOW', content: 'Build a concurrent word frequency counter using goroutines and channels. No hints. No examples. Just you and Go.\n\nRequirements:\n1. Accept a string of text\n2. Use goroutines to count word frequencies concurrently\n3. Use channels to collect results\n4. Print the top 5 most frequent words with their counts' },
      ],
      codeExample: '',
      exercises: [],
      quiz: [],
      commonMistakes: [],
    },
  ]; // end phase1

  /* ================================================================
     PHASE 2 — THINKING LIKE A GO ENGINEER
     ================================================================ */
  const phase2 = [
    {
      id: 'p2-l1', phase: 2, lesson: 1,
      title: 'Idiomatic Go', subtitle: 'Writing Go the way Go engineers write Go',
      xpReward: 100, bossLesson: false,
      theory: [
        { type: 'section', icon: '🦫', content: 'What Makes Go Code "Idiomatic"?', color: 'cyan' },
        { type: 'text', content: '**Idiomatic Go** means code that follows the conventions and patterns that experienced Go engineers use. It\'s not just about correctness — it\'s about clarity, simplicity, and consistency.' },
        { type: 'code', content: `// NON-idiomatic (Java/C++ thinking)
func ProcessItems(items []Item) []Item {
    result := make([]Item, 0, len(items))
    for i := 0; i < len(items); i++ {
        if items[i].Active == true {  // redundant "== true"
            result = append(result, items[i])
        }
    }
    return result
}

// Idiomatic Go
func activeItems(items []Item) []Item {
    var result []Item  // nil slice, not make
    for _, item := range items {  // range, not index
        if item.Active {  // not "== true"
            result = append(result, item)
        }
    }
    return result
}` },
        { type: 'list', items: [
          '**Accept interfaces, return concrete types** — your function should accept `io.Reader`, not `*os.File`',
          '**Errors first, happy path last** — check errors before proceeding',
          '**Short variable names for short scopes** — `i`, `v`, `k` inside loops is fine',
          '**Meaningful names for long scopes** — `userID` not `u` in a package-level function',
          '**Small interfaces** — prefer `Reader` (1 method) over `FileReadWriter` (10 methods)',
          '**Composition over inheritance** — embed structs, use interfaces',
          '**Make zero values useful** — `var buf bytes.Buffer` should work without initialization',
        ]},
        { type: 'callout', style: 'info', title: 'The Gofmt Rule', content: 'Run `gofmt` (or `goimports`) on every file before committing. There is ONE correct Go formatting style — this eliminates all formatting debates in code review.' },
      ],
      codeExample: `package main\n\nimport "fmt"\n\n// Accept interface (flexible)\ntype Printer interface {\n\tPrint()\n}\n\n// Return concrete type (easy to use)\ntype Document struct {\n\tTitle   string\n\tContent string\n}\n\nfunc (d Document) Print() {\n\tfmt.Printf("=== %s ===\\n%s\\n", d.Title, d.Content)\n}\n\nfunc NewDocument(title, content string) Document {\n\treturn Document{Title: title, Content: content}\n}\n\nfunc PrintAll(printers []Printer) {\n\tfor _, p := range printers {\n\t\tp.Print()\n\t}\n}\n\nfunc main() {\n\tdoc := NewDocument("Go Tips", "Write idiomatic code.")\n\tPrintAll([]Printer{doc})\n}`,
      exercises: [
        {
          id: 'p2l1-ex1', title: 'Refactor to Idiomatic Go',
          prompt: 'Refactor this non-idiomatic code to be idiomatic: it uses `for i := 0; i < len(s); i++` to check if any number is negative. Use `range` and a proper boolean return.',
          startCode: `package main\n\nimport "fmt"\n\nfunc hasNegative(nums []int) bool {\n\tfor i := 0; i < len(nums); i++ {\n\t\tif nums[i] < 0 {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}\n\nfunc main() {\n\tfmt.Println(hasNegative([]int{1, 2, -3, 4}))\n\tfmt.Println(hasNegative([]int{1, 2, 3, 4}))\n}`,
          expectedOutput: 'true\nfalse',
          xpReward: 50,
          hints: ['Replace the for loop with `for _, n := range nums`', 'The logic remains the same — just more readable'],
        },
      ],
      quiz: [
        { question: 'What does "accept interfaces, return concrete types" mean?', options: ['Function params should be interfaces for flexibility; return values should be concrete for clarity', 'Always return interfaces', 'Never use concrete types', 'Only for exported functions'], correct: 0, explanation: 'Accepting interfaces in parameters makes functions flexible — callers can pass anything that satisfies the interface. Returning concrete types makes it easy for callers to access all fields and methods.' },
        { question: 'What is gofmt?', options: ['Go\'s canonical code formatter — one style for all Go code', 'A debugging tool', 'A linter', 'A documentation generator'], correct: 0, explanation: 'gofmt automatically formats Go code to follow the official style. Unlike most languages, there is exactly ONE correct Go formatting. This eliminates style debates.' },
        { question: 'In idiomatic Go, should you write `if active == true`?', options: ['No — write `if active` directly', 'Yes — for clarity', 'Only for exported conditions', 'Only in tests'], correct: 0, explanation: 'In Go (and most languages), `if condition == true` is redundant. Just `if condition` is clearer and idiomatic.' },
        { question: 'What makes a zero value "useful"?', options: ['The type works correctly without explicit initialization', 'The type equals 0', 'The type has a default constructor', 'The type implements String()'], correct: 0, explanation: '`var buf bytes.Buffer` should be immediately usable without calling any constructor. Go types should be designed so their zero value is a valid, useful state.' },
      ],
      commonMistakes: ['Using Java/C++ patterns in Go (getters/setters, AbstractFactoryBuilder...)', 'Not running gofmt before committing', 'Making interfaces too large', 'Using panic for error handling instead of returning errors'],
    },
    {
      id: 'p2-l2', phase: 2, lesson: 2,
      title: 'Testing Patterns', subtitle: 'Table-driven tests, mocks, and testable architecture',
      xpReward: 120, bossLesson: false,
      theory: [
        { type: 'section', icon: '🧪', content: 'Advanced Go Testing', color: 'cyan' },
        { type: 'text', content: 'Professional Go testing goes beyond basic test functions. Learn the patterns used in Google, Uber, and other companies\' Go codebases.' },
        { type: 'code', content: `// Testify for better assertions
import "github.com/stretchr/testify/assert"

func TestCalculator(t *testing.T) {
    assert.Equal(t, 5, Add(2, 3), "2+3 should be 5")
    assert.NotNil(t, result)
    assert.Contains(t, response, "success")
}

// Mocking with interfaces
type DataStore interface {
    GetUser(id int) (*User, error)
    SaveUser(*User) error
}

type MockStore struct {
    users map[int]*User
}

func (m *MockStore) GetUser(id int) (*User, error) {
    user, ok := m.users[id]
    if !ok { return nil, errors.New("not found") }
    return user, nil
}

// Test with mock instead of real database
func TestUserService(t *testing.T) {
    store := &MockStore{users: map[int]*User{1: {Name: "Alice"}}}
    svc := NewUserService(store)
    user, err := svc.GetUserProfile(1)
    assert.NoError(t, err)
    assert.Equal(t, "Alice", user.Name)
}` },
      ],
      codeExample: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Testing patterns - see theory")\n}`,
      exercises: [],
      quiz: [
        { question: 'What is a "test double" or "mock"?', options: ['A fake implementation of an interface for testing', 'Running the same test twice', 'A copy of production code', 'A benchmark'], correct: 0, explanation: 'A mock is a test double — a fake implementation of an interface that lets you test code without real dependencies (database, API, etc.).' },
        { question: 'Why define dependencies as interfaces in Go?', options: ['Makes code testable by allowing mock implementations', 'Required by the compiler', 'For performance', 'To use composition'], correct: 0, explanation: 'When you depend on an interface rather than a concrete type, tests can inject mock implementations. This is the foundation of testable Go architecture.' },
        { question: 'What is a table-driven test?', options: ['A list of input/output pairs tested in a loop', 'A test using SQL tables', 'A test with multiple goroutines', 'A visual test'], correct: 0, explanation: 'Table-driven tests define test cases as a slice of structs (name, input, expected output), loop over them, and use t.Run(). This is idiomatic Go.' },
        { question: 'What does `t.Cleanup(func(){})` do?', options: ['Registers a cleanup function to run after the test', 'Clears test output', 'Resets global state', 'Runs before the test'], correct: 0, explanation: '`t.Cleanup` registers a function to run when the test (and its subtests) complete. It replaces the older defer pattern for test cleanup.' },
      ],
      commonMistakes: ['Testing implementation details instead of behavior', 'Not using interfaces for external dependencies', 'Shared state between tests (tests must be independent)', 'Not using t.Parallel() for tests that can run concurrently'],
    },
    // Phase 2 lessons 3-8 skeleton
    ...Array.from({length: 6}, (_, i) => ({
      id: `p2-l${i+3}`, phase: 2, lesson: i+3,
      title: ['Clean Code', 'Composition Patterns', 'Error Wrapping', 'Logging', 'Benchmarking', 'BOSS BATTLE'][i],
      subtitle: ['Readable, maintainable Go', 'Favor composition over inheritance', 'Production error handling', 'Structured logging with slog', 'Profiling and optimization', 'Phase 2 Final Challenge'][i],
      xpReward: [80, 90, 90, 100, 110, 750][i],
      bossLesson: i === 5,
      theory: [{ type: 'callout', style: 'info', title: 'Coming Soon', content: `This lesson unlocks automatically as you progress through Phase 2. Complete lessons 1-2 first!` }],
      codeExample: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Coming soon!")\n}',
      exercises: [], quiz: [], commonMistakes: [],
    })),
  ];

  /* ================================================================
     PHASE 3 — APIs (2 full lessons + stubs)
     ================================================================ */
  const phase3 = [
    {
      id: 'p3-l1', phase: 3, lesson: 1,
      title: 'What is an API?', subtitle: 'From zero to understanding the internet',
      xpReward: 80, bossLesson: false,
      theory: [
        { type: 'section', icon: '🌐', content: 'APIs Explained Simply', color: 'cyan' },
        { type: 'text', content: 'An **API** (Application Programming Interface) is a contract between two programs. It says: "If you ask me THIS way, I\'ll respond THAT way." That\'s it.' },
        { type: 'callout', style: 'info', title: 'Real World Analogy', content: 'A waiter in a restaurant is an API. You (client) tell the waiter (API) what you want. The waiter goes to the kitchen (server). The kitchen prepares your food (processes request). The waiter brings your food back (response). You never enter the kitchen.' },
        { type: 'code', content: `// How an HTTP API call looks in Go
resp, err := http.Get("https://api.github.com/users/golang")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()

// Parse the JSON response
var user struct {
    Login     string \`json:"login"\`
    Name      string \`json:"name"\`
    Followers int    \`json:"followers"\`
}
json.NewDecoder(resp.Body).Decode(&user)
fmt.Printf("%s has %d followers\\n", user.Name, user.Followers)` },
        { type: 'section', icon: '🔄', content: 'The HTTP Request-Response Cycle', color: 'green' },
        { type: 'memory', title: 'HTTP Request-Response', content: `Client (Browser/App)         Server (Your Go API)
      │                                    │
      │── GET /api/users ────────────────→ │
      │   Headers: Accept: application/json │
      │                                    │
      │ ← 200 OK ────────────────────────── │
      │   Content-Type: application/json   │
      │   Body: [{"id":1,"name":"Alice"}]  │
      │                                    │
      │── POST /api/users ───────────────→ │
      │   Body: {"name":"Bob"}             │
      │                                    │
      │ ← 201 Created ─────────────────── │
      │   Body: {"id":2,"name":"Bob"}      │` },
        { type: 'list', items: [
          '**HTTP Methods**: GET (read), POST (create), PUT (update), DELETE (remove), PATCH (partial update)',
          '**Status Codes**: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error',
          '**Headers**: Metadata about the request/response (Content-Type, Authorization, Accept)',
          '**Body**: The actual data (usually JSON)',
          '**Base URL**: `https://api.example.com/v1`',
          '**Endpoint**: `/users`, `/users/42`, `/users/42/orders`',
        ]},
      ],
      codeExample: `package main\n\nimport (\n\t"encoding/json"\n\t"fmt"\n\t"net/http"\n\t"log"\n)\n\nfunc main() {\n\t// Make a real API call to GitHub\n\tresp, err := http.Get("https://api.github.com/repos/golang/go")\n\tif err != nil {\n\t\tlog.Fatal(err)\n\t}\n\tdefer resp.Body.Close()\n\n\tvar repo struct {\n\t\tName  string \`json:"name"\`\n\t\tStars int    \`json:"stargazers_count"\`\n\t}\n\tjson.NewDecoder(resp.Body).Decode(&repo)\n\tfmt.Printf("%s: %d stars\\n", repo.Name, repo.Stars)\n}`,
      exercises: [
        {
          id: 'p3l1-ex1', title: 'HTTP Status Codes',
          prompt: 'Print the following HTTP status codes and their meanings: 200, 404, 500 on separate lines in the format "200: OK"',
          startCode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tcodes := map[int]string{\n\t\t200: "OK",\n\t\t404: "Not Found",\n\t\t500: "Internal Server Error",\n\t}\n\t// Print each code and its meaning\n}',
          expectedOutput: '200: OK\n404: Not Found\n500: Internal Server Error',
          xpReward: 30,
          hints: ['Use a for loop over the map', 'fmt.Printf("%d: %s\\n", code, meaning)', 'Maps iterate in random order — you may need to sort the keys'],
        },
      ],
      quiz: [
        { question: 'What does REST stand for?', options: ['Representational State Transfer', 'Remote Endpoint Service Transfer', 'Reliable Exchange of State and Transfer', 'Real-time Event Streaming Technology'], correct: 0, explanation: 'REST (Representational State Transfer) is an architectural style for distributed hypermedia systems. RESTful APIs use HTTP methods and URLs to represent resources and actions.' },
        { question: 'What HTTP status code means "resource not found"?', options: ['404', '400', '500', '403'], correct: 0, explanation: '404 Not Found means the requested resource doesn\'t exist. 400 is Bad Request, 500 is Server Error, 403 is Forbidden (you don\'t have permission).' },
        { question: 'What does JSON stand for?', options: ['JavaScript Object Notation', 'Java Serialized Object Notation', 'JavaScript Optional Notation', 'Just Simple Object Notation'], correct: 0, explanation: 'JSON (JavaScript Object Notation) is a lightweight data format using key-value pairs and arrays. Despite "JavaScript" in the name, it\'s language-independent and the most common API data format.' },
        { question: 'What HTTP method is used to CREATE a new resource?', options: ['POST', 'GET', 'PUT', 'CREATE'], correct: 0, explanation: 'POST is used to create new resources. GET reads, PUT/PATCH updates, DELETE removes. This mapping is the convention in REST APIs (though not technically required).' },
      ],
      commonMistakes: ['Using GET for state-changing operations (should be POST/PUT/DELETE)', 'Returning 200 for errors (should return 4xx or 5xx)', 'Not setting Content-Type header', 'Exposing sensitive data in URLs instead of request body'],
    },
    {
      id: 'p3-l2', phase: 3, lesson: 2,
      title: 'Your First Go API', subtitle: 'net/http from scratch — no framework needed',
      xpReward: 120, bossLesson: false,
      theory: [
        { type: 'section', icon: '🔌', content: 'net/http — The Standard Library HTTP Package', color: 'cyan' },
        { type: 'code', content: `package main

import (
    "encoding/json"
    "net/http"
    "fmt"
)

// Handler function signature — every handler looks like this
func helloHandler(w http.ResponseWriter, r *http.Request) {
    // w = where you write the response
    // r = the incoming request

    // Set response headers
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusOK) // 200

    // Write response body
    json.NewEncoder(w).Encode(map[string]string{
        "message": "Hello, Go API!",
    })
}

func main() {
    // Register route → handler
    http.HandleFunc("/hello", helloHandler)
    http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintln(w, \`{"status":"ok"}\`)
    })

    // Start server
    fmt.Println("Server running on :8080")
    http.ListenAndServe(":8080", nil)  // nil = use default mux
}` },
      ],
      codeExample: `package main\n\nimport (\n\t"encoding/json"\n\t"net/http"\n\t"fmt"\n)\n\ntype HealthResponse struct {\n\tStatus  string \`json:"status"\`\n\tVersion string \`json:"version"\`\n}\n\nfunc healthHandler(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tjson.NewEncoder(w).Encode(HealthResponse{\n\t\tStatus:  "ok",\n\t\tVersion: "1.0.0",\n\t})\n}\n\nfunc main() {\n\thttp.HandleFunc("/health", healthHandler)\n\tfmt.Println("API running on :8080")\n\thttp.ListenAndServe(":8080", nil)\n}`,
      exercises: [],
      quiz: [
        { question: 'What does `http.ResponseWriter` allow you to do?', options: ['Write headers and body to the HTTP response', 'Read the HTTP request', 'Handle errors', 'Route requests'], correct: 0, explanation: 'http.ResponseWriter is the interface for writing HTTP responses. You use it to set headers, write status codes, and write the response body.' },
        { question: 'How do you start an HTTP server on port 8080?', options: ['http.ListenAndServe(":8080", nil)', 'http.Start(8080)', 'http.Server(8080).Start()', 'net.Listen("tcp", 8080)'], correct: 0, explanation: '`http.ListenAndServe(addr, handler)` starts the server. Passing nil as handler uses the default ServeMux (where you register routes with http.HandleFunc).' },
        { question: 'What is a ServeMux?', options: ['An HTTP request router that maps paths to handlers', 'A multiplexer for channels', 'A load balancer', 'A connection pool'], correct: 0, explanation: 'ServeMux is Go\'s HTTP request multiplexer (router). It matches incoming request URLs to registered handlers. The default mux is `http.DefaultServeMux`.' },
        { question: 'What should you set before writing the response body?', options: ['Headers (Content-Type, status code)', 'Nothing — just write the body', 'The request method', 'The URL'], correct: 0, explanation: 'HTTP headers must be set BEFORE writing the body. Once you call Write() or WriteHeader(), headers are sent and cannot be changed.' },
      ],
      commonMistakes: ['Writing body before headers — causes superfluous response.WriteHeader() warnings', 'Not closing the request body on the client side', 'Not handling errors from http.ListenAndServe', 'Using the default mux in production — prefer custom mux or a router like chi'],
    },
    // Phase 3 lessons 3-15 stubs
    ...Array.from({length: 13}, (_, i) => ({
      id: `p3-l${i+3}`, phase: 3, lesson: i+3,
      title: ['JSON & Structs', 'URL Routing', 'Middleware', 'Authentication', 'JWT', 'Hello World API', 'Todo API', 'Auth API', 'URL Shortener', 'Chat API', 'Rate Limiting', 'File Upload', 'BOSS BATTLE'][i],
      subtitle: 'Coming soon — continue progressing!',
      xpReward: 100 + i * 20,
      bossLesson: i === 12,
      theory: [{ type: 'callout', style: 'info', title: 'Locked', content: 'Complete earlier lessons to unlock this content!' }],
      codeExample: 'package main\n\nimport "fmt"\n\nfunc main() { fmt.Println("Coming soon!") }',
      exercises: [], quiz: [], commonMistakes: [],
    })),
  ];

  /* ── Phases 4-6 stubs ────────────────────────────────────────── */
  const phase4 = Array.from({length: 8}, (_, i) => ({
    id: `p4-l${i+1}`, phase: 4, lesson: i+1,
    title: ['SQL Fundamentals', 'PostgreSQL in Go', 'CRUD Operations', 'Transactions', 'Indexes & Optimization', 'ORM vs Raw SQL', 'Migrations', 'BOSS BATTLE'][i],
    subtitle: 'Database mastery coming soon!',
    xpReward: 120 + i * 30,
    bossLesson: i === 7,
    theory: [{ type: 'callout', style: 'info', title: 'Phase 4 Locked', content: 'Complete Phase 3 to unlock Databases!' }],
    codeExample: 'package main\n\nimport "fmt"\n\nfunc main() { fmt.Println("Phase 4!") }',
    exercises: [], quiz: [], commonMistakes: [],
  }));

  const phase5 = Array.from({length: 12}, (_, i) => ({
    id: `p5-l${i+1}`, phase: 5, lesson: i+1,
    title: ['Project Architecture', 'Clean Architecture', 'Repository Pattern', 'Dependency Injection', 'Configuration', 'Structured Logging', 'Middleware Design', 'Redis & Caching', 'Background Jobs', 'Docker', 'CI/CD Basics', 'BOSS BATTLE'][i],
    subtitle: 'Production engineering coming soon!',
    xpReward: 150 + i * 30,
    bossLesson: i === 11,
    theory: [{ type: 'callout', style: 'info', title: 'Phase 5 Locked', content: 'Complete Phase 4 to unlock Production Backend!' }],
    codeExample: 'package main\n\nimport "fmt"\n\nfunc main() { fmt.Println("Phase 5!") }',
    exercises: [], quiz: [], commonMistakes: [],
  }));

  const phase6 = Array.from({length: 6}, (_, i) => ({
    id: `p6-l${i+1}`, phase: 6, lesson: i+1,
    title: ['Enterprise Codebases', 'Finding Entry Points', 'Tracing Request Flow', 'Reading Abstractions', 'Debugging Strategies', 'BOSS BATTLE'][i],
    subtitle: 'Code navigation mastery coming soon!',
    xpReward: 200 + i * 50,
    bossLesson: i === 5,
    theory: [{ type: 'callout', style: 'info', title: 'Phase 6 Locked', content: 'Complete Phase 5 to unlock Enterprise Code Reading!' }],
    codeExample: 'package main\n\nimport "fmt"\n\nfunc main() { fmt.Println("Phase 6!") }',
    exercises: [], quiz: [], commonMistakes: [],
  }));

  /* ── All Lessons Flat List ────────────────────────────────────── */
  const ALL_LESSONS = [...phase1, ...phase2, ...phase3, ...phase4, ...phase5, ...phase6];

  /* ── Lookup Helpers ─────────────────────────────────────────── */
  function getLesson(id) {
    return ALL_LESSONS.find(l => l.id === id) || null;
  }

  function getLessonsByPhase(phase) {
    return ALL_LESSONS.filter(l => l.phase === phase);
  }

  function getPhase(phaseNum) {
    return PHASES.find(p => p.id === phaseNum) || null;
  }

  function getNextLesson(currentId) {
    const idx = ALL_LESSONS.findIndex(l => l.id === currentId);
    return idx >= 0 && idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
  }

  function getPrevLesson(currentId) {
    const idx = ALL_LESSONS.findIndex(l => l.id === currentId);
    return idx > 0 ? ALL_LESSONS[idx - 1] : null;
  }

  function isPhaseUnlocked(phaseNum, playerLevel) {
    const phase = getPhase(phaseNum);
    return phase ? playerLevel >= phase.unlockLevel : false;
  }

  function isLessonUnlocked(lessonId, completedLessons, playerLevel) {
    const lesson = getLesson(lessonId);
    if (!lesson) return false;
    // Phase unlock check
    if (!isPhaseUnlocked(lesson.phase, playerLevel)) return false;
    // First lesson of each phase always unlocked if phase is unlocked
    if (lesson.lesson === 1) return true;
    // Otherwise, previous lesson must be complete
    const prevLesson = getPrevLesson(lessonId);
    if (!prevLesson) return true;
    // Boss lessons require all previous lessons complete
    return completedLessons.includes(prevLesson.id);
  }

  return {
    PHASES,
    ALL_LESSONS,
    getLesson,
    getLessonsByPhase,
    getPhase,
    getNextLesson,
    getPrevLesson,
    isPhaseUnlocked,
    isLessonUnlocked,
  };

})();
