/* ==========================================================================
   Zoe's Happy Hub — Interactive Card Deck & Cute Healing Toys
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
      this.tone(523.25, 0.14, "triangle", 0.09, 0.0);
      this.tone(659.25, 0.14, "triangle", 0.09, 0.06);
      this.tone(783.99, 0.16, "triangle", 0.09, 0.12);
      this.tone(1046.5, 0.24, "sine", 0.08, 0.18);
    },

    swipe() {
      this.tone(440, 0.12, "sine", 0.055, 0, 680);
    },

    pop() {
      this.tone(360, 0.09, "sine", 0.09, 0, 820);
    },

    purr() {
      this.tone(587.33, 0.11, "sine", 0.07, 0);
      this.tone(739.99, 0.14, "sine", 0.06, 0.07);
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
      notes.forEach((n, i) => this.tone(n, 0.22, "triangle", 0.075, i * 0.065));
    }
  };

  /* ---------- Particle & Floating Label Effects ---------- */
  const fxLayer = document.getElementById("fxLayer");

  function burstParticles(x, y, emojis = ["✨", "💛", "🌸", "🫧", "⭐"], count = 12) {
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
    const clampedX = Math.max(76, Math.min(window.innerWidth - 76, x));
    const clampedY = Math.max(70, Math.min(window.innerHeight - 60, y));
    el.style.left = `${clampedX}px`;
    el.style.top = `${clampedY}px`;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  /* ---------- Data for Interactive Toys ---------- */
  const WORRY_BUBBLES = [
    { label: "小委屈", emoji: "🍓", bg: "#ffe4ee", edge: "#ffc2d8" },
    { label: "好累呀", emoji: "☁️", bg: "#e5f3ff", edge: "#c2e2ff" },
    { label: "烦死了", emoji: "✨", bg: "#fff3d1", edge: "#ffe19c" },
    { label: "莫名emo", emoji: "🌷", bg: "#efe5ff", edge: "#d8c4ff" },
    { label: "不想动", emoji: "🐱", bg: "#ffe9dd", edge: "#ffcfb5" },
    { label: "小焦虑", emoji: "🍀", bg: "#e0f7ee", edge: "#bae9d6" },
    { label: "叹口气", emoji: "☀️", bg: "#fff4d9", edge: "#ffe3a4" },
    { label: "坏情绪", emoji: "🍰", bg: "#ffe4eb", edge: "#ffc0d2" },
    { label: "别管我", emoji: "💛", bg: "#eaf2ff", edge: "#c7ddff" }
  ];

  const KITTY_LINES = [
    "喵呜～摸一下，烦恼少一半 🐾",
    "咕噜咕噜…Zoe 今天已经很棒啦 💛",
    "再摸摸头，坏心情就会化成棉花糖 ☁️",
    "小猫宣布：今晚只准 Zoe 开心 ✨",
    "咕噜咕噜～正在给 Zoe 输送无限温暖 🫶",
    "小猫赖着不走啦，要一直陪你贴贴 🐱"
  ];

  const TRASH_ITEMS = [
    { text: "莫名其妙的烦", reply: "咔嚓粉碎！已自动转化为今天份的小确幸 ✨" },
    { text: "电量不足 1%", reply: "已回收！今晚的甜梦和小惊喜正在派送中 🌙" },
    { text: "今天的小委屈", reply: "全部吃掉啦！以后只给 Zoe 留甜甜的事 🍓" }
  ];

  const GACHA_FORTUNES = [
    { icon: "🍬", text: "Zoe 今日宜：喝一杯喜欢的甜饮，所有烦心事自动退散！" },
    { icon: "🫂", text: "系统检测到 Zoe 心情偏低，已紧急空投 999 个超级大抱抱！" },
    { icon: "🌍", text: "小冷知识：地球每天都在自转，说明全世界都在围着 Zoe 转（差不多吧！）" },
    { icon: "🌈", text: "坏心情只是临时路过的小乌云，风一吹，接下来全是好天气。" },
    { icon: "🍰", text: "特批 Zoe 今日拥有「理直气壮什么都不干」的 VIP 免责卡一张！" },
    { icon: "✨", text: "好运正在加急派件中，收件人：Zoe，预计很快准时到账。" },
    { icon: "🐱", text: "如果今天过得不够温柔，那就把剩下的时间留给可爱和发呆吧。" },
    { icon: "🌸", text: "偷偷告诉你：你笑起来的时候，比春天的太阳还治愈。" }
  ];

  const ENDING_STAGES = [
    {
      mascot: "🐻‍❄️",
      title: "好啦，翻到底啦 ✨",
      desc: "真的再点就没有了哦～"
    },
    {
      mascot: "🫣",
      title: "哎呀，还点！",
      desc: "说了再点就没有了嘛，后面真的空空如也啦 👀"
    },
    {
      mascot: "🫧",
      title: "真的一滴库存都没啦",
      desc: "再点屏幕也要被 Zoe 戳出小酒窝了！"
    },
    {
      mascot: "🌺",
      title: "好吧好吧，服了你啦",
      desc: "送你最后一朵偷偷藏起来的秘密小红花，专治一切不开心 🌺"
    },
    {
      mascot: "☁️",
      title: "这回是真的真的一页都没有了",
      desc: "希望现在的 Zoe 心情有变好一点点。想再玩一遍就点下面哦 💛"
    }
  ];

  const ENDING_FLOAT_WORDS = [
    "开心 +1 ✨",
    "好运 +1 🍀",
    "抱抱 +1 🫂",
    "Zoe 最棒 💛",
    "烦恼 -99 🫧",
    "甜甜 +1 🍓"
  ];

  /* ---------- Deck Definition (Cover + 7 Cards + Ending = 9 Pages) ---------- */
  const CARDS = [
    {
      id: "cover",
      theme: "cover",
      hint: "点一下页面，弹走不开心 ✨",
      render: renderCoverCard
    },
    {
      id: "bubble",
      theme: "bubble",
      hint: "点空白处或左右滑走看下一页 →",
      render: renderBubbleCard
    },
    {
      id: "kitty",
      theme: "kitty",
      hint: "撸完猫点空白处，划走这一页 →",
      render: renderKittyCard
    },
    {
      id: "trash",
      theme: "trash",
      hint: "丢完坏情绪，点击或滑走继续 →",
      render: renderTrashCard
    },
    {
      id: "gacha",
      theme: "gacha",
      hint: "多扭几颗也没关系，点空白处换页 →",
      render: renderGachaCard
    },
    {
      id: "breathe",
      theme: "breathe",
      hint: "慢慢呼完这口气，点击进入下一页 →",
      render: renderBreatheCard
    },
    {
      id: "battery",
      theme: "battery",
      hint: "充完电啦，点击划走看小纸条 →",
      render: renderBatteryCard
    },
    {
      id: "note",
      theme: "note",
      hint: "再翻一页就是最后啦 🌷",
      render: renderNoteCard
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
      <div class="cover-tag">☁️ 专属不开心急救小站 · 仅限本人签收</div>
      <div class="cover-center">
        <div class="mascot-wrap" aria-hidden="true">
          <span class="mascot-sparkle s1">✨</span>
          <span class="mascot-sparkle s2">🌸</span>
          <span class="mascot-sparkle s3">⭐</span>
          <svg viewBox="0 0 180 150" width="144" height="122" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Soft halo -->
            <ellipse cx="90" cy="126" rx="52" ry="11" fill="#FFE2EC" opacity="0.7"/>
            <!-- Chubby cloud bunny-cat body -->
            <path d="M46 96 C26 96 18 76 30 62 C26 42 46 28 65 36 C74 22 106 22 115 36 C134 28 154 42 150 62 C162 76 154 96 134 96 C128 112 112 118 90 118 C68 118 52 112 46 96 Z" fill="#FFFFFF" stroke="#FFD2E2" stroke-width="3.5" stroke-linejoin="round"/>
            <!-- Little cute ears -->
            <path d="M56 35 L48 16 C47 13 51 11 54 13 L71 26 Z" fill="#FFFFFF" stroke="#FFD2E2" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M124 35 L132 16 C133 13 129 11 126 13 L109 26 Z" fill="#FFFFFF" stroke="#FFD2E2" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M56 30 L52 19 L63 26 Z" fill="#FFD3E2"/>
            <path d="M124 30 L128 19 L117 26 Z" fill="#FFD3E2"/>
            <!-- Rosy cheeks -->
            <ellipse cx="61" cy="76" rx="9" ry="5.5" fill="#FFB7CE" opacity="0.72"/>
            <ellipse cx="119" cy="76" rx="9" ry="5.5" fill="#FFB7CE" opacity="0.72"/>
            <!-- Cute eyes -->
            <circle cx="71" cy="67" r="4.8" fill="#4A3B3C"/>
            <circle cx="109" cy="67" r="4.8" fill="#4A3B3C"/>
            <circle cx="69.5" cy="65.2" r="1.6" fill="#FFFFFF"/>
            <circle cx="107.5" cy="65.2" r="1.6" fill="#FFFFFF"/>
            <!-- Sweet smile -->
            <path d="M84 74 Q90 80 96 74" stroke="#4A3B3C" stroke-width="2.8" stroke-linecap="round" fill="none"/>
            <!-- Tiny golden star held in paws -->
            <path d="M90 87 L93.2 94.2 L101 95 L95 100.1 L96.8 107.8 L90 103.6 L83.2 107.8 L85 100.1 L79 95 L86.8 94.2 Z" fill="#FFD86B" stroke="#F4B841" stroke-width="1.6" stroke-linejoin="round"/>
          </svg>
        </div>

        <h1 class="zoe-title" aria-label="Zoe">
          <span class="zoe-letter">Z</span><span class="zoe-letter">o</span><span class="zoe-letter">e</span>
        </h1>

        <p class="cover-subtitle">
          如果此刻有一点点不开心，<br />
          就把这几页小可爱收下吧 🌷
        </p>
      </div>

      <div class="cover-cta">点一下，弹走这一页 🫧</div>
    `;
    return el;
  }

  function renderBubbleCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-pink">🫧 01 · 捏捏解压</span>
        <span class="card-page-num">1 / 7</span>
      </div>
      <p class="card-quote">“所有的不开心，都可以先缩成小泡泡，然后——啪！”</p>
      <div class="card-body">
        <div class="bubble-grid" data-interactive="true"></div>
        <div class="status-pill" id="bubbleStatus">点泡泡把它们全捏爆 (0/9)</div>
      </div>
      <div class="card-footer-tip">捏完点空白处或滑走 <span class="swipe-arrow">→</span></div>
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
          status.textContent = "烦恼全部清零啦！Zoe 好棒 ✨";
          status.classList.add("complete");
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["✨", "🌸", "💛", "🍓", "⭐"], 18);
        } else {
          status.textContent = `已捏爆 ${poppedCount}/9 个小烦恼 🫧`;
        }
      });

      grid.appendChild(btn);
    });

    return el;
  }

  function renderKittyCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-peach">🐱 02 · 摸摸头</span>
        <span class="card-page-num">2 / 7</span>
      </div>
      <p class="card-quote">“今天就算什么都不想做，也完全没关系。世界很大，今天允许 Zoe 只负责可爱和喘口气。”</p>
      <div class="card-body">
        <div class="kitty-stage" data-interactive="true">
          <button type="button" class="kitty-btn" aria-label="摸摸小猫">
            <svg class="kitty-svg" viewBox="0 0 180 164" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Ground shadow -->
              <ellipse cx="90" cy="144" rx="58" ry="11" fill="#FFE4D2" opacity="0.75"/>
              <!-- Curled tail -->
              <path d="M138 124 C162 122 168 96 150 86 C140 81 134 91 142 97" stroke="#FFBC8F" stroke-width="11" stroke-linecap="round" fill="none"/>
              <!-- Ears -->
              <path d="M44 66 L36 30 C35 25 41 22 45 25 L72 47 Z" fill="#FFD3B0" stroke="#F0A87A" stroke-width="3" stroke-linejoin="round"/>
              <path d="M136 66 L144 30 C145 25 139 22 135 25 L108 47 Z" fill="#FFD3B0" stroke="#F0A87A" stroke-width="3" stroke-linejoin="round"/>
              <path d="M46 58 L42 35 L62 49 Z" fill="#FFB5C5"/>
              <path d="M134 58 L138 35 L118 49 Z" fill="#FFB5C5"/>
              <!-- Chubby peach kitty body -->
              <ellipse cx="90" cy="96" rx="58" ry="48" fill="#FFE6D0" stroke="#F0A87A" stroke-width="3"/>
              <!-- Forehead stripes -->
              <path d="M82 51 L82 61 M90 49 L90 63 M98 51 L98 61" stroke="#F2A97B" stroke-width="3.2" stroke-linecap="round"/>
              <!-- Cheeks -->
              <ellipse cx="56" cy="95" rx="9" ry="5.5" fill="#FFA6BE" opacity="0.75"/>
              <ellipse cx="124" cy="95" rx="9" ry="5.5" fill="#FFA6BE" opacity="0.75"/>
              <!-- Normal eyes -->
              <g class="kitty-eyes-normal">
                <circle cx="68" cy="84" r="5" fill="#4A3B3C"/>
                <circle cx="112" cy="84" r="5" fill="#4A3B3C"/>
                <circle cx="66.5" cy="82.2" r="1.7" fill="#FFFFFF"/>
                <circle cx="110.5" cy="82.2" r="1.7" fill="#FFFFFF"/>
              </g>
              <!-- Happy squinted eyes when petted -->
              <g class="kitty-eyes-happy">
                <path d="M60 86 Q68 76 76 86" stroke="#4A3B3C" stroke-width="3.4" stroke-linecap="round" fill="none"/>
                <path d="M104 86 Q112 76 120 86" stroke="#4A3B3C" stroke-width="3.4" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Cute nose & mouth -->
              <polygon points="90,89 86,93 94,93" fill="#FF92AE"/>
              <path d="M83 96 Q86.5 101 90 96 Q93.5 101 97 96" stroke="#4A3B3C" stroke-width="2.6" stroke-linecap="round" fill="none"/>
              <!-- Little paws -->
              <ellipse cx="68" cy="134" rx="13" ry="9" fill="#FFF4EA" stroke="#F0A87A" stroke-width="2.5"/>
              <ellipse cx="112" cy="134" rx="13" ry="9" fill="#FFF4EA" stroke="#F0A87A" stroke-width="2.5"/>
            </svg>
          </button>
          <div class="kitty-speech">点点小猫头，收获呼噜呼噜治愈力 🐾</div>
        </div>
      </div>
      <div class="card-footer-tip">点击空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const kittyBtn = el.querySelector(".kitty-btn");
    const speech = el.querySelector(".kitty-speech");
    let pets = 0;
    let happyTimer = null;

    kittyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      pets += 1;
      SoundFX.purr();

      kittyBtn.classList.add("happy", "petting");
      setTimeout(() => kittyBtn.classList.remove("petting"), 160);
      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => kittyBtn.classList.remove("happy"), 1100);

      const line = KITTY_LINES[(pets - 1) % KITTY_LINES.length];
      speech.textContent = `${line}（已撸 ${pets} 次）`;

      const rect = kittyBtn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      burstParticles(x, y, ["🧡", "💛", "🐾", "✨"], 6);
    });

    return el;
  }

  function renderTrashCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-mint">🗑️ 03 · 丢掉不开心</span>
        <span class="card-page-num">3 / 7</span>
      </div>
      <p class="card-quote">“把刚才那点让人皱眉的小事，团成小纸团统统丢掉吧。”</p>
      <div class="card-body">
        <div class="trash-box" data-interactive="true">
          <div class="mood-chips"></div>
          <div class="bin-wrap" aria-hidden="true">
            <svg width="74" height="78" viewBox="0 0 80 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="16" width="52" height="10" rx="5" fill="#84DBBD"/>
              <rect x="30" y="9" width="20" height="8" rx="4" fill="#68CBA9"/>
              <path d="M20 26 H60 L55 72 C54.5 76 51.5 78 47.5 78 H32.5 C28.5 78 25.5 76 25 72 L20 26 Z" fill="#C4F1E0" stroke="#7AD6B7" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Cute bin face -->
              <circle cx="33" cy="50" r="3" fill="#3B6E5C"/>
              <circle cx="47" cy="50" r="3" fill="#3B6E5C"/>
              <path d="M36 57 Q40 61 44 57" stroke="#3B6E5C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              <ellipse cx="27" cy="54" rx="4" ry="2.5" fill="#FFA8BC" opacity="0.7"/>
              <ellipse cx="53" cy="54" rx="4" ry="2.5" fill="#FFA8BC" opacity="0.7"/>
            </svg>
          </div>
          <div class="trash-reply">点上面的坏情绪标签，喂给情绪粉碎机 🫧</div>
        </div>
      </div>
      <div class="card-footer-tip">丢完点击空白处或滑走 <span class="swipe-arrow">→</span></div>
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
        burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, ["✨", "🌟", "🍀", "🫧"], 8);

        if (tossed === TRASH_ITEMS.length) {
          reply.textContent = "全部清空完毕！现在的 Zoe 轻飘飘、亮晶晶 ✨";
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
        <span class="card-badge badge-lavender">🍬 04 · 好运扭蛋机</span>
        <span class="card-page-num">4 / 7</span>
      </div>
      <p class="card-quote">“不知道怎么哄你的时候，就请好运扭蛋机随机派送一颗甜糖。”</p>
      <div class="card-body">
        <div class="gacha-stage" data-interactive="true">
          <div class="gacha-machine">
            <span class="gacha-capsule">🎁</span>
          </div>
          <button type="button" class="gacha-btn">扭一颗开心糖 ✨</button>
          <div class="gacha-result">点按钮看看今天掉出什么好运～</div>
        </div>
      </div>
      <div class="card-footer-tip">扭完点空白处或滑走 <span class="swipe-arrow">→</span></div>
    `;

    const machine = el.querySelector(".gacha-machine");
    const capsule = el.querySelector(".gacha-capsule");
    const btn = el.querySelector(".gacha-btn");
    const result = el.querySelector(".gacha-result");
    let lastIdx = -1;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.gacha();

      let idx = Math.floor(Math.random() * GACHA_FORTUNES.length);
      if (idx === lastIdx) idx = (idx + 1) % GACHA_FORTUNES.length;
      lastIdx = idx;
      const fortune = GACHA_FORTUNES[idx];

      machine.classList.remove("shake");
      void machine.offsetWidth;
      machine.classList.add("shake");

      capsule.textContent = fortune.icon;
      result.textContent = fortune.text;
      result.classList.remove("pop");
      void result.offsetWidth;
      result.classList.add("pop");

      const rect = machine.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, [fortune.icon, "✨", "💜", "🌸"], 9);
    });

    return el;
  }

  function renderBreatheCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-sky">☁️ 05 · 呼——吸——</span>
        <span class="card-page-num">5 / 7</span>
      </div>
      <p class="card-quote">“肩膀放下来一点点，眉头松开一点点。和小云朵一起慢慢呼一口气吧。”</p>
      <div class="card-body">
        <div class="breathe-stage" data-interactive="true">
          <div class="breathe-ring-wrap">
            <div class="breathe-halo"></div>
            <div class="breathe-orb">
              <span class="breathe-face">☁️</span>
              <span class="breathe-phase">准备好了吗</span>
            </div>
          </div>
          <button type="button" class="breathe-btn">开始跟着深呼吸 🌬️</button>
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
      face.textContent = "☁️";
      phaseEl.textContent = "准备好了吗";
      btn.textContent = "开始跟着深呼吸 🌬️";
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
        face.textContent = "✨";
        phaseEl.textContent = "轻轻停一下";
      }, 3800));

      timers.push(setTimeout(() => {
        if (!running) return;
        wrap.classList.remove("hold");
        wrap.classList.add("exhale");
        face.textContent = "☁️";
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
        <span class="card-badge badge-butter">⚡ 06 · 紧急充电</span>
        <span class="card-page-num">6 / 7</span>
      </div>
      <p class="card-quote">“你比自己以为的更厉害，也比自己以为的更值得被偏爱。”</p>
      <div class="card-body">
        <div class="battery-stage" data-interactive="true">
          <div class="battery-shell">
            <div class="battery-body">
              <div class="battery-fill"></div>
              <div class="battery-pct">12%</div>
            </div>
            <div class="battery-cap"></div>
          </div>
          <button type="button" class="charge-btn">给 Zoe 狂点充电 ⚡</button>
          <div class="battery-msg">当前开心电量偏低，快点按钮充回来！</div>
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

    const praises = [
      "电量上升中…Zoe 今天也超可爱的！",
      "正在注入甜甜能量 🍓",
      "一半啦！坏情绪已经被挤出去了 ✨",
      "马上满格！闪闪发光准备上线 🌟",
      "满电复活！100% 闪闪发光的 Zoe 已上线 🔋✨"
    ];

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      pct = pct >= 100 ? pct + 1 : Math.min(100, pct + 18);
      fill.style.width = `${Math.min(100, pct)}%`;
      pctEl.textContent = `${pct}%`;

      SoundFX.charge(pct);
      const rect = btn.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top, ["⚡", "✨", "💛", "🌟"], 6);

      if (pct >= 100) {
        fill.classList.add("full");
        msg.textContent = pct > 100
          ? `电量溢出来啦 (${pct}%)！今天注定超级好运 🌈`
          : praises[4];
        btn.textContent = "继续超额加满 🌈";
        if (!celebrated) {
          celebrated = true;
          SoundFX.celebrate();
          burstParticles(window.innerWidth / 2, window.innerHeight / 2, ["⚡", "✨", "🌈", "💛", "🌸"], 18);
        }
      } else if (pct >= 75) {
        fill.classList.add("mid");
        msg.textContent = praises[3];
      } else if (pct >= 50) {
        fill.classList.add("mid");
        msg.textContent = praises[2];
      } else if (pct >= 30) {
        msg.textContent = praises[1];
      } else {
        msg.textContent = praises[0];
      }
    });

    return el;
  }

  function renderNoteCard() {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="card-header">
        <span class="card-badge badge-pink">💌 07 · 悄悄话</span>
        <span class="card-page-num">7 / 7</span>
      </div>
      <div class="card-body">
        <div class="note-paper">
          <div class="note-tape"></div>
          <p class="note-salutation">To 可爱的 Zoe：</p>
          <p class="note-text">
            不开心只是路过的小乌云，它待不了太久的。<br />
            难过的时候不用急着坚强，慢慢来也没关系。<br />
            不管今天发生了什么，希望翻到这里的 Zoe，嘴角能偷偷上扬一毫米。✨
          </p>
          <p class="note-ps">往后翻还有最后一页哦 🌷</p>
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
      <div class="card-badge badge-lavender">🌙 The End</div>
      <div class="cover-center">
        <div class="ending-mascot">🐻‍❄️</div>
        <h2 class="ending-title">好啦，翻到底啦 ✨</h2>
        <p class="ending-desc">真的再点就没有了哦～</p>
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

      counterPill.textContent = `不信邪地戳了 ${extraTaps} 下 🫧`;
      counterPill.classList.add("show");

      const x = clientX || window.innerWidth / 2;
      const y = clientY || window.innerHeight / 2;

      if (extraTaps === 3) {
        SoundFX.celebrate();
        burstParticles(x, y, ["🌺", "🌸", "🌷", "✨", "💛"], 20);
        floatLabel(x, y - 10, "秘密小红花送给 Zoe 🌺");
      } else {
        SoundFX.wiggle();
        burstParticles(x, y, ["✨", "💛", "🫧", "🌸"], 7);
        const word = ENDING_FLOAT_WORDS[(extraTaps - 1) % ENDING_FLOAT_WORDS.length];
        floatLabel(x, y - 10, word);
      }
    };

    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SoundFX.coverPop();
      burstParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, ["✨", "☁️", "🌸", "💛"], 14);
      rebuildDeck();
    });

    return el;
  }

  /* ---------- Deck Rendering & Navigation ---------- */
  function buildProgressDots() {
    progressDotsEl.innerHTML = "";
    // Dots for pages 1..7 + ending (total 8 dots after cover)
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
      if (idx < currentIndex) {
        // Already dismissed
        return;
      }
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

    // Clean up breathing animation if leaving card 5
    if (CARDS[currentIndex].id === "breathe" && typeof stopBreathingFn === "function") {
      stopBreathingFn();
    }

    isTransitioning = true;

    const cx = tapX ?? window.innerWidth / 2;
    const cy = tapY ?? window.innerHeight / 2;

    if (isCover) {
      SoundFX.coverPop();
      card.classList.add("pop-away");
      burstParticles(cx, cy, ["✨", "🌸", "💛", "🫧", "⭐", "🌷"], 22);
      floatLabel(cx, cy - 20, "不开心弹走啦 ✨");
    } else {
      SoundFX.swipe();
      card.style.transform = "";
      card.classList.add(direction === "right" ? "fly-right" : "fly-left");
      burstParticles(cx, cy, ["✨", "🫧", "💛"], 7);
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

      // Cover card: tap or swipe -> pop away!
      if (index === 0) {
        dismissCurrentCard("pop", e.clientX, e.clientY);
        return;
      }

      // Ending card: playful tap reaction!
      if (index === CARDS.length - 1) {
        if (typeof card._handleEndingTap === "function") {
          card._handleEndingTap(e.clientX, e.clientY);
        }
        return;
      }

      // Normal card: swipe past threshold OR clean tap -> fly away!
      if (Math.abs(dx) > 76) {
        dismissCurrentCard(dx > 0 ? "right" : "left", e.clientX, e.clientY);
      } else if (dist <= 16) {
        const dir = index % 2 === 1 ? "left" : "right";
        dismissCurrentCard(dir, e.clientX, e.clientY);
      } else {
        // Spring back smoothly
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
