/* ============ EDIT THIS PART ============ */
const CONFIG = {
  herName: "Shaily",
  yourName: "Nikhil",
  heroLine: "Another year of you, and the world is a little brighter for it.",
  letter:
`My dearest Shaily,

Happy Birthday! Today is the day the world got you, and I am so grateful it did.

You make ordinary days feel special. Your smile fixes my worst moods, and your laugh is my favourite sound.

Thank you for being patient with me, for believing in me, and for being you.

I hope this year gives you everything you deserve and more. I will be right beside you for all of it.

Forever yours,
Nikhil`,
  // 3D scroll gallery: add or remove items freely (5 to 10 photos looks best)
  gallery: [
    { img: "p6.jpeg", caption: "Where it all began" },
    { img: "p7.jpeg", caption: "Your smile, always" },
    { img: "p18.jpeg", caption: "Our little adventures" },
    { img: "p3.jpeg", caption: "Just being us" },
    { img: "p2.jpeg", caption: "My favourite person" },
    { img: "p4.jpeg", caption: "Many more to come" }
  ],
  // Photos: put images in the images/ folder and change the file names.
  memories: [
    { date: "Our beginning", title: "may be The first photo together😂", text: "", img: "p20.jpeg" },
    { date: "A favourite day", title: "Thol trip❤️❤️", text: "I would repeat that day forever.", img: "p6.jpeg" },
    { date: "A quiet evening", title: "Just us", text: "No plans, no rush. Somehow my best memory.", img: "p10.jpeg" },
    { date: "", title: "Still choosing you", text: "Every day, in every little way.", img: "p1.jpeg" }
  ],
  reasons: [
    "Your smile🤌🤌",
    "Your eyes ✨✨",
    "You are kind to everyone",
    "You make me want to be better",
    "You are an honest person",
    "tere nakhre😜",
    "your touches✨",
    "You are simply you"
  ],
  wishes: [
    "May every dream you hold come true.",
    "May this year be full of laughter and peace.",
    "May you always feel as loved as you are.",
    "May your smile never fade.",
    "May we make a thousand more memories."
  ],
  cakeDone: "Your wish is on its way. Happy Birthday, Shaily!",
  finalText: "Thank you for being my person. Happy Birthday, my love.",
};
/* ========================================= */

const $ = (s) => document.querySelector(s);
const music = $("#music");

/* ---------- floating hearts ---------- */
function spawnHeart() {
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = "♥";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 12 + Math.random() * 24 + "px";
  h.style.animationDuration = 6 + Math.random() * 6 + "s";
  $("#hearts").appendChild(h);
  setTimeout(() => h.remove(), 12000);
}
const small = () => innerWidth < 600;
setInterval(() => { if (!document.hidden) spawnHeart(); }, small() ? 1100 : 600);

/* ---------- confetti ---------- */
const cv = $("#confetti"), cx = cv.getContext("2d");
let bits = [], running = false;
const dpr = Math.min(devicePixelRatio || 1, 2);
function fit() { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
fit(); addEventListener("resize", fit);
const colors = ["#ff7a9c", "#f5d6a0", "#ffe3ea", "#c9a0ff", "#ffffff"];
function confetti(n = 140, x = innerWidth / 2, y = innerHeight / 3) {
  if (small()) n = Math.round(n * 0.6);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 8;
    bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: 4 + Math.random() * 5,
      c: colors[(Math.random() * colors.length) | 0], rot: Math.random() * 6, life: 140 + Math.random() * 60 });
  }
  if (!running) { running = true; tick(); }
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter((b) => b.life-- > 0);
  bits.forEach((b) => {
    b.vy += 0.18; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.rot += 0.1;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot);
    cx.globalAlpha = Math.min(1, b.life / 40);
    cx.fillStyle = b.c; cx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); cx.restore();
  });
  if (bits.length) requestAnimationFrame(tick); else running = false;
}

/* ---------- music ---------- */
function setMusic(on) {
  if (on) music.play().then(() => $("#musicBtn").classList.add("on")).catch(() => {});
  else { music.pause(); $("#musicBtn").classList.remove("on"); }
}
$("#musicBtn").onclick = () => setMusic(music.paused);
// pause music when she switches apps or locks the phone, resume when back
let wasPlaying = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { wasPlaying = !music.paused; music.pause(); }
  else if (wasPlaying) music.play().catch(() => {});
});

/* ---------- open ---------- */
$("#openBtn").onclick = () => {
  $("#intro").classList.add("gone");
  $("#app").hidden = false;
  setMusic(true);
  scrollTo(0, 0);
  confetti(220);
  setTimeout(() => confetti(120, innerWidth * 0.2, innerHeight * 0.4), 600);
  setTimeout(() => confetti(120, innerWidth * 0.8, innerHeight * 0.4), 900);
  typeTitle();
  observe();
  window.layoutGallery();
};

