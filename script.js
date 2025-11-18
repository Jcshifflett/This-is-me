// Typewriter effect with cursor that follows, stops after complete,
// and restarts every 10 seconds
(function () {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const text = "I'M JUDE";
  const typeDelay = 400;      // ms per character
  const restartDelay = 10000; // ms after finishing
  const typoPause = 320;      // pause to show a wrong char before correcting

  // Define 3 typos: key = index of the correct char to be typed next
  // We will type the wrong char first, backspace, then type the correct one.
  const typoMap = new Map([
    [1, "L"], // before the apostrophe
    [3, "X"], // before the space
    [6, "S"], // before the 'D' or 'E'
  ]);

  let i = 0;
  let typosMade;

  function start() {
    i = 0;
    typosMade = new Set();
    el.textContent = "";
    el.classList.add("typing"); // keep cursor visible (blinks via CSS)
    type();
  }

  function type() {
    if (i < text.length) {
      if (typoMap.has(i) && !typosMade.has(i)) {
        typosMade.add(i);
        // Insert wrong character
        el.textContent += typoMap.get(i);
        // Briefly show it, then backspace and insert the correct char
        setTimeout(() => {
          el.textContent = el.textContent.slice(0, -1); // backspace
          el.textContent += text.charAt(i); // correct char
          i++;
          setTimeout(type, typeDelay);
        }, typoPause);
      } else {
        el.textContent += text.charAt(i++);
        setTimeout(type, typeDelay);
      }
    } else {
      // Keep cursor blinking after finishing, then restart after delay
      setTimeout(start, restartDelay);
    }
  }

  start();
})();

// Theme toggle with persistence
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
  updateLabel();

  if (btn) {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      if (next === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      localStorage.setItem('theme', next === 'dark' ? 'dark' : 'light');
      updateLabel();
    });
  }

  function updateLabel() {
    if (!btn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    btn.setAttribute('aria-pressed', String(isDark));
  }
})();
