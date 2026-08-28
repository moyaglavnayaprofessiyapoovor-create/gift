(() => {
  "use strict";

  /* ===========================================================
     ⚠️ ВСТАВЬТЕ СЮДА СТРОКИ СТИХОТВОРЕНИЯ
     Каждая строка — отдельный элемент массива.
     Пустую строку "" используйте, чтобы обозначить
     пропуск между строфами (небольшой отступ).
     Пример структуры (замените на настоящие строки):
     const poemLines = [
       "Заметался пожар голубой,",
       "Позабылись родимые дали.",
       "",
       "Первая строка второй строфы,",
       "вторая строка второй строфы.",
     ];
     =========================================================== */
  const poemLines = [
  "Заметался пожар голубой,",
  "Позабылись родимые дали.",
  "В первый раз я запел про любовь,",
  "В первый раз отрекаюсь скандалить.",
  "",
  "Был я весь — как запущенный сад,",
  "Был на женщин и зелие падкий.",
  "Разонравилось пить и плясать",
  "И терять свою жизнь без оглядки.",
  "",
  "Мне бы только смотреть на тебя,",
  "Видеть глаз златокарий омут,",
  "И чтоб, прошлое не любя",
  "Ты уйти не смогла к другому.",
  "",
  "Поступь нежная, лёгкий стан,",
  "Если б знала ты сердцем упорным,",
  "Как умеет любить хулиган,",
  "Как умеет он быть покорным.",
  "",
  "Я б навеки забыл кабаки",
  "И стихи бы писать забросил.",
  "Только б тонко касаться руки,",
  "И волос твоих цветом в осень.",
  "",
  "Я б навеки пошел за тобой",
  "Хоть в свои, хоть в чужие дали…",
  "В первый раз я запел про любовь,",
  "В первый раз отрекаюсь скандалить."
];

  /* ===========================================================
     НАСТРОЙКИ ПУТЕЙ К ФАЙЛАМ
     Положите свои файлы в папку assets/ с этими именами —
     ничего больше менять не нужно.
     =========================================================== */
  const AUDIO_SRC = "assets/poem-audio.mp3";
  const VINYL_IMG_SRC = "assets/vinyl.png";

  /* ===========================================================
     Слова вокруг главной фразы (сцена 1)
     =========================================================== */
  const orbitWords = [
    "красивая", "нежная", "милая", "любимая", "родная",
    "особенная", "прекрасная", "искренняя", "смешная", "заботливая",
    "невероятная", "волшебная", "неповторимая", "загадочная", "солнечная",
    "добрая", "ласковая", "уютная", "очаровательная", "безумная",
    "желанная", "чудесная", "удивительная", "яркая", "тёплая",
    "настоящая", "лучшая", "незабываемая", "бесценная", "моя",
    "спокойная", "единственная", "сказочная", "манящая", "трепетная", "самая-самая", 
    "приятная", "сказочная", "сияющая", "ароматная", "настоящая", "справедливая"
    ,"живая"
  ];
  // На маленьких экранах используем часть списка, чтобы слова
  // не теснились и не перекрывали друг друга.
  const orbitWordsMobile = orbitWords.slice(0, 16);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===========================================================
     SCENE MANAGER
     =========================================================== */
  const scenes = {
    1: document.getElementById("scene-1"),
    2: document.getElementById("scene-2"),
    3: document.getElementById("scene-3"),
  };

  let currentScene = 1;

  function goToScene(n){
    if (n === currentScene) return;
    scenes[currentScene].classList.remove("is-active");
    scenes[n].classList.add("is-active");
    currentScene = n;

    if (n === 2) startPoemScene();
    if (n === 3) startFinaleScene();
  }

  scenes[1].classList.add("is-active");

  /* ===========================================================
     SCENE 1 — floating words + hero + heart gate
     =========================================================== */
  function initScene1(){
    const heroPhrase = document.getElementById("hero-phrase");
    const wordsField = document.getElementById("words-field");
    const heartGate = document.getElementById("heart-gate");
    const gateLabel = document.getElementById("gate-label");

    // 1. Hero phrase fades in first
    setTimeout(() => heroPhrase.classList.add("is-visible"), 300);

    // 2. Build floating words, positioned to avoid center safe-zone
    const wordEls = [];
    const isNarrow = window.innerWidth < 720;
    const words = isNarrow ? orbitWordsMobile : orbitWords;

    const placed = [];

    words.forEach((word, i) => {
      const el = document.createElement("span");
      el.className = "floating-word";
      el.textContent = word;

      const pos = pickPosition(isNarrow, placed);
      placed.push(pos);
      el.style.top = pos.top + "%";
      // Anchor from the edge the word sits closer to, so long words
      // grow away from the screen edge instead of overflowing it.
      if (pos.left > 50){
        el.style.right = (100 - pos.left) + "%";
      } else {
        el.style.left = pos.left + "%";
      }
      el.style.setProperty("--word-opacity", pos.opacity);
      el.style.fontSize = pos.size + "rem";

      wordsField.appendChild(el);
      wordEls.push(el);
    });

    // 3. Stagger words in, after hero settles — some earlier, some later
    const revealStart = 1300;
    const stagger = isNarrow ? 160 : 130;
    wordEls.forEach((el, i) => {
      const delay = revealStart + i * stagger + Math.random() * 220;
      setTimeout(() => el.classList.add("is-in"), delay);
    });

    // 4. After all words have shown for a while, fade them out
    //    and settle the hero phrase into its smaller resting size.
    const fadeOutStart = revealStart + wordEls.length * stagger + 2600;
    setTimeout(() => {
      wordEls.forEach((el) => {
        el.classList.remove("is-in");
        el.classList.add("is-out");
      });
      heroPhrase.classList.add("is-settled");
    }, fadeOutStart);

    // 5. Reveal heart gate + label
    const gateDelay = fadeOutStart + 1400;
    setTimeout(() => {
      heartGate.classList.add("is-visible");
      gateLabel.classList.add("is-visible");
    }, gateDelay);

    // cleanup words from DOM after they've faded, keeps it light
    setTimeout(() => {
      wordEls.forEach((el) => el.remove());
    }, fadeOutStart + 2200);
  }

  function pickPosition(isNarrow, placed){
    // Keep a "safe zone" clear around the center where the hero phrase sits.
    const zones = isNarrow
      ? [
          { left: [4, 22], top: [8, 20] },
          { left: [62, 92], top: [8, 20] },
          { left: [4, 18], top: [24, 34] },
          { left: [72, 94], top: [24, 34] },
          { left: [24, 38], top: [16, 26] },
          { left: [60, 76], top: [16, 26] },
          { left: [2, 15], top: [40, 52] },
          { left: [80, 96], top: [40, 52] },
          { left: [2, 16], top: [62, 74] },
          { left: [72, 94], top: [62, 74] },
          { left: [24, 38], top: [70, 80] },
          { left: [58, 74], top: [70, 80] },
          { left: [4, 16], top: [80, 92] },
          { left: [70, 92], top: [80, 92] },
        ]
      : [
          { left: [3, 18], top: [8, 22] },
          { left: [80, 96], top: [8, 22] },
          { left: [3, 18], top: [66, 88] },
          { left: [80, 96], top: [66, 88] },
          { left: [28, 42], top: [5, 15] },
          { left: [58, 72], top: [5, 15] },
          { left: [28, 42], top: [83, 93] },
          { left: [58, 72], top: [83, 93] },
          { left: [3, 13], top: [35, 46] },
          { left: [87, 97], top: [35, 46] },
          { left: [3, 13], top: [54, 64] },
          { left: [87, 97], top: [54, 64] },
          { left: [18, 28], top: [16, 27] },
          { left: [72, 82], top: [16, 27] },
          { left: [18, 28], top: [73, 84] },
          { left: [72, 82], top: [73, 84] },
          { left: [16, 26], top: [45, 55] },
          { left: [74, 84], top: [45, 55] },
        ];

    // Try a handful of candidates and keep the one furthest from
    // already-placed words, so short-word clusters don't overlap.
    const minDist = isNarrow ? 11 : 10;
    let best = null;
    let bestScore = -1;
    for (let attempt = 0; attempt < 26; attempt++){
      const zone = zones[Math.floor(Math.random() * zones.length)];
      const left = rand(zone.left[0], zone.left[1]);
      const top = rand(zone.top[0], zone.top[1]);

      let nearest = Infinity;
      for (let j = 0; j < (placed ? placed.length : 0); j++){
        const dx = left - placed[j].left;
        const dy = (top - placed[j].top) * 1.4; // weight vertical distance a bit more
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < nearest) nearest = d;
      }
      if (!placed || placed.length === 0) { best = { left, top }; break; }
      if (nearest > bestScore){
        bestScore = nearest;
        best = { left, top };
      }
      if (nearest >= minDist){ break; }
    }

    const size = rand(isNarrow ? 0.72 : 0.8, isNarrow ? 1.15 : 1.5);
    const opacity = rand(0.3, 0.6);
    return { left: best.left, top: best.top, size, opacity };
  }

  function rand(min, max){ return Math.random() * (max - min) + min; }

  document.getElementById("heart-gate").addEventListener("click", () => {
    goToScene(2);
  });

  /* ===========================================================
     SCENE 2 — poem reveal + vinyl audio
     =========================================================== */
  let poemStarted = false;
  let audio = null;
  let audioAvailable = false;

  function startPoemScene(){
    if (poemStarted) return;
    poemStarted = true;

    const linesContainer = document.getElementById("poem-lines");
    const continueBtn = document.getElementById("continue-btn");

    if (poemLines.length === 0){
      const p = document.createElement("p");
      p.className = "poem-placeholder";
      p.textContent = "Добавьте строки стихотворения в script.js (переменная poemLines), и они будут появляться здесь построчно.";
      linesContainer.appendChild(p);
      requestAnimationFrame(() => {
        setTimeout(() => p.classList.add("is-in"), 200);
      });
      setTimeout(() => continueBtn.classList.add("is-visible"), 1800);
      return;
    }

    const lineDelay = 900; // ms between lines, independent of reading/listening speed
    let cursor = 0;

    poemLines.forEach((line, i) => {
      const el = document.createElement("p");
      if (line.trim() === ""){
        el.className = "poem-line is-break";
      } else {
        el.className = "poem-line";
        el.textContent = line;
      }
      linesContainer.appendChild(el);

      setTimeout(() => {
        el.classList.add("is-in");
      }, 300 + i * lineDelay);
    });

    const totalTime = 300 + poemLines.length * lineDelay + 1200;
    setTimeout(() => continueBtn.classList.add("is-visible"), totalTime);
  }

  document.getElementById("continue-btn").addEventListener("click", () => {
    goToScene(3);
  });

  /* --- vinyl --- */
  const vinylBtn = document.getElementById("vinyl");
  const vinylImg = document.getElementById("vinyl-img");
  const vinylFallback = document.getElementById("vinyl-fallback");

  // Check whether the vinyl PNG actually loads; fall back to a drawn record if not.
  vinylImg.addEventListener("error", () => {
    vinylImg.setAttribute("data-missing", "true");
    vinylFallback.classList.add("is-shown");
  });

  audio = new Audio(AUDIO_SRC);
  audio.preload = "none";
  audio.addEventListener("canplaythrough", () => { audioAvailable = true; });
  audio.addEventListener("error", () => { audioAvailable = false; });
  audio.addEventListener("ended", () => {
    vinylBtn.classList.remove("is-playing");
  });

  vinylBtn.addEventListener("click", () => {
    const isPlaying = vinylBtn.classList.contains("is-playing");
    if (isPlaying){
      audio.pause();
      vinylBtn.classList.remove("is-playing");
    } else {
      vinylBtn.classList.add("is-playing");
      const playPromise = audio.play();
      if (playPromise && playPromise.catch){
        playPromise.catch(() => {
          // No audio file present yet — keep the visual spin as a graceful fallback.
        });
      }
    }
  });

  /* ===========================================================
     SCENE 3 — finale text + particles
     =========================================================== */
  let finaleStarted = false;

  function startFinaleScene(){
    if (finaleStarted) return;
    finaleStarted = true;

    const lines = [
      document.getElementById("finale-1"),
      document.getElementById("finale-2"),
      document.getElementById("finale-3"),
      document.getElementById("finale-4"),
    ];

    lines.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => el.classList.add("is-in"), 500 + i * 900);
    });

    if (!reduceMotion){
      spawnParticles();
    }
  }

  function spawnParticles(){
    const field = document.getElementById("finale-particles");
    const count = window.innerWidth < 720 ? 14 : 24;

    for (let i = 0; i < count; i++){
      const p = document.createElement("span");
      p.className = "finale-particle";
      p.style.left = rand(0, 100) + "%";
      p.style.setProperty("--drift", (rand(-40, 40)) + "px");
      const duration = rand(14, 26);
      p.style.animationDuration = duration + "s";
      p.style.animationDelay = (-rand(0, duration)) + "s";
      field.appendChild(p);
    }
  }

  /* ===========================================================
     INIT
     =========================================================== */
  initScene1();
})();
