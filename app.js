/* ==========================================================================
   Penguin Quiet Hub — Gentle, Zero-Pressure Polar Interactive Card Deck
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Soft Synthesized Web Audio (Zero external files) ---------- */
  const SoundFX = {
    enabled: true,
    ctx: null,

    ensureContext() {
      if (!this.enabled) return null;
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          this.ctx = new AudioCtx();
        }
        if (this.ctx.state === "suspended") {
          this.ctx.resume();
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    },

    tone(freq, duration = 0.14, type = "sine", volume = 0.08, delay = 0, slideTo = null) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) {
          osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    },

    coverPop() {
      this.tone(523.25, 0.13, "triangle", 0.08, 0.0);
      this.tone(659.25, 0.13, "triangle", 0.08, 0.06);
      this.tone(783.99, 0.15, "triangle", 0.08, 0.12);
      this.tone(1046.5, 0.22, "sine", 0.07, 0.18);
    },

    swipe() {
      this.tone(440, 0.12, "sine", 0.05, 0, 660);
    },

    pop() {
      this.tone(360, 0.09, "sine", 0.085, 0, 800);
    },

    penguinBoop() {
      this.tone(520, 0.09, "triangle", 0.07, 0, 690);
      this.tone(690, 0.11, "sine", 0.06, 0.07, 620);
    },

    chomp() {
      this.tone(290, 0.09, "triangle", 0.075, 0, 500);
      this.tone(640, 0.13, "sine", 0.065, 0.09, 820);
    },

    gacha() {
      this.tone(523.25, 0.08, "sine", 0.065, 0.0);
      this.tone(659.25, 0.08, "sine", 0.065, 0.07);
      this.tone(783.99, 0.08, "sine", 0.065, 0.14);
      this.tone(987.77, 0.18, "triangle", 0.07, 0.21);
    },

    charge(pct) {
      const base = 370 + Math.min(pct, 120) * 4.2;
      this.tone(base, 0.12, "sine", 0.075, 0, base * 1.15);
    },

    wiggle() {
      this.tone(420, 0.09, "sine", 0.065, 0, 540);
      this.tone(540, 0.11, "sine", 0.055, 0.08, 460);
    },

    celebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.tone(n, 0.22, "sine", 0.065, i * 0.07));
    }
  };

  /* ---------- Particle & Floating Label Effects ---------- */
  const fxLayer = document.getElementById("fxLayer");

  function burstParticles(x, y, emojis = ["✨", "☁️", "🐧", "🫧", "🍃"], count = 11) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "fx-particle";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const dist = 48 + Math.random() * 86;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 22;
      const rot = (Math.random() - 0.5) * 140;
      const dur = 680 + Math.random() * 380;

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      el.style.setProperty("--rot", `${rot.toFixed(1)}deg`);
      el.style.setProperty("--dur", `${dur.toFixed(0)}ms`);
      el.style.fontSize = `${14 + Math.random() * 11}px`;

      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), dur + 50);
    }
  }

  function floatLabel(x, y, text) {
    const el = document.createElement("div");
    el.className = "fx-float-label";
    el.textContent = text;
    const clampedX = Math.max(84, Math.min(window.innerWidth - 84, x));
    const clampedY = Math.max(96, Math.min(window.innerHeight - 64, y));
    el.style.left = `${clampedX}px`;
    el.style.top = `${clampedY}px`;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  /* ---------- Reusable Penguin SVG Generator ---------- */
  function penguinSVG(className = "") {
    return `
      <svg class="${className}" viewBox="0 0 180 170" width="144" height="136" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="90" cy="152" rx="50" ry="10" fill="#CBE4FA" opacity="0.8"/>
        <ellipse cx="68" cy="144" rx="15" ry="8" fill="#FFAE42" stroke="#E08B1F" stroke-width="2.4"/>
        <ellipse cx="112" cy="144" rx="15" ry="8" fill="#FFAE42" stroke="#E08B1F" stroke-width="2.4"/>
        <path class="penguin-wing-l" d="M40 76 C22 86 22 114 38 118 C46 120 50 108 50 96 Z" fill="#2A3B4D"/>
        <path class="penguin-wing-r" d="M140 76 C158 86 158 114 142 118 C134 120 130 108 130 96 Z" fill="#2A3B4D"/>
        <path d="M90 22 C54 22 36 52 36 92 C36 128 56 146 90 146 C124 146 144 128 144 92 C144 52 126 22 90 22 Z" fill="#2A3B4D"/>
        <path d="M90 42 C78 42 74 50 68 50 C54 50 48 64 48 86 C48 122 64 139 90 139 C116 139 132 122 132 86 C132 64 126 50 112 50 C106 50 102 42 90 42 Z" fill="#FFFFFF"/>
        <path d="M51 86 Q90 99 129 86 L127 98 Q90 111 53 98 Z" fill="#3B9EFF"/>
        <path d="M107 95 L119 93 L123 117 L109 114 Z" fill="#2484E6"/>
        <g class="penguin-eyes-normal">
          <circle cx="71" cy="65" r="5" fill="#1F2E3D"/>
          <circle cx="109" cy="65" r="5" fill="#1F2E3D"/>
          <circle cx="69.4" cy="63.2" r="1.7" fill="#FFFFFF"/>
          <circle cx="107.4" cy="63.2" r="1.7" fill="#FFFFFF"/>
        </g>
        <g class="penguin-eyes-happy">
          <path d="M64 66 Q71 58 78 66" stroke="#1F2E3D" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M102 66 Q109 58 116 66" stroke="#1F2E3D" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        </g>
        <path d="M81 73 Q90 69 99 73 Q90 84 81 73 Z" fill="#FFAE42" stroke="#E08B1F" stroke-width="1.8" stroke-linejoin="round"/>
        <ellipse cx="60" cy="74" rx="5.5" ry="3.2" fill="#9ED4FF" opacity="0.65"/>
        <ellipse cx="120" cy="74" rx="5.5" ry="3.2" fill="#9ED4FF" opacity="0.65"/>
      </svg>
    `;
  }

  /* ---------- Gentle, Zero-Pressure Content (Zero "Zoe" after cover!) ---------- */
  const WORRY_BUBBLES = [
    { label: "好累", emoji: "☁️", bg: "#dff1ff", edge: "#b7dcff" },
    { label: "沉沉的", emoji: "🫧", bg: "#dff7f1", edge: "#b4e8dc" },
    { label: "想静静", emoji: "🌙", bg: "#e8edff", edge: "#c6d2ff" },
    { label: "发会儿呆", emoji: "🐧", bg: "#e2f3ff", edge: "#badfff" },
    { label: "闷闷的", emoji: "🍃", bg: "#dff6f0", edge: "#b2e6d8" },
    { label: "不想说话", emoji: "☕", bg: "#fff4d6", edge: "#ffe19e" },
    { label: "叹口气", emoji: "✨", bg: "#eaeeff", edge: "#c8d3ff" },
    { label: "头晕晕", emoji: "🧊", bg: "#e4f4ff", edge: "#bde0ff" },
    { label: "什么都不想", emoji: "☀️", bg: "#e3f7f2", edge: "#b9eadf" }
  ];

  const PENGUIN_LINES = [
    "企鹅挪过来坐下了，今天咱们一起什么都不干 🐧",
    "企鹅递过来一杯温水：不想喝也没关系，放旁边就好 ☕",
    "今天只要呼吸着、待着，就已经够了 ☁️",
    "企鹅拍了拍冰面：累了就躺着，没人催你 🧊",
    "不想笑就不用笑，安安静静发会儿呆也挺舒服 🍃",
    "企鹅一直都在旁边呢，想戳就随便戳 🐧"
  ];

  const TRASH_ITEMS = [
    { text: "心里闷闷的", reply: "扔进去啦，不用一直自己扛着 ☁️" },
    { text: "脑子乱糟糟", reply: "先收起来吧，今天不用理它 🧊" },
    { text: "浑身没力气", reply: "没力气就歇着，完全不用逼自己动 🌙" }
  ];

  const GENTLE_QUOTES = [
    { icon: "☕", text: "如果现在口渴，可以慢慢喝口温水；不想动，继续躺着也没事。" },
    { icon: "🐧", text: "企鹅每天有一半时间都在冰上发呆，发呆本来就是正经事。" },
    { icon: "🌙", text: "天黑了就盖好被子，白天累了就闭会儿眼，不用管时间。" },
    { icon: "🍃", text: "风吹过来的时候不用去追它，坐着感受一下凉凉的就好。" },
    { icon: "☁️", text: "乌云想飘多久就飘多久，你不用负责把它赶走。" },
    { icon: "🍲", text: "今天要是能吃上一口热乎的东西，就已经是很不错的一天了。" },
    { icon: "🧊", text: "不用时刻都有精神，像企鹅一样慢吞吞晃悠就很舒服。" },
    { icon: "✨", text: "外面很吵，但在这个小角落里，你可以完全安静一会儿。" }
  ];

  const ENDING_STAGES = [
    {
      mascot: "🐧",
      title: "好啦，翻到底啦",
      desc: "真的再点就没有了。"
    },
    {
      mascot: "👀",
      title: "还点？",
      desc: "说了再点就没有了，后面真是空的。"
    },
    {
      mascot: "🧊",
      title: "真的一页不剩啦",
      desc: "再戳下去企鹅都要原地打滚了。"
    },
    {
      mascot: "🐧",
      title: "好吧，送你最后一只小企鹅",
      desc: "不用勉强自己做什么，开心一点，我带你创业 🐧"
    },
    {
      mascot: "☁️",
      title: "这回是真的真的一页都没有了",
      desc: "想发呆就发呆，想再翻一遍就点下面。"
    }
  ];

  const ENDING_FLOAT_WORDS = [
    "发呆 +1 ☁️",
    "暖暖 +1 ☀️",
    "企鹅陪坐 🐧",
    "吹吹风 🍃",
    "松口气 🫧",
    "慢慢来 ✨"
  ];

  /* ---------- Deck Definition (Cover + 7 Cards + Ending = 9 Pages) ---------- */
  const CARDS = [
    {
      id: "cover",
      theme: "cover",
      hint: "点一下页面，弹走这一页 🐧",
      render: renderCoverCard
    },
    {
      id: "bubble",
      theme: "bubble",
      hint: "点空白处或左右滑走看下一页 →",
      render: renderBubbleCard
    },
    {
      id: "penguin",
      theme: "penguin",
      hint: "点空白处或左右滑走看下一页 →",
      render: renderPenguinCard
    },
    {
      id: "trash",
      theme: "trash",
      hint: "点空白处或滑走继续 →",
      render: renderTrashCard
    },
    {
      id: "gacha",
      theme: "gacha",
      hint: "多点几下也行，点空白处换页 →",
      render: renderGachaCard
    },
    {
      id: "breathe",
      theme: "breathe",
      hint: "直接点击或滑走也可以 →",
      render: renderBreatheCard
    },
    {
      id: "battery",
      theme: "battery",
      hint: "点空白处划走看下一张 →",
      render: renderBatteryCard
    },
    {
      id: "facts",
      theme: "facts",
      hint: "再翻一页就是最后啦 🐧",
      render: renderFactsCard
    },
    {
      id: "ending",
      theme: "ending",
      hint: "已经到最后啦（不信你再点一下试试 👀）",
      render: renderEndingCard
    }
  ];

  /* ---------- App State ---------- */
  const deckStage = document.getElementById("deckStage");
  const progressDotsEl = document.getElementById("progressDots");
  const hintPill = document.getElementById("hintPill");
  const homeBtn = document.getElementById("homeBtn");
  const soundBtn = document.getElementById("soundBtn");
  const soundIcon = document.getElementById("soundIcon");

  let currentIndex = 0;
  let cardElements = [];
  let isTransitioning = false;
  let stopBreathingFn = null;

  /* ---------- Render Individual Cards ---------- */
  function renderCoverCard() {
    const el = document.createElement("article");
    el.className = "card card-cover";
    el.innerHTML = `
      <div class="cover-tag">🐧 企鹅小站 · 随便点点</div>
      <div class="cover-center">
        <div class="mascot-wrap" aria-hidden="true">
          <span class="mascot-sparkle s1">✨</span>
          <span class="mascot-sparkle s2">☁️</span>
          <span class="mascot-sparkle s3">🍃</span>
          ${penguinSVG()}
        </div>

        <h1 class="zoe-title" aria-label="Zoe">
          <span class="zoe-letter">Z</span><span class="zoe-letter">o</span><span class="zoe-letter">e</span>
        </h1>

        <p class="cover-subtitle">
          什么都不用想，什么都不用做，<br />
          点一下，把这一页弹走。
        </p>
      </div>

      <div class="cover-cta">点一下，弹走这一页 🐧</div>
    `;
    return el;
  }

  function renderBubbleCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-ice">🫧 01 · 捏捏泡泡</span>
        <span class="card-page-num">1 / 7</span>
      </div>
      <p class="card-quote">“不用想原因，也不用急着变好。把沉沉的感觉全变成小泡泡，啪啪捏掉就好。”</p>
      <div class="card-body">
        <div class="bubble-grid" data-interactive="true"></div>
        <div class="status-pill" id="bubbleStatus">随便点几个听个响 (0/9)</div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const grid = el.querySelector(".bubble-grid");
    const status = el.querySelector("#bubbleStatus");
    let poppedCount = 0;

    WORRY_BUBBLES.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "worry-bubble";
      btn.style.setProperty("--b-bg", item.bg);
      btn.style.setProperty("--b-edge", item.edge);
      btn.textContent = item.label;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (btn.classList.contains("popped")) {
          SoundFX.pop();
          const rect = btn.getBoundingClientRect();
          burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [item.emoji, "✨"], 4);
          return;
        }
        btn.classList.add("popped");
        btn.textContent = item.emoji;
        poppedCount += 1;
        SoundFX.pop();

        const rect = btn.getBoundingClientRect();
        burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [item.emoji, "✨", "🫧"], 7);

        if (poppedCount === WORRY_BUBBLES.length) {
          status.textContent = "全捏完啦，听个响就挺舒服的 🫧";
          status.classList.add("complete");
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["✨", "☁️", "🫧", "🐧", "🍃"], 15);
        } else {
          status.textContent = `捏爆了 ${poppedCount}/9 个泡泡 🫧`;
        }
      });

      grid.appendChild(btn);
    });

    return el;
  }

  function renderPenguinCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-slate">🐧 02 · 企鹅陪坐中</span>
        <span class="card-page-num">2 / 7</span>
      </div>
      <p class="card-quote">“什么都不想做也没关系。不用努力，不用证明什么，企鹅就在旁边陪你坐会儿。”</p>
      <div class="card-body">
        <div class="penguin-stage" data-interactive="true">
          <button type="button" class="penguin-btn" aria-label="戳一下企鹅">
            ${penguinSVG("penguin-svg")}
          </button>
          <div class="penguin-speech">戳一下这只企鹅，它只会呆呆地陪着你 🐧</div>
        </div>
      </div>
      <div class="card-footer-tip">点击空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const penguinBtn = el.querySelector(".penguin-btn");
    const speech = el.querySelector(".penguin-speech");
    let pokes = 0;
    let happyTimer = null;

    penguinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      pokes += 1;
      SoundFX.penguinBoop();

      penguinBtn.classList.add("happy", "poked");
      setTimeout(() => penguinBtn.classList.remove("poked"), 160);
      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => penguinBtn.classList.remove("happy"), 900);

      const line = PENGUIN_LINES[(pokes - 1) % PENGUIN_LINES.length];
      speech.textContent = line;

      const rect = penguinBtn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      burstParticles(x, y, ["🐧", "☁️", "✨", "🍃"], 6);
    });

    return el;
  }

  function renderTrashCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-teal">🗑️ 03 · 扔掉沉重</span>
        <span class="card-page-num">3 / 7</span>
      </div>
      <p class="card-quote">“如果心里装了太多太重的东西，选几个扔进垃圾桶里，先放一放。”</p>
      <div class="card-body">
        <div class="trash-box" data-interactive="true">
          <div class="mood-chips"></div>
          <div class="bin-wrap" aria-hidden="true">
            <svg width="72" height="76" viewBox="0 0 80 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="16" width="52" height="10" rx="5" fill="#4BC7AE"/>
              <rect x="30" y="9" width="20" height="8" rx="4" fill="#32B399"/>
              <path d="M20 26 H60 L55 72 C54.5 76 51.5 78 47.5 78 H32.5 C28.5 78 25.5 76 25 72 L20 26 Z" fill="#C7F3EA" stroke="#53C9B1" stroke-width="2.6" stroke-linejoin="round"/>
              <circle cx="33" cy="50" r="3" fill="#215B4F"/>
              <circle cx="47" cy="50" r="3" fill="#215B4F"/>
              <path d="M35 58 Q40 62 45 58" stroke="#215B4F" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            </svg>
          </div>
          <div class="trash-reply">点上面的标签，帮它们找个地方先放着 ☁️</div>
        </div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const chipsWrap = el.querySelector(".mood-chips");
    const binWrap = el.querySelector(".bin-wrap");
    const reply = el.querySelector(".trash-reply");
    let tossed = 0;

    TRASH_ITEMS.forEach((item) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "mood-chip";
      chip.textContent = `✕ ${item.text}`;

      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        if (chip.classList.contains("tossed")) return;
        chip.classList.add("tossed");
        tossed += 1;
        SoundFX.chomp();

        binWrap.classList.remove("chomp");
        void binWrap.offsetWidth;
        binWrap.classList.add("chomp");

        const rect = binWrap.getBoundingClientRect();
        burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, ["✨", "☁️", "🍃", "🫧"], 8);

        if (tossed === TRASH_ITEMS.length) {
          reply.textContent = "都丢掉啦，现在可以安安静静松口气 🍃";
          SoundFX.celebrate();
        } else {
          reply.textContent = item.reply;
        }
      });

      chipsWrap.appendChild(chip);
    });

    return el;
  }

  function renderGachaCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-indigo">🧊 04 · 企鹅盲盒</span>
        <span class="card-page-num">4 / 7</span>
      </div>
      <p class="card-quote">“不讲大道理，也不催你振作。点一下，让企鹅随机递过来一点小放松。”</p>
      <div class="card-body">
        <div class="gacha-stage" data-interactive="true">
          <div class="gacha-machine">
            <span class="gacha-capsule">🐧</span>
          </div>
          <button type="button" class="gacha-btn">摇一个企鹅盲盒 🐧</button>
          <div class="gacha-result">随便点点看，掉出什么都行～</div>
        </div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const machine = el.querySelector(".gacha-machine");
    const capsule = el.querySelector(".gacha-capsule");
    const btn = el.querySelector(".gacha-btn");
    const result = el.querySelector(".gacha-result");
    let lastIdx = -1;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.gacha();

      let idx = Math.floor(Math.random() * GENTLE_QUOTES.length);
      if (idx === lastIdx) idx = (idx + 1) % GENTLE_QUOTES.length;
      lastIdx = idx;
      const item = GENTLE_QUOTES[idx];

      machine.classList.remove("shake");
      void machine.offsetWidth;
      machine.classList.add("shake");

      capsule.textContent = item.icon;
      result.textContent = item.text;
      result.classList.remove("pop");
      void result.offsetWidth;
      result.classList.add("pop");

      const rect = machine.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [item.icon, "✨", "☁️", "🍃"], 8);
    });

    return el;
  }

  function renderBreatheCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-ice">🌬️ 05 · 慢慢呼吸</span>
        <span class="card-page-num">5 / 7</span>
      </div>
      <p class="card-quote">“如果愿意的话，可以跟着这团小云慢慢呼出一口气；不想点直接划走也可以。”</p>
      <div class="card-body">
        <div class="breathe-stage" data-interactive="true">
          <div class="breathe-ring-wrap">
            <div class="breathe-halo"></div>
            <div class="breathe-orb">
              <span class="breathe-face">🐧</span>
              <span class="breathe-phase">慢慢来</span>
            </div>
          </div>
          <button type="button" class="breathe-btn">跟着慢慢呼吸 🌬️</button>
        </div>
      </div>
      <div class="card-footer-tip">直接点击或滑走也可以 <span class="swipe-arrow">→</span></div>
    `;

    const wrap = el.querySelector(".breathe-ring-wrap");
    const face = el.querySelector(".breathe-face");
    const phaseEl = el.querySelector(".breathe-phase");
    const btn = el.querySelector(".breathe-btn");

    let running = false;
    let timers = [];

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function stop() {
      running = false;
      clearTimers();
      wrap.classList.remove("inhale", "hold", "exhale");
      face.textContent = "🐧";
      phaseEl.textContent = "慢慢来";
      btn.textContent = "跟着慢慢呼吸 🌬️";
      btn.classList.remove("running");
    }

    function runCycle() {
      if (!running) return;
      wrap.classList.remove("hold", "exhale");
      wrap.classList.add("inhale");
      face.textContent = "😌";
      phaseEl.textContent = "慢慢吸气…";

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("inhale");
        wrap.classList.add("hold");
        face.textContent = "☁️";
        phaseEl.textContent = "轻轻停一下";
      }, 3800));

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("hold");
        wrap.classList.add("exhale");
        face.textContent = "🐧";
        phaseEl.textContent = "慢慢呼出去～";
      }, 5200));

      timers.push(setTimeout(() => {
        if (!running) return;
        runCycle();
      }, 9200));
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (running) {
        stop();
      } else {
        running = true;
        SoundFX.tone(440, 0.22, "sine", 0.055, 0, 520);
        btn.textContent = "停下来歇会儿";
        btn.classList.add("running");
        runCycle();
      }
    });

    stopBreathingFn = stop;
    return el;
  }

  function renderBatteryCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-amber">☀️ 06 · 攒一点暖光</span>
        <span class="card-page-num">6 / 7</span>
      </div>
      <p class="card-quote">“觉得冷或累的时候，不用急着往前走。随便点几下，先攒一点暖呼呼的小光。”</p>
      <div class="card-body">
        <div class="battery-stage" data-interactive="true">
          <div class="battery-shell">
            <div class="battery-body">
              <div class="battery-fill"></div>
              <div class="battery-pct">15%</div>
            </div>
            <div class="battery-cap"></div>
          </div>
          <button type="button" class="charge-btn">攒一点小光 ☀️</button>
          <div class="battery-msg">点一下就多一点暖光，不点也没关系 ☁️</div>
        </div>
      </div>
      <div class="card-footer-tip">点空白处划走看下一张 <span class="swipe-arrow">→</span></div>
    `;

    const fill = el.querySelector(".battery-fill");
    const pctEl = el.querySelector(".battery-pct");
    const btn = el.querySelector(".charge-btn");
    const msg = el.querySelector(".battery-msg");
    let pct = 15;
    fill.style.width = "15%";
    let celebrated = false;

    const states = [
      "一点点来，不着急 ☁️",
      "又暖了一点点 ✨",
      "慢悠悠攒着，够自己暖和就好 ☀️",
      "暖呼呼的了，待着就很舒服 🐧",
      "满格暖光已存好，留着慢慢用 🌙"
    ];

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      pct = pct >= 100 ? pct + 1 : Math.min(100, pct + 17);
      fill.style.width = `${Math.min(100, pct)}%`;
      pctEl.textContent = `${pct}%`;

      SoundFX.charge(pct);
      const rect = btn.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top, ["☀️", "✨", "☁️", "🐧"], 6);

      if (pct >= 100) {
        fill.classList.add("full");
        msg.textContent = pct > 100
          ? `多出来的暖光（${pct}%）也先帮你存着 ✨`
          : states[4];
        btn.textContent = "再多存一点 ☀️";
        if (!celebrated) {
          celebrated = true;
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["☀️", "✨", "☁️", "🐧", "🌙"], 15);
        }
      } else if (pct >= 75) {
        fill.classList.add("mid");
        msg.textContent = states[3];
      } else if (pct >= 50) {
        fill.classList.add("mid");
        msg.textContent = states[2];
      } else if (pct >= 30) {
        msg.textContent = states[1];
      } else {
        msg.textContent = states[0];
      }
    });

    return el;
  }

  function renderFactsCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-ice">🐧 07 · 一直都在的事</span>
        <span class="card-page-num">7 / 7</span>
      </div>
      <p class="card-quote">“不管今天过得怎么样，下面这几件事一直都在：”</p>
      <div class="card-body">
        <div class="facts-panel">
          <div class="fact-row">
            <span class="fact-icon">✓</span>
            <span>你妈妈爱你</span>
          </div>
          <div class="fact-row">
            <span class="fact-icon">✓</span>
            <span>你闺蜜也爱你</span>
          </div>
          <div class="fact-row">
            <span class="fact-icon">✓</span>
            <span>别不开心</span>
          </div>
          <div class="fact-row fact-startup">
            <span class="fact-icon">🚀</span>
            <span>我带你创业</span>
            <span class="fact-subtag">企鹅一直在 🐧</span>
          </div>
          <p class="facts-signoff">—— 不用急，慢慢来 🐧</p>
        </div>
      </div>
      <div class="card-footer-tip">再点一下翻到最后 <span class="swipe-arrow">→</span></div>
    `;
    return el;
  }

  function renderEndingCard() {
    const el = document.createElement("article");
    el.className = "card card-ending";
    el.innerHTML = `
      <div class="card-badge badge-slate">🐧 到最后啦</div>
      <div class="cover-center">
        <div class="ending-mascot">🐧</div>
        <h2 class="ending-title">好啦，翻到底啦</h2>
        <p class="ending-desc">真的再点就没有了。</p>
        <div class="ending-counter-pill">已被戳了 0 下</div>
      </div>
      <button type="button" class="replay-btn" data-interactive="true">再看一遍 ↻</button>
    `;

    const mascot = el.querySelector(".ending-mascot");
    const title = el.querySelector(".ending-title");
    const desc = el.querySelector(".ending-desc");
    const counterPill = el.querySelector(".ending-counter-pill");
    const replayBtn = el.querySelector(".replay-btn");

    let extraTaps = 0;

    el._handleEndingTap = (clientX, clientY) => {
      extraTaps += 1;
      el.classList.remove("jelly-wiggle");
      void el.offsetWidth;
      el.classList.add("jelly-wiggle");

      const stageIdx = Math.min(extraTaps, ENDING_STAGES.length - 1);
      const stage = ENDING_STAGES[stageIdx];
      mascot.textContent = stage.mascot;
      title.textContent = stage.title;
      desc.textContent = stage.desc;

      counterPill.textContent = `不信邪地戳了 ${extraTaps} 下 🐧`;
      counterPill.classList.add("show");

      const x = clientX || window.innerWidth / 2;
      const y = clientY || window.innerHeight / 2;

      if (extraTaps === 3) {
        SoundFX.celebrate();
        burstParticles(x, y, ["🐧", "✨", "☁️", "🚀", "☀️"], 16);
        floatLabel(x, y, "别不开心，我带你创业 🐧");
      } else {
        SoundFX.wiggle();
        burstParticles(x, y, ["✨", "☁️", "🐧", "🫧"], 7);
        const word = ENDING_FLOAT_WORDS[(extraTaps - 1) % ENDING_FLOAT_WORDS.length];
        floatLabel(x, y, word);
      }
    };

    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.coverPop();
      burstParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, ["🐧", "✨", "☁️", "🍃"], 14);
      rebuildDeck();
    });

    return el;
  }

  /* ---------- Deck Rendering & Navigation ---------- */
  function buildProgressDots() {
    progressDotsEl.innerHTML = "";
    for (let i = 1; i < CARDS.length; i++) {
      const dot = document.createElement("span");
      dot.className = "progress-dot";
      progressDotsEl.appendChild(dot);
    }
  }

  function updateHUD() {
    const active = CARDS[currentIndex];
    document.body.setAttribute("data-theme", active.theme);
    hintPill.textContent = active.hint;

    if (currentIndex === 0) {
      progressDotsEl.classList.remove("visible");
      homeBtn.classList.add("hidden");
    } else {
      progressDotsEl.classList.add("visible");
      homeBtn.classList.remove("hidden");
      const dots = progressDotsEl.querySelectorAll(".progress-dot");
      dots.forEach((dot, idx) => {
        const cardIdx = idx + 1;
        dot.classList.toggle("active", cardIdx === currentIndex);
        dot.classList.toggle("done", cardIdx < currentIndex);
      });
    }
  }

  function applyStackDepths() {
    cardElements.forEach((card, idx) => {
      if (idx < currentIndex) return;
      const depth = idx - currentIndex;
      if (depth === 0) {
        card.setAttribute("data-depth", "0");
      } else if (depth === 1) {
        card.setAttribute("data-depth", "1");
      } else if (depth === 2) {
        card.setAttribute("data-depth", "2");
      } else {
        card.setAttribute("data-depth", "hidden");
      }
    });
  }

  function dismissCurrentCard(direction = "left", tapX = null, tapY = null) {
    if (isTransitioning) return;
    if (currentIndex >= CARDS.length - 1) return;

    const card = cardElements[currentIndex];
    const isCover = currentIndex === 0;

    if (CARDS[currentIndex].id === "breathe" && typeof stopBreathingFn === "function") {
      stopBreathingFn();
    }

    isTransitioning = true;

    const cx = tapX ?? window.innerWidth / 2;
    const cy = tapY ?? window.innerHeight / 2;

    if (isCover) {
      SoundFX.coverPop();
      card.classList.add("pop-away");
      burstParticles(cx, cy, ["🐧", "✨", "☁️", "🫧", "🍃"], 18);
      floatLabel(cx, cy - 20, "弹走啦 🐧");
    } else {
      SoundFX.swipe();
      card.style.transform = "";
      card.classList.add(direction === "right" ? "fly-right" : "fly-left");
      burstParticles(cx, cy, ["✨", "☁️", "🫧"], 7);
    }

    currentIndex += 1;
    applyStackDepths();
    updateHUD();

    setTimeout(() => {
      card.style.display = "none";
      isTransitioning = false;
    }, isCover ? 520 : 380);
  }

  function attachCardGestures(card, index) {
    let startX = 0;
    let startY = 0;
    let isPointerDown = false;
    let hasMoved = false;
    let startedOnInteractive = false;

    card.addEventListener("pointerdown", (e) => {
      if (index !== currentIndex || isTransitioning) return;
      if (e.target.closest("[data-interactive], button")) {
        startedOnInteractive = true;
        return;
      }
      startedOnInteractive = false;
      isPointerDown = true;
      hasMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      try {
        card.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    card.addEventListener("pointermove", (e) => {
      if (!isPointerDown || startedOnInteractive || index !== currentIndex) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!hasMoved && Math.hypot(dx, dy) > 10) {
        hasMoved = true;
        if (index > 0 && index < CARDS.length - 1) {
          card.classList.add("dragging");
        }
      }

      if (hasMoved && index > 0 && index < CARDS.length - 1) {
        const rotate = dx * 0.055;
        card.style.transform = `translate3d(${dx}px, ${dy * 0.25}px, 0) rotate(${rotate}deg)`;
      }
    });

    function finishPointer(e, cancelled = false) {
      if (!isPointerDown) return;
      isPointerDown = false;
      card.classList.remove("dragging");

      if (startedOnInteractive || index !== currentIndex || isTransitioning) {
        card.style.transform = "";
        return;
      }

      const dx = (e.clientX ?? startX) - startX;
      const dy = (e.clientY ?? startY) - startY;
      const dist = Math.hypot(dx, dy);

      if (cancelled) {
        card.style.transform = "";
        return;
      }

      if (index === 0) {
        dismissCurrentCard("pop", e.clientX, e.clientY);
        return;
      }

      if (index === CARDS.length - 1) {
        if (typeof card._handleEndingTap === "function") {
          card._handleEndingTap(e.clientX, e.clientY);
        }
        return;
      }

      if (Math.abs(dx) > 76) {
        dismissCurrentCard(dx > 0 ? "right" : "left", e.clientX, e.clientY);
      } else if (dist <= 16) {
        const dir = index % 2 === 1 ? "left" : "right";
        dismissCurrentCard(dir, e.clientX, e.clientY);
      } else {
        card.style.transform = "";
      }
    }

    card.addEventListener("pointerup", (e) => finishPointer(e, false));
    card.addEventListener("pointercancel", (e) => finishPointer(e, true));
  }

  function rebuildDeck() {
    if (typeof stopBreathingFn === "function") {
      stopBreathingFn();
      stopBreathingFn = null;
    }
    deckStage.innerHTML = "";
    currentIndex = 0;
    isTransitioning = false;
    cardElements = [];

    CARDS.forEach((def, idx) => {
      const cardEl = def.render();
      attachCardGestures(cardEl, idx);
      deckStage.appendChild(cardEl);
      cardElements.push(cardEl);
    });

    applyStackDepths();
    updateHUD();
  }

  /* ---------- Top Controls ---------- */
  soundBtn.addEventListener("click", () => {
    SoundFX.enabled = !SoundFX.enabled;
    soundIcon.textContent = SoundFX.enabled ? "🔊" : "🔇";
    if (SoundFX.enabled) {
      SoundFX.pop();
    }
  });

  homeBtn.addEventListener("click", () => {
    SoundFX.swipe();
    rebuildDeck();
  });

  /* ---------- Init ---------- */
  buildProgressDots();
  rebuildDeck();
})();
