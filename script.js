/* =========================================================
   Happy Birthday, My Love ❤️ — script.js
   Full 5-Page SPA Logic, Happy Birthday Synthesizer Music, Sound FX & SVG Icons
   ========================================================= */

(function () {
  "use strict";

  /* ---------------- Elements ---------------- */
  const welcome         = document.getElementById("welcome");
  const openBtn         = document.getElementById("open-btn");
  const welcomeGift     = document.getElementById("welcome-gift");
  const main            = document.getElementById("main");
  const navBtns         = document.querySelectorAll(".nav-btn");
  const pageSections    = document.querySelectorAll(".page-section");
  const soundToggleBtn  = document.getElementById("sound-toggle-btn");
  const soundIconOn     = document.getElementById("sound-icon-on");
  const soundIconOff    = document.getElementById("sound-icon-off");
  const heartsLayer     = document.getElementById("hearts-layer");

  /* Page 1 Elements */
  const envelope        = document.getElementById("envelope");
  const letterCard      = document.getElementById("letter-card");
  const letterText      = document.getElementById("letter-text");
  const letterCursor    = document.getElementById("letter-cursor");
  const kissBtn         = document.getElementById("kiss-btn");

  /* Page 2 Puzzle Elements */
  const puzzleTabs      = document.querySelectorAll(".puzzle-tab");
  const gameContainers  = document.querySelectorAll(".game-container");
  const memoryGrid      = document.getElementById("memory-grid");
  const memoryScore     = document.getElementById("memory-score");
  const memoryMoves     = document.getElementById("memory-moves");
  const memoryReset     = document.getElementById("memory-reset");

  const scrambledWord   = document.getElementById("scrambled-word");
  const cipherHint      = document.getElementById("cipher-hint");
  const cipherInput     = document.getElementById("cipher-input");
  const cipherSubmit    = document.getElementById("cipher-submit");
  const cipherFeedback  = document.getElementById("cipher-feedback");
  const cipherLevel     = document.getElementById("cipher-level");

  const mazeBoard       = document.getElementById("maze-board");
  const mazeBtns        = document.querySelectorAll(".maze-btn");

  const quizQuestion    = document.getElementById("quiz-question");
  const quizOptions     = document.getElementById("quiz-options");
  const quizFeedback    = document.getElementById("quiz-feedback");

  /* Page 3 Gallery Elements */
  const slides          = Array.from(document.querySelectorAll(".slide"));
  const dotsWrap        = document.getElementById("slide-dots");
  const prevBtn         = document.getElementById("prev-slide");
  const nextBtn         = document.getElementById("next-slide");
  const polaroids       = document.querySelectorAll(".polaroid-card");
  const lightbox        = document.getElementById("lightbox");
  const lightboxImg     = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose   = document.getElementById("lightbox-close");

  /* Page 4 Story Elements */
  const drawCardBtn     = document.getElementById("draw-card-btn");
  const loveJar         = document.getElementById("love-jar");
  const reasonDisplay   = document.getElementById("reason-display");
  const reasonBangla    = document.getElementById("reason-bangla");
  const reasonEnglish   = document.getElementById("reason-english");

  /* Page 5 Celebrate Elements */
  const candle          = document.getElementById("candle");
  const flame           = document.getElementById("flame");
  const cakeHint        = document.getElementById("cake-hint");
  const giftBox         = document.getElementById("gift-box");
  const giftModal       = document.getElementById("gift-modal");
  const giftModalClose  = document.getElementById("gift-modal-close");
  const wishInput       = document.getElementById("wish-input");
  const sendWishBtn     = document.getElementById("send-wish-btn");
  const wishCloud       = document.getElementById("wish-cloud");
  const celebrateBtn    = document.getElementById("celebrate-btn");
  const restartBtn      = document.getElementById("restart-btn");

  /* ---------------- Data (Dedicated to Wife, Continuous Flow Letter) ---------------- */
  const BENGALI_LOVE_LETTER = 
`আমার প্রিয়তমা স্ত্রী, হৃদয়ের সবটুকু আবেগ আর অনুভূতির রং ছড়িয়ে তোমাকে জানাই জন্মদিনের অশেষ ভালোবাসা ও শুভেচ্ছা। যেদিন তুমি আমার স্ত্রী হয়ে আমার জীবনে এসেছিলে, সেদিন যেন আমাদের ঘরটি স্বর্গীয় শান্তিতে ভরে গিয়েছিল। তুমি শুধুই আমার স্ত্রী নও, তুমি আমার অর্ধাঙ্গিনী, আমার পথচলার অনুপ্রেরণা, আমার সুখ-দুঃখের একমাত্র ঠিকানা। তোমার একঝলক মিষ্টি হাসি আমার দীর্ঘ দিনের সমস্ত ক্লান্তি নিমেষেই দূর করে দেয়। তোমার নিষ্পাপ দুটি চোখের মায়ায় আমি প্রতিদিন নতুন করে তোমার প্রেমে পড়ি। সারাজীবন তোমার এই মিষ্টি হাতটি শক্ত করে ধরে পাশাপাশি হেঁটে যেতে চাই। জীবনের যত আলো-আঁধারি আসুক না কেন, আমি সর্বদাই তোমার পাশে থাকব। আজকের এই বিশেষ দিনে সৃষ্টিকর্তার কাছে প্রার্থনা করি—তোমার প্রতিটি স্বপ্ন যেন পূর্ণতা পায়, তোমার জীবন যেন অফুরন্ত হাসিতে ভরে ওঠে। শুভ জন্মদিন, আমার হিয়া! সবসময় এভাবেই মিষ্টি হেসে আমার পাশে থেকো। চিরদিনের জন্য তোমার স্বামী, উৎস ❤️`;

  const REASONS_LIST = [
    { bn: "তোমার মিষ্টি হাসিতে আমার পুরো ঘর আলোকিত হয়ে ওঠে।", en: "Your sweet smile lights up our entire home." },
    { bn: "তুমি যেভাবে প্রতিদিন আমার খেয়াল রাখো এবং সংসার সামলাও।", en: "The caring way you take care of me and our family every single day." },
    { bn: "তোমার চোখের নিষ্পাপ মায়া আমাকে মুগ্ধ করে।", en: "The innocent magic in your eyes leaves me spellbound." },
    { bn: "আমার স্ত্রী হিসেবে তোমাকে পাওয়া আমার জীবনের সবচেয়ে বড় সৌভাগ্য।", en: "Having you as my wife is the greatest blessing of my life." },
    { bn: "তোমার সাথে কাটানো প্রতিটি দিন সুখে ভরা।", en: "Every single day spent with you is filled with happiness." },
    { bn: "তুমি আমার জীবনের সবচেয়ে সুন্দর ও মূল্যবান অর্ধাঙ্গিনী।", en: "You are the most beautiful and precious soulmate of my life." },
    { bn: "তোমার সরলতা আর পবিত্র ভালোবাসা।", en: "Your simplicity and pure, unconditional love." },
    { bn: "আমার সব পাগলামি সহ্য করার মিষ্টি ক্ষমতা তোমার আছে!", en: "You have the sweet patience to tolerate all my craziness!" },
    { bn: "তোমার কণ্ঠের মিষ্টি সুর শুনতে আমার সবচেয়ে ভালো লাগে।", en: "Listening to your gentle voice is my favorite thing." },
    { bn: "তুমি আমাকে একজন উন্নত স্বামী হতে অনুপ্রাণিত করো।", en: "You inspire me every day to be a better husband." }
  ];

  // Premium SVG Icons for Memory Cards
  const SVG_MEM_ICONS = [
    { id: "heart", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ff2a6d"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>` },
    { id: "star", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ffd700"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>` },
    { id: "ring", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ff758c" stroke="#ffd700" stroke-width="1.5"><circle cx="12" cy="14" r="7"/><path d="M12 3l2 4h-4z"/></svg>` },
    { id: "gift", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ff2a6d"><path d="M20 6h-3.17c.1-.32.17-.65.17-1 0-1.66-1.34-3-3-3-1.3 0-2.4.84-2.82 2H12.8C12.38 2.84 11.28 2 10 2 8.34 2 7 3.34 7 5c0 .35.07.68.17 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zM10 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/></svg>` },
    { id: "envelope", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ffd700"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>` },
    { id: "music", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ff758c"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>` },
    { id: "sun", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ffd700"><circle cx="12" cy="12" r="5"/><path stroke="#ffd700" stroke-width="2" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>` },
    { id: "sparkle", svg: `<svg class="svg-game-icon" viewBox="0 0 24 24" fill="#ff2a6d"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61z"/></svg>` }
  ];

  /* =========================================================
     HAPPY BIRTHDAY BACKGROUND MUSIC & SOUND FX SYNTHESIZER
     ========================================================= */
  let audioCtx = null;
  let isMuted = false;
  let bdayTimer = null;
  let bdayIndex = 0;

  const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, Bb4 = 466.16, C5 = 523.25;
  
  const HAPPY_BIRTHDAY_MELODY = [
    { f: C4, d: 0.3 }, { f: C4, d: 0.3 }, { f: D4, d: 0.6 }, { f: C4, d: 0.6 }, { f: F4, d: 0.6 }, { f: E4, d: 1.0 },
    { f: C4, d: 0.3 }, { f: C4, d: 0.3 }, { f: D4, d: 0.6 }, { f: C4, d: 0.6 }, { f: G4, d: 0.6 }, { f: F4, d: 1.0 },
    { f: C4, d: 0.3 }, { f: C4, d: 0.3 }, { f: C5, d: 0.6 }, { f: A4, d: 0.6 }, { f: F4, d: 0.6 }, { f: E4, d: 0.6 }, { f: D4, d: 0.8 },
    { f: Bb4, d: 0.3 }, { f: Bb4, d: 0.3 }, { f: A4, d: 0.6 }, { f: F4, d: 0.6 }, { f: G4, d: 0.6 }, { f: F4, d: 1.2 }
  ];

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, type = "sine", duration = 0.4, startVol = 0.1, endVol = 0.001) {
    if (isMuted || !freq) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(startVol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(endVol, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }

  function startHappyBirthdayMusic() {
    if (bdayTimer) return;
    
    function playNextNote() {
      if (isMuted) {
        bdayTimer = setTimeout(playNextNote, 1000);
        return;
      }
      const noteItem = HAPPY_BIRTHDAY_MELODY[bdayIndex % HAPPY_BIRTHDAY_MELODY.length];
      playTone(noteItem.f, "sine", noteItem.d * 1.2, 0.08, 0.001);
      
      bdayIndex++;
      const nextDelay = (noteItem.d * 1000) + 120;
      bdayTimer = setTimeout(playNextNote, nextDelay);
    }

    playNextNote();
  }

  function playHoverSound() { playTone(659.25, "sine", 0.12, 0.02); }
  function playClickSound() { playTone(523.25, "triangle", 0.16, 0.06); }
  
  function playCardFlipSound() {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {}
  }

  function playKissSound() {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch (e) {}
  }

  function playVictorySound() {
    const arpeggio = [523.25, 659.25, 783.99, 1046.50];
    arpeggio.forEach((note, index) => {
      setTimeout(() => playTone(note, "sine", 0.35, 0.12), index * 90);
    });
  }

  function playBlowCandleSound() {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(400, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
      whiteNoise.stop(ctx.currentTime + 0.4);
      setTimeout(() => playTone(220, "triangle", 0.15, 0.08), 150);
    } catch (e) {}
  }

  function playBalloonSound() {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
  }

  function toggleSound() {
    getAudioContext();
    isMuted = !isMuted;
    if (isMuted) {
      soundIconOn.style.display = "none";
      soundIconOff.style.display = "block";
    } else {
      soundIconOn.style.display = "block";
      soundIconOff.style.display = "none";
      playClickSound();
      startHappyBirthdayMusic();
    }
  }

  soundToggleBtn.addEventListener("click", toggleSound);

  function ensureAudioOnTouch() {
    getAudioContext();
    startHappyBirthdayMusic();
    window.removeEventListener("pointerdown", ensureAudioOnTouch);
  }
  window.addEventListener("pointerdown", ensureAudioOnTouch);

  // Attach hover chimes
  document.querySelectorAll("button, .memory-card, .polaroid-card, .love-jar, .envelope, .cake, .gift-box-interactive").forEach(el => {
    el.addEventListener("mouseenter", playHoverSound);
  });

  /* ---------------- Particle Engine (Canvas) ---------------- */
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * -0.8 - 0.2;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.color = Math.random() > 0.4 ? "#ff758c" : "#ffd700";
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
        this.reset();
        this.y = canvas.height + 10;
      }
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 45; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // Sparkle trail on pointer move
  window.addEventListener("pointermove", (e) => {
    if (Math.random() > 0.35) return;
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle-particle";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.width = (Math.random() * 6 + 4) + "px";
    sparkle.style.height = sparkle.style.width;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  });

  /* ---------------- Floating Hearts ---------------- */
  function spawnHeart() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.innerHTML = `<svg viewBox="0 0 24 24" fill="#ff758c" style="width:100%;height:100%;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    const left = Math.random() * 95;
    const duration = 6 + Math.random() * 5;
    const drift = (Math.random() * 100 - 50) + "px";
    const size = 16 + Math.random() * 16;

    heart.style.left = left + "vw";
    heart.style.width = size + "px";
    heart.style.height = size + "px";
    heart.style.setProperty("--drift", drift);
    heart.style.animationDuration = duration + "s";

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }
  setInterval(spawnHeart, 900);

  /* ---------------- Confetti ---------------- */
  function burstConfetti() {
    if (typeof confetti !== "function") return;
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ff2a6d", "#ff758c", "#ffd700", "#ffffff"]
    });
  }

  /* ---------------- Navigation Dock SPA ---------------- */
  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      navBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      pageSections.forEach(sec => {
        if (sec.id === target) {
          sec.classList.add("active");
        } else {
          sec.classList.remove("active");
        }
      });
      playClickSound();
    });
  });

  /* ---------------- Welcome Screen ---------------- */
  openBtn.addEventListener("click", openSurprise);
  welcomeGift.addEventListener("click", openSurprise);

  function openSurprise() {
    welcome.classList.add("is-closing");
    playVictorySound();
    burstConfetti();

    setTimeout(() => {
      welcome.hidden = true;
      main.hidden = false;
      typeBengaliLetter();
      initMemoryGame();
      initCipherGame();
      initMazeGame();
      initQuizGame();
      startSlideshow();
    }, 600);
  }

  /* ---------------- Page 1: Envelope & Letter ---------------- */
  envelope.addEventListener("click", () => {
    playCardFlipSound();
    envelope.style.transform = "scale(0.95) rotate(-2deg)";
    setTimeout(() => {
      envelope.style.display = "none";
      letterCard.scrollIntoView({ behavior: "smooth" });
      typeBengaliLetter();
    }, 300);
  });

  let letterTyped = false;
  function typeBengaliLetter() {
    if (letterTyped) return;
    letterTyped = true;
    let i = 0;
    letterText.textContent = "";
    letterCursor.classList.remove("done");

    function step() {
      if (i < BENGALI_LOVE_LETTER.length) {
        letterText.textContent += BENGALI_LOVE_LETTER.charAt(i);
        i++;
        const delay = Math.random() * 14 + 10;
        if (i % 6 === 0) playHoverSound();
        setTimeout(step, delay);
      } else {
        letterCursor.classList.add("done");
      }
    }
    setTimeout(step, 400);
  }

  kissBtn.addEventListener("click", () => {
    playKissSound();
    burstConfetti();
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const kiss = document.createElement("div");
        kiss.className = "sparkle-particle";
        kiss.innerHTML = `<svg viewBox="0 0 24 24" fill="#ff758c" style="width:30px;height:30px;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        kiss.style.left = (Math.random() * 80 + 10) + "vw";
        kiss.style.top = (Math.random() * 80 + 10) + "vh";
        document.body.appendChild(kiss);
        setTimeout(() => kiss.remove(), 1000);
      }, i * 100);
    }
  });

  /* ---------------- Page 2: Romantic Puzzles ---------------- */
  puzzleTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const gameId = tab.getAttribute("data-game");
      puzzleTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      gameContainers.forEach(gc => {
        if (gc.id === gameId) gc.classList.add("active");
        else gc.classList.remove("active");
      });
      playClickSound();
    });
  });

  /* Game 1: Memory Match */
  let memoryCards = [];
  let flippedCards = [];
  let score = 0;
  let moves = 0;

  function initMemoryGame() {
    memoryGrid.innerHTML = "";
    memoryCards = [...SVG_MEM_ICONS, ...SVG_MEM_ICONS].sort(() => 0.5 - Math.random());
    score = 0; moves = 0;
    memoryScore.textContent = score;
    memoryMoves.textContent = moves;
    flippedCards = [];

    memoryCards.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "memory-card";
      card.dataset.iconId = item.id;
      card.dataset.index = idx;
      card.innerHTML = `<span class="card-back">✦</span>`;
      card.addEventListener("click", (e) => handleCardClick(e, item.svg));
      memoryGrid.appendChild(card);
    });
  }

  function handleCardClick(e, svgContent) {
    const card = e.currentTarget;
    if (card.classList.contains("flipped") || card.classList.contains("matched") || flippedCards.length === 2) return;

    card.classList.add("flipped");
    card.innerHTML = svgContent;
    flippedCards.push(card);
    playCardFlipSound();

    if (flippedCards.length === 2) {
      moves++;
      memoryMoves.textContent = moves;
      const [c1, c2] = flippedCards;

      if (c1.dataset.iconId === c2.dataset.iconId) {
        c1.classList.add("matched");
        c2.classList.add("matched");
        score += 10;
        memoryScore.textContent = score;
        flippedCards = [];
        playVictorySound();

        if (score === SVG_MEM_ICONS.length * 10) {
          setTimeout(() => {
            burstConfetti();
            alert("অভিনন্দন প্রিয়তমা স্ত্রী! তুমি স্মৃতির সবকটি কার্ড মিলিয়ে ফেলেছ! ❤️");
          }, 300);
        }
      } else {
        setTimeout(() => {
          c1.classList.remove("flipped");
          c2.classList.remove("flipped");
          c1.innerHTML = `<span class="card-back">✦</span>`;
          c2.innerHTML = `<span class="card-back">✦</span>`;
          flippedCards = [];
        }, 800);
      }
    }
  }
  memoryReset.addEventListener("click", () => {
    playClickSound();
    initMemoryGame();
  });

  /* Game 2: Word Cipher */
  const ciphers = [
    { word: "ভালোবাসি", scrambled: "ভ - া - ল - ো - ব - া - স - ি", hint: "আমার হৃদয়ের সবচেয়ে বড় সত্য..." },
    { word: "প্রিয়তমা", scrambled: "প - ্ - র - ি - য় - ত - ম - া", hint: "তুমি আমার একমাত্র অর্ধাঙ্গিনী..." },
    { word: "আমারপ্রাণ", scrambled: "আ - ম - া - র - প - ্ - র - া - ণ", hint: "তুমি ছাড়া আমার সংসার অসম্পূর্ণ..." },
    { word: "সারাজীবন", scrambled: "স - া - র - া - জ - ী - ব - ন", hint: "তোমার সাথে কতদিন থাকতে চাই?" }
  ];
  let currentLevel = 0;

  function initCipherGame() {
    if (currentLevel >= ciphers.length) {
      scrambledWord.textContent = "বিজয়!";
      cipherHint.textContent = "তুমি সকল শব্দ সমাধান করেছ!";
      cipherInput.style.display = "none";
      cipherSubmit.style.display = "none";
      return;
    }
    const c = ciphers[currentLevel];
    scrambledWord.textContent = c.scrambled;
    cipherHint.textContent = "হিন্ট: " + c.hint;
    cipherLevel.textContent = `${currentLevel + 1}/${ciphers.length}`;
    cipherInput.value = "";
    cipherFeedback.textContent = "";
  }

  cipherSubmit.addEventListener("click", () => {
    const val = cipherInput.value.trim();
    if (val === ciphers[currentLevel].word) {
      cipherFeedback.style.color = "#2ecc71";
      cipherFeedback.textContent = "সঠিক উত্তর! ❤️";
      playVictorySound();
      currentLevel++;
      setTimeout(initCipherGame, 1200);
    } else {
      cipherFeedback.style.color = "#e74c3c";
      cipherFeedback.textContent = "আবার চেষ্টা করো, সোনা!";
      playTone(200, "sawtooth", 0.2);
    }
  });

  /* Game 3: Maze */
  let mazePlayer = { x: 0, y: 0 };
  const mazeTarget = { x: 4, y: 4 };
  const mazeGridSize = 5;

  function initMazeGame() {
    mazeBoard.innerHTML = "";
    mazePlayer = { x: 0, y: 0 };
    renderMaze();
  }

  function renderMaze() {
    mazeBoard.innerHTML = "";
    for (let r = 0; r < mazeGridSize; r++) {
      for (let c = 0; c < mazeGridSize; c++) {
        const cell = document.createElement("div");
        cell.className = "maze-cell";
        if (r === mazePlayer.y && c === mazePlayer.x) {
          cell.innerHTML = `<svg class="svg-icon-maze" viewBox="0 0 24 24" fill="#ff2a6d"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        } else if (r === mazeTarget.y && c === mazeTarget.x) {
          cell.innerHTML = `<svg class="svg-icon-maze" viewBox="0 0 24 24" fill="#ffd700"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        } else if ((r === 1 && c === 1) || (r === 2 && c === 3) || (r === 3 && c === 1)) {
          cell.classList.add("wall");
          cell.innerHTML = `<span class="maze-wall-icon">■</span>`;
        }
        mazeBoard.appendChild(cell);
      }
    }
  }

  mazeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-dir");
      let nextX = mazePlayer.x;
      let nextY = mazePlayer.y;

      if (dir === "up" && nextY > 0) nextY--;
      if (dir === "down" && nextY < mazeGridSize - 1) nextY++;
      if (dir === "left" && nextX > 0) nextX--;
      if (dir === "right" && nextX < mazeGridSize - 1) nextX++;

      if ((nextY === 1 && nextX === 1) || (nextY === 2 && nextX === 3) || (nextY === 3 && nextX === 1)) return;

      mazePlayer.x = nextX;
      mazePlayer.y = nextY;
      renderMaze();
      playClickSound();

      if (mazePlayer.x === mazeTarget.x && mazePlayer.y === mazeTarget.y) {
        playVictorySound();
        setTimeout(() => {
          burstConfetti();
          alert("আমাদের দুটি হৃদয় এক হয়ে গেল! তুমি বিজয়ী! 💖");
        }, 200);
      }
    });
  });

  /* Game 4: Quiz */
  const quizData = [
    {
      q: "আমার কাছে তোমার সবচেয়ে সুন্দর জিনিস কোনটি?",
      opts: ["তোমার মিষ্টি হাসি", "তোমার মায়াবী চোখ", "তোমার সুন্দর মন", "সবগুলোই!"],
      ans: 3
    },
    {
      q: "তোমার সাথে কাটানো সংসার ও সময়গুলোতে আমার কেমন লাগে?",
      opts: ["অনন্ত সুখ", "পৃথিবীর সবচেয়ে ভাগ্যবান স্বামী", "শান্তিময়", "সবগুলোই সত্য!"],
      ans: 3
    }
  ];
  let currentQuiz = 0;

  function initQuizGame() {
    if (currentQuiz >= quizData.length) {
      quizQuestion.textContent = "🏆 তুমি ভালোবাসার পরীক্ষায় ১০০% পেয়েছেন!";
      quizOptions.innerHTML = "";
      quizFeedback.textContent = "তুমি আমার জীবনের সেরা উপহার ❤️";
      return;
    }
    const q = quizData[currentQuiz];
    quizQuestion.textContent = q.q;
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";

    q.opts.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        if (idx === q.ans) {
          btn.classList.add("correct");
          quizFeedback.textContent = "একদম সঠিক! তুমি আমার মন পড়তে জানো ❤️";
          playVictorySound();
          currentQuiz++;
          setTimeout(initQuizGame, 1500);
        } else {
          btn.classList.add("wrong");
          quizFeedback.textContent = "আবার চেষ্টা করো, সোনা!";
          playTone(200, "sawtooth", 0.2);
        }
      });
      quizOptions.appendChild(btn);
    });
  }

  /* ---------------- Page 3: Gallery ---------------- */
  let currentSlide = 0;
  function startSlideshow() {
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (idx === 0 ? " active" : "");
      dot.addEventListener("click", () => goToSlide(idx));
      dotsWrap.appendChild(dot);
    });

    prevBtn.addEventListener("click", () => { playClickSound(); goToSlide(currentSlide - 1); });
    nextBtn.addEventListener("click", () => { playClickSound(); goToSlide(currentSlide + 1); });
    setInterval(() => goToSlide(currentSlide + 1), 4000);
  }

  function goToSlide(idx) {
    slides[currentSlide].classList.remove("active");
    dotsWrap.children[currentSlide].classList.remove("active");
    currentSlide = (idx + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dotsWrap.children[currentSlide].classList.add("active");
  }

  polaroids.forEach(p => {
    p.addEventListener("click", () => {
      playCardFlipSound();
      const imgSrc = p.getAttribute("data-img");
      const caption = p.getAttribute("data-caption");
      lightboxImg.src = imgSrc;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
    });
  });
  lightboxClose.addEventListener("click", () => {
    playClickSound();
    lightbox.hidden = true;
  });

  /* ---------------- Page 4: Love Story & Reasons Jar ---------------- */
  drawCardBtn.addEventListener("click", drawReason);
  loveJar.addEventListener("click", drawReason);

  function drawReason() {
    playCardFlipSound();
    const randomReason = REASONS_LIST[Math.floor(Math.random() * REASONS_LIST.length)];
    reasonBangla.textContent = `"${randomReason.bn}"`;
    reasonEnglish.textContent = randomReason.en;
    reasonDisplay.hidden = false;
    reasonDisplay.classList.remove("popIn");
    void reasonDisplay.offsetWidth; // trigger reflow
    reasonDisplay.classList.add("popIn");
    burstConfetti();
  }

  /* ---------------- Page 5: Birthday Cake & Celebration ---------------- */
  candle.addEventListener("click", blowCandle);
  flame.addEventListener("click", blowCandle);

  function blowCandle() {
    if (flame.classList.contains("off")) return;
    flame.classList.add("off");
    playBlowCandleSound();
    cakeHint.textContent = "🎉 মোমবাতি নিভে গেছে! তোমার মনের সকল আশা পূর্ণ হোক! ❤️";
    burstConfetti();
  }

  /* Interactive Gift Box */
  giftBox.addEventListener("click", () => {
    playVictorySound();
    giftModal.hidden = false;
    burstConfetti();
  });
  giftModalClose.addEventListener("click", () => {
    playClickSound();
    giftModal.hidden = true;
  });

  /* Wish Wall */
  sendWishBtn.addEventListener("click", () => {
    const txt = wishInput.value.trim();
    if (!txt) return;
    playBalloonSound();
    const balloon = document.createElement("div");
    balloon.className = "wish-balloon";
    balloon.textContent = txt;
    wishCloud.appendChild(balloon);
    wishInput.value = "";
    burstConfetti();
  });

  celebrateBtn.addEventListener("click", () => {
    playVictorySound();
    burstConfetti();
    for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 80);
  });

  restartBtn.addEventListener("click", () => {
    playClickSound();
    window.location.reload();
  });

})();