function typeTitle() {
  const el = $("#typed"), txt = `Happy Birthday, ${CONFIG.herName}!`;
  let i = 0;
  const t = setInterval(() => {
    el.textContent = txt.slice(0, ++i);
    if (i >= txt.length) { clearInterval(t); el.classList.add("done"); }
  }, 90);
}

/* ---------- fill content ---------- */
$("#heroLine").textContent = CONFIG.heroLine;
$("#letterText").textContent = CONFIG.letter;
$("#finalText").textContent = CONFIG.finalText;
$("#sign").textContent = "— " + CONFIG.yourName;

/* ---------- envelope ---------- */
const env = $("#envelope");
function toggleEnv() {
  const open = env.classList.toggle("open");
  env.setAttribute("aria-expanded", open);
  if (open) confetti(40, innerWidth / 2, innerHeight / 2);
}
env.onclick = toggleEnv;
env.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleEnv(); } };

/* ---------- timeline + lightbox ---------- */
const lb = $("#lightbox");
CONFIG.memories.forEach((m) => {
  const d = document.createElement("div");
  d.className = "tl reveal";
  d.innerHTML = `<time></time><h3></h3><p></p><img class="photo" alt="">`;
  d.querySelector("time").textContent = m.date;
  d.querySelector("h3").textContent = m.title;
  d.querySelector("p").textContent = m.text;
  const img = d.querySelector("img");
  img.src = m.img; img.alt = m.title;
  img.onerror = () => { img.removeAttribute("src"); }; // keeps pink placeholder if photo missing
  img.onclick = () => {
    if (!img.getAttribute("src")) return;
    lb.querySelector("img").src = m.img;
    lb.querySelector("p").textContent = m.title;
    lb.hidden = false;
  };
  $("#timeline").appendChild(d);
});
lb.onclick = () => (lb.hidden = true);
addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

/* ---------- 3D swipe gallery ----------
   Swipe/drag left or right to rotate. This block also adds the small CSS and
   the arrow buttons it needs, so only script.js has to change. */
