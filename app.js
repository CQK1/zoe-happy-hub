/* ==========================================================================
   Penguin Quiet Hub — Simple, Short, Pure Companionship Card Deck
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

  /* ---------- Simple Short Cute Companionship Content (Zero preaching/advice!) ---------- */
  const POP_BUBBLES = [
    { label: "啵", emoji: "🫧", bg: "#dff1ff", edge: "#b7dcff" },
    { label: "噗", emoji: "☁️", bg: "#dff7f1", edge: "#b4e8dc" },
    { label: "啪", emoji: "✨", bg: "#e8edff", edge: "#c6d2ff" },
    { label: "咕噜", emoji: "🐧", bg: "#e2f3ff", edge: "#badfff" },
    { label: "扑通", emoji: "🧊", bg: "#dff6f0", edge: "#b2e6d8" },
    { label: "咔嚓", emoji: "🌙", bg: "#fff4d6", edge: "#ffe19e" },
    { label: "叮", emoji: "⭐", bg: "#eaeeff", edge: "#c8d3ff" },
    { label: "咻", emoji: "🍃", bg: "#e4f4ff", edge: "#bde0ff" },
    { label: "嘭", emoji: "☀️", bg: "#e3f7f2", edge: "#b9eadf" }
  ];

  const PENGUIN_LINES = [
    "企鹅晃晃悠悠走过来了 🐧",
    "企鹅坐下来陪着你 🧊",
    "企鹅拍了拍小翅膀 ✨",
    "企鹅歪了歪脑袋 🐧",
    "企鹅打了个小小的哈欠 ☁️",
    "企鹅一直都在旁边呢 🐧"
  ];

  const TRASH_ITEMS = [
    { text: "一朵小乌云", reply: "咻！丢进去啦 ☁️" },
    { text: "一点小烦躁", reply: "咚！没影啦 🧊" },
    { text: "一团小乱麻", reply: "咔嚓，不见啦 ✨" }
  ];

  const CUTE_LINES = [
    { icon: "🐧", text: "企鹅摇摇晃晃路过，给你比了个耶。" },
    { icon: "☁️", text: "今天的云朵软绵绵的。" },
    { icon: "🧊", text: "企鹅在冰面上滑了一跤，又爬起来了。" },
    { icon: "🌙", text: "月亮亮亮的，企鹅陪着你。" },
    { icon: "🍃", text: "风吹过来，凉丝丝的。" },
    { icon: "✨", text: "企鹅口袋里藏了一颗小星星。" },
    { icon: "🐧", text: "两只企鹅排排坐，一起发呆。" },
    { icon: "☀️", text: "晒晒太阳，暖烘烘的。" }
  ];

  const ENDING_STAGES = [
    {
      mascot: "🐧",
      title: "翻到底啦",
      desc: "再点就没有了哦。"
    },
    {
      mascot: "👀",
      title: "还点呀",
      desc: "真的没有下一页啦。"
    },
    {
      mascot: "🧊",
      title: "真没啦",
      desc: "企鹅都要原地滑冰跑路了。"
    },
    {
      mascot: "🐧",
      title: "送你最后一只小企鹅",
      desc: "别不开心，我带你创业 🐧"
    },
    {
      mascot: "☁️",
      title: "这回真的没了",
      desc: "想再玩一遍就点下面 🐧"
    }
  ];

  const ENDING_FLOAT_WORDS = [
    "企鹅 +1 🐧",
    "云朵 +1 ☁️",
    "星星 +1 ✨",
    "太阳 +1 ☀️",
    "泡泡 +1 🫧",
    "微风 +1 🍃"
  ];

  /* ---------- Deck Definition (Cover + 7 Cards + Ending = 9 Pages) ---------- */
  const CARDS = [
    {
      id: "cover",
      theme: "cover",
      hint: "点一下页面 🐧",
      render: renderCoverCard
    },
    {
      id: "bubble",
      theme: "bubble",
      hint: "点空白处或滑走看下一页 →",
      render: renderBubbleCard
    },
    {
      id: "penguin",
      theme: "penguin",
      hint: "点空白处或滑走看下一页 →",
      render: renderPenguinCard
    },
    {
      id: "trash",
      theme: "trash",
      hint: "点空白处或滑走看下一页 →",
      render: renderTrashCard
    },
    {
      id: "gacha",
      theme: "gacha",
      hint: "点空白处或滑走看下一页 →",
      render: renderGachaCard
    },
    {
      id: "breathe",
      theme: "breathe",
      hint: "点空白处或滑走看下一页 →",
      render: renderBreatheCard
    },
    {
      id: "battery",
      theme: "battery",
      hint: "点空白处或滑走看下一页 →",
      render: renderBatteryCard
    },
    {
      id: "facts",
      theme: "facts",
      hint: "再点一下就到底啦 🐧",
      render: renderFactsCard
    },
    {
      id: "ending",
      theme: "ending",
      hint: "已经到底啦（再点试试 👀）",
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
      <div class="cover-tag">🐧 企鹅小站</div>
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

        <p class="cover-subtitle">企鹅来啦，点一下弹走这页 🐧</p>
      </div>

      <div class="cover-cta">点一下 🐧</div>
    `;
    return el;
  }

  function renderBubbleCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-ice">🫧 01 · 捏泡泡</span>
        <span class="card-page-num">1 / 7</span>
      </div>
      <p class="card-quote">“啪、啪、啪，捏几个泡泡玩吧。”</p>
      <div class="card-body">
        <div class="bubble-grid" data-interactive="true"></div>
        <div class="status-pill" id="bubbleStatus">捏了 0/9 个 🫧</div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const grid = el.querySelector(".bubble-grid");
    const status = el.querySelector("#bubbleStatus");
    let poppedCount = 0;

    POP_BUBBLES.forEach((item) => {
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

        if (poppedCount === POP_BUBBLES.length) {
          status.textContent = "全捏完啦 ✨";
          status.classList.add("complete");
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["✨", "☁️", "🫧", "🐧", "🍃"], 15);
        } else {
          status.textContent = `捏了 ${poppedCount}/9 个 🫧`;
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
        <span class="card-badge badge-slate">🐧 02 · 小企鹅</span>
        <span class="card-page-num">2 / 7</span>
      </div>
      <p class="card-quote">“企鹅在这里陪你发会儿呆。”</p>
      <div class="card-body">
        <div class="penguin-stage" data-interactive="true">
          <button type="button" class="penguin-btn" aria-label="戳一下企鹅">
            ${penguinSVG("penguin-svg")}
          </button>
          <div class="penguin-speech">戳一下企鹅 🐧</div>
        </div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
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
        <span class="card-badge badge-teal">🗑️ 03 · 扔纸团</span>
        <span class="card-page-num">3 / 7</span>
      </div>
      <p class="card-quote">“团一团，丢进去，听个响。”</p>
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
          <div class="trash-reply">点一下丢进去玩 🫧</div>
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
          reply.textContent = "全都丢光光啦 🐧";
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
        <span class="card-badge badge-indigo">🧊 04 · 企鹅扭蛋</span>
        <span class="card-page-num">4 / 7</span>
      </div>
      <p class="card-quote">“摇一颗小企鹅扭蛋看看。”</p>
      <div class="card-body">
        <div class="gacha-stage" data-interactive="true">
          <div class="gacha-machine">
            <span class="gacha-capsule">🐧</span>
          </div>
          <button type="button" class="gacha-btn">摇一颗 🐧</button>
          <div class="gacha-result">看看里面藏着什么 🐧</div>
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

      let idx = Math.floor(Math.random() * CUTE_LINES.length);
      if (idx === lastIdx) idx = (idx + 1) % CUTE_LINES.length;
      lastIdx = idx;
      const item = CUTE_LINES[idx];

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
        <span class="card-badge badge-ice">☁️ 05 · 小云朵</span>
        <span class="card-page-num">5 / 7</span>
      </div>
      <p class="card-quote">“小云朵一鼓一鼓的，软乎乎。”</p>
      <div class="card-body">
        <div class="breathe-stage" data-interactive="true">
          <div class="breathe-ring-wrap">
            <div class="breathe-halo"></div>
            <div class="breathe-orb">
              <span class="breathe-face">🐧</span>
              <span class="breathe-phase">呼——</span>
            </div>
          </div>
          <button type="button" class="breathe-btn">点一下看它飘 ☁️</button>
        </div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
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
      phaseEl.textContent = "呼——";
      btn.textContent = "点一下看它飘 ☁️";
      btn.classList.remove("running");
    }

    function runCycle() {
      if (!running) return;
      wrap.classList.remove("hold", "exhale");
      wrap.classList.add("inhale");
      face.textContent = "☁️";
      phaseEl.textContent = "吸气…";

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("inhale");
        wrap.classList.add("hold");
        face.textContent = "✨";
        phaseEl.textContent = "飘一会儿";
      }, 3800));

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("hold");
        wrap.classList.add("exhale");
        face.textContent = "🐧";
        phaseEl.textContent = "呼气～";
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
        btn.textContent = "停下来";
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
        <span class="card-badge badge-amber">☀️ 06 · 攒小光</span>
        <span class="card-page-num">6 / 7</span>
      </div>
      <p class="card-quote">“点一下，亮一点点小太阳。”</p>
      <div class="card-body">
        <div class="battery-stage" data-interactive="true">
          <div class="battery-shell">
            <div class="battery-body">
              <div class="battery-fill"></div>
              <div class="battery-pct">15%</div>
            </div>
            <div class="battery-cap"></div>
          </div>
          <button type="button" class="charge-btn">点亮一点 ☀️</button>
          <div class="battery-msg">亮晶晶的 ☀️</div>
        </div>
      </div>
      <div class="card-footer-tip">点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const fill = el.querySelector(".battery-fill");
    const pctEl = el.querySelector(".battery-pct");
    const btn = el.querySelector(".charge-btn");
    const msg = el.querySelector(".battery-msg");
    let pct = 15;
    fill.style.width = "15%";
    let celebrated = false;

    const states = [
      "亮了一点点 ✨",
      "又亮一点啦 ☀️",
      "暖烘烘的 ☁️",
      "快满啦 🐧",
      "亮堂堂的，好暖和 ☀️"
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
          ? `满满的小太阳（${pct}%）☀️`
          : states[4];
        btn.textContent = "再点亮一点 ☀️";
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
        <span class="card-badge badge-ice">🐧 07 · 陪着你</span>
        <span class="card-page-num">7 / 7</span>
      </div>
      <p class="card-quote">“企鹅一直都在旁边：”</p>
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
            <span class="fact-subtag">企鹅在 🐧</span>
          </div>
          <p class="facts-signoff">—— 🐧</p>
        </div>
      </div>
      <div class="card-footer-tip">再点一下就到底啦 <span class="swipe-arrow">→</span></div>
    `;
    return el;
  }

  function renderEndingCard() {
    const el = document.createElement("article");
    el.className = "card card-ending";
    el.innerHTML = `
      <div class="card-badge badge-slate">🐧 最后一页</div>
      <div class="cover-center">
        <div class="ending-mascot">🐧</div>
        <h2 class="ending-title">翻到底啦</h2>
        <p class="ending-desc">再点就没有了哦。</p>
        <div class="ending-counter-pill">戳了 0 下</div>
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

      counterPill.textContent = `戳了 ${extraTaps} 下 🐧`;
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
      floatLabel(cx, cy - 20, "咻——弹走啦 🐧");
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
