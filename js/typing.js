(function () {
  const roles = [
    "Web & Full-Stack Developer",
    "Python & Flask Engineer",
    "Custom Business Software Builder",
    "Cyber Security Student"
  ];

  const typingEl = document.getElementById("typing");
  if (!typingEl) return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    typingEl.textContent = roles[0];
    return;
  }

  let wordIndex = 0;
  let letterIndex = roles[0].length;
  let isErasing = true;

  function tick() {
    const currentWord = roles[wordIndex];

    if (!isErasing) {
      if (letterIndex < currentWord.length) {
        letterIndex += 1;
        typingEl.textContent = currentWord.slice(0, letterIndex);
        window.setTimeout(tick, 75);
      } else {
        isErasing = true;
        window.setTimeout(tick, 1800);
      }
    } else {
      if (letterIndex > 0) {
        letterIndex -= 1;
        typingEl.textContent = currentWord.slice(0, letterIndex);
        window.setTimeout(tick, 40);
      } else {
        isErasing = false;
        wordIndex = (wordIndex + 1) % roles.length;
        window.setTimeout(tick, 220);
      }
    }
  }

  typingEl.textContent = roles[0];
  window.setTimeout(tick, 2000);
})();
