/* =========================================================
   Happy Birthday, Sis ❤️ — script.js
   ========================================================= */

(function () {
  "use strict";

  /* ---------------- elements ---------------- */
  const welcome     = document.getElementById("welcome");
  const openBtn     = document.getElementById("open-btn");
  const main        = document.getElementById("main");
  const celebrateBtn= document.getElementById("celebrate-btn");
  const restartBtn  = document.getElementById("restart-btn");
  const heartsLayer = document.getElementById("hearts-layer");
  const letterText  = document.getElementById("letter-text");
  const letterCursor= document.getElementById("letter-cursor");

  const slides      = Array.from(document.querySelectorAll(".slide"));
  const dotsWrap     = document.getElementById("slide-dots");
  const prevBtn      = document.getElementById("prev-slide");
  const nextBtn      = document.getElementById("next-slide");
  const lightbox     = document.getElementById("lightbox");
  const lightboxImg  = document.getElementById("lightbox-img");
  const lightboxClose= document.getElementById("lightbox-close");

  const LETTER_MESSAGE =
`You are one of the most precious parts of my life, and I'm so lucky to have you as my sister.

Your smile makes my days brighter, and your kindness makes every moment feel special.

I hope your birthday is filled with happiness, laughter, and beautiful memories.

No matter how much we grow, you'll always be my little sister and one of my greatest blessings.

I pray every dream of yours comes true.

Always stay happy. Keep smiling.

Happy Birthday once again ❤️🎂`;

  let heartsInterval = null;
  let slideInterval = null;
  let currentSlide = 0;

  /* ---------------- welcome -> open surprise ---------------- */

  openBtn.addEventListener("click", openSurprise);

  function openSurprise() {
    welcome.classList.add("is-closing");
    burstConfetti(1.0);
    startFloatingHearts();

    setTimeout(() => {
      welcome.hidden = true;
      main.hidden = false;
      revealOnScroll();
      typeLetter();
      startSlideshow();
    }, 500);
  }

  /* ---------------- confetti ---------------- */

  function burstConfetti(intensity) {
    if (typeof confetti !== "function") return;
    const colors = ["#ff2d55", "#ff6b8a", "#ffffff"];

    confetti({
      particleCount: 90 * intensity,
      spread: 75,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors
    });
    setTimeout(() => {
      confetti({
        particleCount: 60 * intensity,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors
      });
      confetti({
        particleCount: 60 * intensity,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors
      });
    }, 200);
  }

  /* ---------------- floating hearts ---------------- */

  function spawnHeart() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "❤" : "💗";
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 5;
    const drift = (Math.random() * 80 - 40) + "px";
    const size = 12 + Math.random() * 16;

    heart.style.left = left + "vw";
    heart.style.fontSize = size + "px";
    heart.style.setProperty("--drift", drift);
    heart.style.animationDuration = duration + "s";

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  function startFloatingHearts() {
    if (heartsInterval) return;
    spawnHeart();
    heartsInterval = setInterval(spawnHeart, 700);
  }

  /* ---------------- letter typing effect ---------------- */

  function typeLetter() {
    let i = 0;
    letterText.textContent = "";
    letterCursor.classList.remove("done");

    function step() {
      if (i < LETTER_MESSAGE.length) {
        letterText.textContent += LETTER_MESSAGE.charAt(i);
        i++;
        const char = LETTER_MESSAGE.charAt(i - 1);
        const delay = char === "\n" ? 180 : (Math.random() * 18 + 14);
        setTimeout(step, delay);
      } else {
        letterCursor.classList.add("done");
      }
    }
    setTimeout(step, 500);
  }

  /* ---------------- reveal-on-scroll ---------------- */

  function revealOnScroll() {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
  }

  /* ---------------- gallery slideshow ---------------- */

  function renderDots() {
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to photo " + (idx + 1));
      dot.addEventListener("click", () => goToSlide(idx));
      dotsWrap.appendChild(dot);
    });
  }

  function goToSlide(index) {
    slides[currentSlide].classList.remove("active");
    dotsWrap.children[currentSlide].classList.remove("active");
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dotsWrap.children[currentSlide].classList.add("active");
  }

  function startSlideshow() {
    renderDots();
    resetSlideInterval();

    prevBtn.addEventListener("click", () => { goToSlide(currentSlide - 1); resetSlideInterval(); });
    nextBtn.addEventListener("click", () => { goToSlide(currentSlide + 1); resetSlideInterval(); });

    slides.forEach((slide) => {
      slide.addEventListener("click", () => openLightbox(slide.src, slide.alt));
    });
  }

  function resetSlideInterval() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  /* ---------------- lightbox ---------------- */

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  /* ---------------- celebrate & restart ---------------- */

  celebrateBtn.addEventListener("click", () => {
    burstConfetti(1.2);
    for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 90);
  });

  restartBtn.addEventListener("click", () => {
    window.location.reload();
  });

  /* ---------------- confetti canvas sizing ---------------- */
  // canvas-confetti manages its own canvas via #confetti-canvas element option is
  // not used here; the library creates/uses the element we pass at burst time only
  // if configured. We keep the default global canvas approach for simplicity.

})();
