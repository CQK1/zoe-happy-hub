/* ==========================================================================
   Mood Debug Hub — Cool Polar Penguin & STEM Interactive Card Deck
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
      this.tone(523.25, 0.13, "triangle", 0.085, 0.0);
      this.tone(659.25, 0.13, "triangle", 0.085, 0.06);
      this.tone(783.99, 0.15, "triangle", 0.085, 0.12);
      this.tone(1046.5, 0.22, "sine", 0.075, 0.18);
    },

    swipe() {
      this.tone(440, 0.12, "sine", 0.055, 0, 680);
    },

    pop() {
      this.tone(360, 0.09, "sine", 0.09, 0, 820);
    },

    penguinBoop() {
      this.tone(540, 0.09, "triangle", 0.075, 0, 720);
      this.tone(720, 0.11, "sine", 0.065, 0.07, 640);
    },

    chomp() {
      this.tone(290, 0.09, "triangle", 0.08, 0, 520);
      this.tone(660, 0.13, "sine", 0.07, 0.09, 880);
    },

    gacha() {
      this.tone(523.25, 0.08, "sine", 0.07, 0.0);
      this.tone(659.25, 0.08, "sine", 0.07, 0.07);
      this.tone(783.99, 0.08, "sine", 0.07, 0.14);
      this.tone(987.77, 0.18, "triangle", 0.08, 0.21);
    },

    charge(pct) {
      const base = 380 + Math.min(pct, 120) * 4.5;
      this.tone(base, 0.12, "triangle", 0.08, 0, base * 1.18);
    },

    wiggle() {
      this.tone(420, 0.09, "sine", 0.07, 0, 540);
      this.tone(540, 0.11, "sine", 0.06, 0.08, 460);
    },

    celebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => this.tone(n, 0.2, "triangle", 0.07, i * 0.06));
    }
  };

  /* ---------- Particle & Floating Label Effects ---------- */
  const fxLayer = document.getElementById("fxLayer");

  function burstParticles(x, y, emojis = ["✨", "🧊", "🐧", "⚡", "⭐"], count = 12) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "fx-particle";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const dist = 48 + Math.random() * 88;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 24;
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
        <!-- Ice shadow -->
        <ellipse cx="90" cy="152" rx="50" ry="10" fill="#CBE4FA" opacity="0.8"/>
        <!-- Feet -->
        <ellipse cx="68" cy="144" rx="15" ry="8" fill="#FFAE42" stroke="#E08B1F" stroke-width="2.4"/>
        <ellipse cx="112" cy="144" rx="15" ry="8" fill="#FFAE42" stroke="#E08B1F" stroke-width="2.4"/>
        <!-- Left & Right flippers -->
        <path class="penguin-wing-l" d="M40 76 C22 86 22 114 38 118 C46 120 50 108 50 96 Z" fill="#2A3B4D"/>
        <path class="penguin-wing-r" d="M140 76 C158 86 158 114 142 118 C134 120 130 108 130 96 Z" fill="#2A3B4D"/>
        <!-- Outer chubby body -->
        <path d="M90 22 C54 22 36 52 36 92 C36 128 56 146 90 146 C124 146 144 128 144 92 C144 52 126 22 90 22 Z" fill="#2A3B4D"/>
        <!-- White belly & face patch -->
        <path d="M90 42 C78 42 74 50 68 50 C54 50 48 64 48 86 C48 122 64 139 90 139 C116 139 132 122 132 86 C132 64 126 50 112 50 C106 50 102 42 90 42 Z" fill="#FFFFFF"/>
        <!-- Ice-blue scarf -->
        <path d="M51 86 Q90 99 129 86 L127 98 Q90 111 53 98 Z" fill="#3B9EFF"/>
        <path d="M107 95 L119 93 L123 117 L109 114 Z" fill="#2484E6"/>
        <!-- Normal eyes -->
        <g class="penguin-eyes-normal">
          <circle cx="71" cy="65" r="5" fill="#1F2E3D"/>
          <circle cx="109" cy="65" r="5" fill="#1F2E3D"/>
          <circle cx="69.4" cy="63.2" r="1.7" fill="#FFFFFF"/>
          <circle cx="107.4" cy="63.2" r="1.7" fill="#FFFFFF"/>
        </g>
        <!-- Happy/poked eyes -->
        <g class="penguin-eyes-happy">
          <path d="M64 66 Q71 58 78 66" stroke="#1F2E3D" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M102 66 Q109 58 116 66" stroke="#1F2E3D" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        </g>
        <!-- Beak -->
        <path d="M81 73 Q90 69 99 73 Q90 84 81 73 Z" fill="#FFAE42" stroke="#E08B1F" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Subtle cool blush dots -->
        <ellipse cx="60" cy="74" rx="5.5" ry="3.2" fill="#9ED4FF" opacity="0.65"/>
        <ellipse cx="120" cy="74" rx="5.5" ry="3.2" fill="#9ED4FF" opacity="0.65"/>
      </svg>
    `;
  }

  /* ---------- Data for Interactive Toys (Zero "Zoe" after cover!) ---------- */
  const WORRY_BUBBLES = [
    { label: "好烦", emoji: "🧊", bg: "#dff1ff", edge: "#b7dcff" },
    { label: "有点累", emoji: "☕", bg: "#dff7f1", edge: "#b4e8dc" },
    { label: "卡壳了", emoji: "⚡", bg: "#e8edff", edge: "#c6d2ff" },
    { label: "没电了", emoji: "🔋", bg: "#fff4d6", edge: "#ffe19e" },
    { label: "想摆烂", emoji: "🐧", bg: "#e2f3ff", edge: "#badfff" },
    { label: "小焦虑", emoji: "✨", bg: "#dff6f0", edge: "#b2e6d8" },
    { label: "杂念多", emoji: "🎯", bg: "#eaeeff", edge: "#c8d3ff" },
    { label: "莫名emo", emoji: "☀️", bg: "#e4f4ff", edge: "#bde0ff" },
    { label: "算了", emoji: "🚀", bg: "#e3f7f2", edge: "#b9eadf" }
  ];

  const PENGUIN_LINES = [
    "企鹅拍了拍你：天塌不下来，先喘口气 🐧",
    "检测到过度内耗，已强制帮你关掉后台进程 ⚡",
    "很多破事过一周回头看，连个 bug 都算不上",
    "今天效率低一点也完全合法，允许临时降频 ☕",
    "企鹅在线值班，不开心随时可以来吐槽 🧊",
    "再戳企鹅就要收咨询费了（开玩笑的，免费管够）🐧"
  ];

  const TRASH_ITEMS = [
    { text: "无意义的消耗", reply: "已永久删除！大脑内存已释放，留给更值得的事 ✨" },
    { text: "莫名其妙的烦", reply: "已粉碎！不值得你多浪费一秒钟算力 ⚡" },
    { text: "低电量警报 1%", reply: "清空完毕！今天剩下的时间只管轻松 🧊" }
  ];

  const SUPPLY_QUOTES = [
    { icon: "☕", text: "今日建议：买杯喜欢的喝的，其他事明天再排优先级。" },
    { icon: "🐧", text: "企鹅冷知识：走路摇摇晃晃也能翻山越岭，慢一点照样赢。" },
    { icon: "🧠", text: "科学提醒：情绪低落只是多巴胺暂时掉线，不是你不够好。" },
    { icon: "🎯", text: "允许自己今天只做个及格线选手，没必要事事满分。" },
    { icon: "🧊", text: "坏心情就像临时报错，重启一下状态就好，别跟自己较劲。" },
    { icon: "🚀", text: "别被眼前这点小波折绊住，后面还有更大更好玩的项目等着干。" },
    { icon: "☀️", text: "实在不想思考，就先关掉脑子放空十分钟，非常管用。" },
    { icon: "🔋", text: "实力一直都在，只是今天刚好需要充会儿电而已。" }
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
      desc: "再戳下去企鹅都要原地滑冰跑路了。"
    },
    {
      mascot: "🚀",
      title: "行吧，最后一条隐藏彩蛋",
      desc: "别不开心了，调整好状态，回头带你搞大事！"
    },
    {
      mascot: "🐧",
      title: "这回是真的真的一页都没有了",
      desc: "心情好点没？想再玩一遍就点下面。"
    }
  ];

  const ENDING_FLOAT_WORDS = [
    "心态 +1 🧊",
    "电量 +10 ⚡",
    "好运 +1 ✨",
    "搞钱 +1 🚀",
    "企鹅拍拍 🐧",
    "烦恼 -99 🎯"
  ];

  /* ---------- Deck Definition (Cover + 7 Cards + Ending = 9 Pages) ---------- */
  const CARDS = [
    {
      id: "cover",
      theme: "cover",
      hint: "点一下页面，弹走不开心 🐧",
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
      hint: "戳完企鹅点空白处，划走这一页 →",
      render: renderPenguinCard
    },
    {
      id: "trash",
      theme: "trash",
      hint: "清空完点击或滑走继续 →",
      render: renderTrashCard
    },
    {
      id: "gacha",
      theme: "gacha",
      hint: "多抽几条也行，点空白处换页 →",
      render: renderGachaCard
    },
    {
      id: "breathe",
      theme: "breathe",
      hint: "呼完这口气，点击进入下一页 →",
      render: renderBreatheCard
    },
    {
      id: "battery",
      theme: "battery",
      hint: "充完电啦，点击划走看下一张 →",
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
      <div class="cover-tag">🐧 情绪异常排查中 · v1.0</div>
      <div class="cover-center">
        <div class="mascot-wrap" aria-hidden="true">
          <span class="mascot-sparkle s1">✨</span>
          <span class="mascot-sparkle s2">🧊</span>
          <span class="mascot-sparkle s3">⚡</span>
          ${penguinSVG()}
        </div>

        <h1 class="zoe-title" aria-label="Zoe">
          <span class="zoe-letter">Z</span><span class="zoe-letter">o</span><span class="zoe-letter">e</span>
        </h1>

        <p class="cover-subtitle">
          检测到今日心情略低，<br />
          点一下把这页和坏情绪一起弹走。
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
        <span class="card-badge badge-ice">🫧 01 · 压力释放阀</span>
        <span class="card-page-num">1 / 7</span>
      </div>
      <p class="card-quote">“先别急着分析原因，把烦人的念头全缩成泡泡——啪啪点掉。”</p>
      <div class="card-body">
        <div class="bubble-grid" data-interactive="true"></div>
        <div class="status-pill" id="bubbleStatus">点泡泡把它们全捏爆 (0/9)</div>
      </div>
      <div class="card-footer-tip">点完空白处轻点或滑走 <span class="swipe-arrow">→</span></div>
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
        burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [item.emoji, "✨", "🧊"], 7);

        if (poppedCount === WORRY_BUBBLES.length) {
          status.textContent = "全部清零，大脑内存已释放 100% ⚡";
          status.classList.add("complete");
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["✨", "🧊", "⚡", "🐧", "🚀"], 16);
        } else {
          status.textContent = `已清理 ${poppedCount}/9 个干扰项 🫧`;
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
        <span class="card-badge badge-slate">🐧 02 · 企鹅值班中</span>
        <span class="card-page-num">2 / 7</span>
      </div>
      <p class="card-quote">“今天效率低一点也完全合法。系统允许偶尔降频运行，先缓口气。”</p>
      <div class="card-body">
        <div class="penguin-stage" data-interactive="true">
          <button type="button" class="penguin-btn" aria-label="戳一下企鹅">
            ${penguinSVG("penguin-svg")}
          </button>
          <div class="penguin-speech">戳一下这只企鹅，听听值班员怎么说 🐧</div>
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
      burstParticles(x, y, ["🐧", "🧊", "✨", "⚡"], 6);
    });

    return el;
  }

  function renderTrashCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-teal">🗑️ 03 · 情绪回收站</span>
        <span class="card-page-num">3 / 7</span>
      </div>
      <p class="card-quote">“把今天让人皱眉的破事，直接扔进回收站彻底清空。”</p>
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
          <div class="trash-reply">点上面的标签，直接拖进回收站粉碎 ⚡</div>
        </div>
      </div>
      <div class="card-footer-tip">清空完点击空白处或滑走 <span class="swipe-arrow">→</span></div>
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
        burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, ["✨", "🧊", "⚡", "🎯"], 8);

        if (tossed === TRASH_ITEMS.length) {
          reply.textContent = "回收站已彻底清空！轻装上阵，继续走 ✨";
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
        <span class="card-badge badge-indigo">🧊 04 · 随机补给机</span>
        <span class="card-page-num">4 / 7</span>
      </div>
      <p class="card-quote">“讲大道理太无聊，让企鹅补给机随机掉一条实用安慰。”</p>
      <div class="card-body">
        <div class="gacha-stage" data-interactive="true">
          <div class="gacha-machine">
            <span class="gacha-capsule">🐧</span>
          </div>
          <button type="button" class="gacha-btn">抽一条补给 ⚡</button>
          <div class="gacha-result">点按钮看看随机刷新出什么～</div>
        </div>
      </div>
      <div class="card-footer-tip">抽完点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const machine = el.querySelector(".gacha-machine");
    const capsule = el.querySelector(".gacha-capsule");
    const btn = el.querySelector(".gacha-btn");
    const result = el.querySelector(".gacha-result");
    let lastIdx = -1;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.gacha();

      let idx = Math.floor(Math.random() * SUPPLY_QUOTES.length);
      if (idx === lastIdx) idx = (idx + 1) % SUPPLY_QUOTES.length;
      lastIdx = idx;
      const item = SUPPLY_QUOTES[idx];

      machine.classList.remove("shake");
      void machine.offsetWidth;
      machine.classList.add("shake");

      capsule.textContent = item.icon;
      result.textContent = item.text;
      result.classList.remove("pop");
      void result.offsetWidth;
      result.classList.add("pop");

      const rect = machine.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [item.icon, "✨", "🧊", "⚡"], 8);
    });

    return el;
  }

  function renderBreatheCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-ice">🌬️ 05 · 降频深呼吸</span>
        <span class="card-page-num">5 / 7</span>
      </div>
      <p class="card-quote">“肩膀沉下去，呼吸放慢四秒，先把心跳和思绪调回正常频率。”</p>
      <div class="card-body">
        <div class="breathe-stage" data-interactive="true">
          <div class="breathe-ring-wrap">
            <div class="breathe-halo"></div>
            <div class="breathe-orb">
              <span class="breathe-face">🐧</span>
              <span class="breathe-phase">准备好了吗</span>
            </div>
          </div>
          <button type="button" class="breathe-btn">开始 4 秒深呼吸 🌬️</button>
        </div>
      </div>
      <div class="card-footer-tip">放松好就点击或滑走 <span class="swipe-arrow">→</span></div>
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
      phaseEl.textContent = "准备好了吗";
      btn.textContent = "开始 4 秒深呼吸 🌬️";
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
        face.textContent = "🧊";
        phaseEl.textContent = "稳住停一下";
      }, 3800));

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("hold");
        wrap.classList.add("exhale");
        face.textContent = "🐧";
        phaseEl.textContent = "慢慢呼气～";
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
        SoundFX.tone(440, 0.22, "sine", 0.06, 0, 520);
        btn.textContent = "暂停呼吸练习";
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
        <span class="card-badge badge-amber">⚡ 06 · 能量快充站</span>
        <span class="card-page-num">6 / 7</span>
      </div>
      <p class="card-quote">“你比自己低谷时想的靠谱得多，状态很快就能拉回来。”</p>
      <div class="card-body">
        <div class="battery-stage" data-interactive="true">
          <div class="battery-shell">
            <div class="battery-body">
              <div class="battery-fill"></div>
              <div class="battery-pct">12%</div>
            </div>
            <div class="battery-cap"></div>
          </div>
          <button type="button" class="charge-btn">狂点快速充电 ⚡</button>
          <div class="battery-msg">当前状态电量偏低，快点按钮拉满！</div>
        </div>
      </div>
      <div class="card-footer-tip">充完电点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const fill = el.querySelector(".battery-fill");
    const pctEl = el.querySelector(".battery-pct");
    const btn = el.querySelector(".charge-btn");
    const msg = el.querySelector(".battery-msg");
    let pct = 12;
    let celebrated = false;

    const states = [
      "快充启动中…状态正在回升 ⚡",
      "多巴胺恢复中，继续点！",
      "过半啦！坏情绪已经被顶出去了 🧊",
      "马上满格！高能模式准备就绪 🎯",
      "满电复活！高能状态重新上线 🚀"
    ];

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      pct = pct >= 100 ? pct + 1 : Math.min(100, pct + 18);
      fill.style.width = `${Math.min(100, pct)}%`;
      pctEl.textContent = `${pct}%`;

      SoundFX.charge(pct);
      const rect = btn.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top, ["⚡", "✨", "🧊", "🚀"], 6);

      if (pct >= 100) {
        fill.classList.add("full");
        msg.textContent = pct > 100
          ? `超频充到 ${pct}% 啦！今天稳赢 🚀`
          : states[4];
        btn.textContent = "继续超频充电 🚀";
        if (!celebrated) {
          celebrated = true;
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["⚡", "✨", "🚀", "🐧", "🧊"], 16);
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
        <span class="card-badge badge-ice">🐧 07 · 硬核事实核验</span>
        <span class="card-page-num">7 / 7</span>
      </div>
      <p class="card-quote">“不管今天发生了什么，下面这几条事实永远为 True：”</p>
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
            <span class="fact-subtag">企鹅合伙人 🐧</span>
          </div>
          <p class="facts-signoff">—— 状态已核验，准备搞大事 ✨</p>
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
      <div class="card-badge badge-slate">🐧 EOF · End of Deck</div>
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
        burstParticles(x, y, ["🚀", "🐧", "✨", "⚡", "🧊"], 18);
        floatLabel(x, y, "企鹅合伙人：回头带你搞大事 🚀");
      } else {
        SoundFX.wiggle();
        burstParticles(x, y, ["✨", "🧊", "🐧", "⚡"], 7);
        const word = ENDING_FLOAT_WORDS[(extraTaps - 1) % ENDING_FLOAT_WORDS.length];
        floatLabel(x, y, word);
      }
    };

    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.coverPop();
      burstParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, ["🐧", "✨", "🧊", "🚀"], 14);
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
      burstParticles(cx, cy, ["🐧", "✨", "🧊", "⚡", "🚀"], 20);
      floatLabel(cx, cy - 20, "坏情绪弹走啦 🐧");
    } else {
      SoundFX.swipe();
      card.style.transform = "";
      card.classList.add(direction === "right" ? "fly-right" : "fly-left");
      burstParticles(cx, cy, ["✨", "🧊", "⚡"], 7);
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
