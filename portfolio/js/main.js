/* =========================================================
   main.js
   Shared behaviour for every page: mobile navigation,
   footer year, scroll-triggered reveals, the homepage
   terminal "typing" effect, and the About page skill bars.
   Demonstrates: event handling, DOM manipulation, arrays,
   functions, dynamic content updates.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  stampFooterYear();
  initScrollReveal();
  initTerminalTyping();
  initSkillBars();
});

/* ---------- Mobile navigation toggle ---------- */
function initMobileNav() {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close the menu automatically once a link is chosen (small UX touch)
  links.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Footer year (dynamic content update) ---------- */
function stampFooterYear() {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------- Scroll-triggered reveal animation ---------- */
function initScrollReveal() {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- Homepage hero terminal typing effect ---------- */
function initTerminalTyping() {
  var terminal = document.getElementById("heroTerminal");
  if (!terminal) return;

  // Each array entry becomes one typed line. Keeping this as an
  // array + a small function loop is a deliberate, visible example
  // of "arrays and functions" driving dynamic content.
  var script = [
    { prompt: "whoami", output: "Samuel Udemagwuna — Level 100 Data Science student" },
    { prompt: "cat status.txt", output: "Building this site for COS 106: Introduction to Web Technologies" },
    { prompt: "ls skills/", output: "html.css  css.css  javascript.js  responsive-design/" }
  ];

  var body = document.createElement("div");
  body.className = "terminal-body";
  terminal.appendChild(body);

  var lineIndex = 0;

  function typeNextLine() {
    if (lineIndex >= script.length) {
      var cursorLine = document.createElement("div");
      cursorLine.className = "line";
      cursorLine.innerHTML = '<span class="prompt-sym">$</span><span class="type-cursor">&nbsp;</span>';
      body.appendChild(cursorLine);
      return;
    }

    var entry = script[lineIndex];
    var promptLine = document.createElement("div");
    promptLine.className = "line";
    promptLine.innerHTML = '<span class="prompt-sym">$</span>' + entry.prompt;
    body.appendChild(promptLine);

    var outputLine = document.createElement("div");
    outputLine.className = "line muted";
    body.appendChild(outputLine);

    var charIndex = 0;
    var typeChar = setInterval(function () {
      outputLine.textContent = entry.output.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex >= entry.output.length) {
        clearInterval(typeChar);
        lineIndex++;
        setTimeout(typeNextLine, 320);
      }
    }, 16);
  }

  typeNextLine();
}

/* ---------- About page: animate skill bars into view ---------- */
function initSkillBars() {
  var rows = document.querySelectorAll(".skill-row");
  if (!rows.length) return;

  if (!("IntersectionObserver" in window)) {
    rows.forEach(function (row) { row.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  rows.forEach(function (row) { observer.observe(row); });
}
