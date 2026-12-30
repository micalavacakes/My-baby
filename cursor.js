(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cursor = document.createElement("div");
  cursor.className = "flower-cat-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `<svg class="cursor-flower-cat" viewBox="0 0 72 72">
    <g stroke="#884a4c" stroke-width="2.4" stroke-linejoin="round">
      <ellipse cx="36" cy="13" rx="8" ry="13" fill="#f7c4d2"/>
      <ellipse cx="51" cy="19" rx="8" ry="13" transform="rotate(45 51 19)" fill="#ffd7df"/>
      <ellipse cx="57" cy="36" rx="8" ry="13" transform="rotate(90 57 36)" fill="#f8baca"/>
      <ellipse cx="51" cy="53" rx="8" ry="13" transform="rotate(135 51 53)" fill="#ffd7df"/>
      <ellipse cx="36" cy="59" rx="8" ry="13" fill="#f7c4d2"/>
      <ellipse cx="21" cy="53" rx="8" ry="13" transform="rotate(45 21 53)" fill="#ffd7df"/>
      <ellipse cx="15" cy="36" rx="8" ry="13" transform="rotate(90 15 36)" fill="#f8baca"/>
      <ellipse cx="21" cy="19" rx="8" ry="13" transform="rotate(135 21 19)" fill="#ffd7df"/>
    </g>
    <g fill="none" stroke="#d88d9e" stroke-width="1.5" stroke-linecap="round">
      <path d="M34 8q-4 5 0 9m5-9q4 5 0 9M54 17q-6 0-8 5m13 1q-6 0-8 5M58 39q-5-3-9 0m8 5q-5 3-9 0M51 57q-2-5-7-5m3 12q-2-5-7-5M33 62q4-5 0-9m-5 9q-4-5 0-9M17 55q6 0 8-5m-13-1q6 0 8-5M14 33q5 3 9 0m-8-5q5-3 9 0M21 15q2 5 7 5m-3-12q2 5 7 5"/>
    </g>
    <g class="cursor-sprout" stroke="#884a4c" stroke-width="2.8" stroke-linejoin="round">
      <path d="M36 29V13" fill="none" stroke="#638c58" stroke-linecap="round"/>
      <path d="M35 21C19 7 14 19 24 26c5 3 9 1 11-2m2-3C53 7 58 19 48 26c-5 3-9 1-11-2" fill="#b8dc76"/>
      <path d="M27 19l8 5m10-5-8 5" fill="none" stroke="#78a75e" stroke-width="2" stroke-linecap="round"/>
    </g>
    <path d="M15 37 17 24l12 9a19 19 0 0 1 14 0l12-9 2 13c4 15-8 26-21 26S11 52 15 37Z" fill="#ffc47f" stroke="#884a4c" stroke-width="3" stroke-linejoin="round"/>
    <path d="m19 34 1-6 6 5m27 1-1-6-6 5" fill="#f78da2" stroke="#884a4c" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M18 45c2-3 7-3 9 0-1 4-7 5-9 0m27 0c2-3 7-3 9 0-1 4-7 5-9 0" fill="#f38a9a"/>
    <ellipse cx="28" cy="42" rx="2.2" ry="2.8" fill="#533a35"/><ellipse cx="44" cy="42" rx="2.2" ry="2.8" fill="#533a35"/>
    <path d="m34 46 4 0-2 2.5z" fill="#aa5b62"/>
    <path d="M36 48.5c-1 3-4 3-5 1m5-1c1 3 4 3 5 1" fill="none" stroke="#884a4c" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
  document.body.append(cursor);

  let lastPaw = 0;
  let hoveredTarget = null;
  const pawMarks = ["✿", "✧", "♡"];

  function makeEffect(className, symbol, x, y, xOffset = 0, yOffset = 0) {
    const effect = document.createElement("span");
    effect.className = className;
    effect.textContent = symbol;
    effect.style.left = `${x}px`;
    effect.style.top = `${y}px`;
    effect.style.setProperty("--x", `${xOffset}px`);
    effect.style.setProperty("--y", `${yOffset}px`);
    document.body.append(effect);
    effect.addEventListener("animationend", () => effect.remove(), { once: true });
  }

  document.addEventListener("pointermove", (event) => {
    const activeDialog = document.querySelector("dialog:modal");
    const cursorLayer = activeDialog || document.body;
    if (cursor.parentElement !== cursorLayer) cursorLayer.append(cursor);

    cursor.style.setProperty("--cursor-x", `${event.clientX - 18}px`);
    cursor.style.setProperty("--cursor-y", `${event.clientY - 18}px`);

    const target = event.target instanceof Element
      ? event.target.closest("a, button, [role='button'], input:not([type='file'])")
      : null;
    if (target !== hoveredTarget) {
      hoveredTarget = target;
      cursor.classList.toggle("is-hover", Boolean(target));
    }

    if (reducedMotion) return;
    const now = performance.now();
    if (now - lastPaw < 85) return;
    lastPaw = now;
    const mark = pawMarks[Math.floor(Math.random() * pawMarks.length)];
    makeEffect("cursor-paw", mark, event.clientX, event.clientY);
  }, { passive: true });

  if (!reducedMotion) {
    document.addEventListener("pointerdown", (event) => {
      const offsets = [[-10, -13], [11, -9], [-13, 9], [12, 12]];
      offsets.forEach(([x, y], index) => {
        makeEffect("cursor-heart", index % 2 ? "✦" : "♡", event.clientX, event.clientY, x, y);
      });
    }, { passive: true });
  }
})();
