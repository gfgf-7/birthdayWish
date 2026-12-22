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
    { img: "images/p6.jpeg", caption: "Where it all began" },
    { img: "images/p7.jpeg", caption: "Your smile, always" },
    { img: "images/p18.jpeg", caption: "Our little adventures" },
    { img: "images/p3.jpeg", caption: "Just being us" },
    { img: "images/p2.jpeg", caption: "My favourite person" },
    { img: "images/p4.jpeg", caption: "Many more to come" }
  ],
  // Photos: put images in the images/ folder and change the file names.
  memories: [
    { date: "Our beginning", title: "may be The first photo together😂", text: "", img: "images/p20.jpeg" },
    { date: "A favourite day", title: "Thol trip❤️❤️", text: "I would repeat that day forever.", img: "images/p6.jpeg" },
    { date: "A quiet evening", title: "Just us", text: "No plans, no rush. Somehow my best memory.", img: "images/p10.jpeg" },
    { date: "", title: "Still choosing you", text: "Every day, in every little way.", img: "images/p1.jpeg" }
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

/* ---------- 3D scroll gallery ---------- */
(function () {
  const ring = $("#ring"), track = $("#gTrack"), cap = $("#gCap"), hint = $("#gHint");
  const items = CONFIG.gallery, n = items.length, step = 360 / n;
  const panels = items.map((g, i) => {
    const p = document.createElement("div");
    p.className = "panel"; p.textContent = "♥";
    const img = document.createElement("img");
    img.alt = g.caption; img.src = g.img; img.draggable = false;
    img.onerror = () => img.remove();
    p.appendChild(img);
    p.onclick = () => {
      if (!p.querySelector("img")) return;
      lb.querySelector("img").src = g.img;
      lb.querySelector("p").textContent = g.caption;
      lb.hidden = false;
    };
    ring.appendChild(p);
    return p;
  });
  let radius = 0, cur = 0, target = 0, shown = -1;
  function layout() {
    radius = (ring.offsetWidth / 2) / Math.tan(Math.PI / n) * 1.12;
    panels.forEach((p, i) => (p.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`));
  }
  function progress() {
    const r = track.getBoundingClientRect();
    const total = r.height - innerHeight;
    return Math.min(1, Math.max(0, -r.top / total));
  }
  function frame() {
    const p = progress();
    target = p * (n - 1) * step;
    cur += (target - cur) * 0.12;
    ring.style.transform = `translateZ(${-radius}px) rotateX(-6deg) rotateY(${-cur}deg)`;
    let best = 0, bestF = -1;
    panels.forEach((el, i) => {
      const f = Math.cos(((i * step - cur) * Math.PI) / 180);
      el.style.opacity = (0.3 + 0.7 * Math.max(0, f)).toFixed(2);
      if (f > bestF) { bestF = f; best = i; }
    });
    if (best !== shown) { shown = best; cap.textContent = items[best].caption; }
    hint.classList.toggle("hide", p > 0.04);
    requestAnimationFrame(frame);
  }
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