(function () {
  // CSS overrides (replace the old scroll-driven layout)
  const css = document.createElement("style");
  css.textContent = `
    .gTrack{height:auto!important}
    .gStage{position:relative!important;height:92vh;height:92svh;min-height:520px;
      touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
    .gStage.drag{cursor:grabbing}
    .gNav{position:absolute;top:50%;margin-top:-24px;width:48px;height:48px;border-radius:50%;
      border:1.5px solid #f5d6a0;background:rgba(28,16,48,.7);color:#f5d6a0;font-size:1.8rem;
      line-height:1;cursor:pointer;z-index:5;touch-action:manipulation}
    .gNav.prev{left:calc(8px + env(safe-area-inset-left))}
    .gNav.next{right:calc(8px + env(safe-area-inset-right))}
    .gNav:active{background:#f5d6a0;color:#1c1030}`;
  document.head.appendChild(css);

  const stage = document.querySelector(".gStage"), ring = $("#ring"),
        cap = $("#gCap"), hint = $("#gHint");
  hint.textContent = "Swipe left or right to turn";

  const prev = document.createElement("button");
  prev.className = "gNav prev"; prev.textContent = "‹"; prev.setAttribute("aria-label", "Previous photo");
  const next = document.createElement("button");
  next.className = "gNav next"; next.textContent = "›"; next.setAttribute("aria-label", "Next photo");
  stage.append(prev, next);

  const items = CONFIG.gallery, n = items.length, step = 360 / n;
  const panels = items.map((g) => {
    const p = document.createElement("div");
    p.className = "panel"; p.textContent = "♥";
    const img = document.createElement("img");
    img.alt = g.caption; img.src = g.img; img.draggable = false;
    img.onerror = () => img.remove();
    p.appendChild(img); ring.appendChild(p);
    return p;
  });

  let radius = 0, cur = 0, vel = 0, snapTo = null, dragging = false,
      lastX = 0, moved = 0, visible = false, front = 0;

  function layout() {
    radius = (ring.offsetWidth / 2) / Math.tan(Math.PI / n) * 1.12;
    panels.forEach((p, i) => (p.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`));
  }
  const nearest = () => Math.round(cur / step) * step;

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".gNav")) return;
    dragging = true; snapTo = null; vel = 0;
    lastX = e.clientX; moved = 0;
    stage.classList.add("drag");
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    moved += Math.abs(dx);
    cur -= dx * 0.45;      // swipe right -> photos move right
    vel = -dx * 0.45;
    if (moved > 6) hint.classList.add("hide");
  });
  const end = (e) => {
    if (!dragging) return;
    dragging = false; stage.classList.remove("drag");
    if (moved < 6 && e.type === "pointerup") {        // a tap opens the front photo
      const g = items[front];
      if (panels[front].querySelector("img")) {
        lb.querySelector("img").src = g.img;
        lb.querySelector("p").textContent = g.caption;
        lb.hidden = false;
      }
    }
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);

  function go(dir) { hint.classList.add("hide"); snapTo = nearest() + dir * step; vel = 0; }
  prev.onclick = () => go(-1);
  next.onclick = () => go(1);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (!dragging) {
      if (snapTo === null) {
        cur += vel; vel *= 0.94;
        if (Math.abs(vel) < 0.15) snapTo = nearest();
      }
      if (snapTo !== null) cur += (snapTo - cur) * 0.14;
    }
    ring.style.transform = `translateZ(${-radius}px) rotateX(-6deg) rotateY(${-cur}deg)`;
    let bestF = -1;
    panels.forEach((el, i) => {
      const f = Math.cos(((i * step - cur) * Math.PI) / 180);
      el.style.opacity = (0.3 + 0.7 * Math.max(0, f)).toFixed(2);
      if (f > bestF) { bestF = f; front = i; }
    });
    if (cap.dataset.i != front) { cap.dataset.i = front; cap.textContent = items[front].caption; }
  }
  new IntersectionObserver((en) => (visible = en[0].isIntersecting), { threshold: 0.05 }).observe(stage);
  window.layoutGallery = layout;
  addEventListener("resize", layout);
  frame();
})();

/* ---------- flip cards ---------- */
CONFIG.reasons.forEach((r) => {
  const c = document.createElement("button");
  c.className = "card";
  c.innerHTML = `<div class="in"><div class="f">♥</div><div class="b"></div></div>`;
  c.querySelector(".b").textContent = r;
  c.onclick = () => c.classList.toggle("flip");
  $("#cards").appendChild(c);
});

/* ---------- cake ---------- */
const candles = [];
for (let i = 0; i < 5; i++) {
  const c = document.createElement("button");
  c.className = "candle"; c.setAttribute("aria-label", "Blow out candle " + (i + 1));
  c.onclick = () => blow(c);
  $("#candles").appendChild(c); candles.push(c);
}
function blow(c) {
  if (c.classList.contains("out")) return;
  c.classList.add("out");
  if (navigator.vibrate) navigator.vibrate(25);
  if (candles.every((x) => x.classList.contains("out"))) {
    $("#cakeNote").textContent = CONFIG.cakeDone;
    confetti(260, innerWidth / 2, innerHeight / 2);
    setTimeout(() => confetti(160, innerWidth * 0.25, innerHeight * 0.4), 500);
    setTimeout(() => confetti(160, innerWidth * 0.75, innerHeight * 0.4), 900);
    stopMic();
  }
}
$("#relightBtn").onclick = () => {
  candles.forEach((c) => c.classList.remove("out"));
  $("#cakeNote").textContent = "Tap each candle, or use your breath.";
};

let micStream, micCtx, micTimer;
function stopMic() {
  clearInterval(micTimer);
  if (micStream) micStream.getTracks().forEach((t) => t.stop());
  if (micCtx) micCtx.close();
  micStream = micCtx = null;
  $("#micBtn").textContent = "Blow with microphone";
}
$("#micBtn").onclick = async () => {
  if (micStream) return stopMic();
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    micCtx = new (window.AudioContext || window.webkitAudioContext)();
    const an = micCtx.createAnalyser(); an.fftSize = 256;
    micCtx.createMediaStreamSource(micStream).connect(an);
    const data = new Uint8Array(an.frequencyBinCount);
    $("#micBtn").textContent = "Listening... blow now";
    micTimer = setInterval(() => {
      an.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > 55) candles.forEach((c, i) => setTimeout(() => blow(c), i * 150));
    }, 120);
  } catch {
    $("#cakeNote").textContent = "Microphone not available. Just tap the candles instead.";
  }
};

/* ---------- wish ---------- */
let wi = 0;
$("#wishBtn").onclick = () => {
  const s = $("#star");
  s.classList.remove("go"); void s.offsetWidth; s.classList.add("go");
  $("#wishText").textContent = CONFIG.wishes[wi++ % CONFIG.wishes.length];
};

/* ---------- final heart ---------- */
$("#bigHeart").onclick = (e) => {
  confetti(80, e.clientX, e.clientY);
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 80);
};

/* ---------- scroll reveal ---------- */
function observe() {
  const els = document.querySelectorAll(".sec h2, .envelope, .cards, .cakeWrap, .tl, .wishText, #final > *");
  els.forEach((e) => e.classList.add("reveal"));
  const io = new IntersectionObserver((en) => en.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
  }), { threshold: 0.15 });
  els.forEach((e) => io.observe(e));
}
