/* ══════════ Starfield ══════════ */
const starsEl = document.getElementById("stars");
for (let i = 0; i < 160; i++) {
  const s = document.createElement("div");
  s.className = "star";
  s.style.cssText = `
    left:${Math.random() * 100}%;top:${Math.random() * 100}%;
    width:${Math.random() * 2.5 + 1}px;height:${Math.random() * 2.5 + 1}px;
    --d:${Math.random() * 3 + 1.5}s;--delay:${Math.random() * 4}s;
  `;
  starsEl.appendChild(s);
}

/* ══════════ Petals ══════════ */
const petalColors = ["#f9c5d1", "#ffd6a5", "#c9b8ff", "#ffb3c6", "#e0c3fc"];
const petalsEl = document.getElementById("petals");
for (let i = 0; i < 30; i++) {
  const p = document.createElement("div");
  p.className = "petal";
  p.style.cssText = `
    left:${Math.random() * 100}%;
    --c:${petalColors[Math.floor(Math.random() * petalColors.length)]};
    --fd:${Math.random() * 5 + 5}s;--fd2:${Math.random() * 8}s;
    width:${Math.random() * 8 + 5}px;height:${Math.random() * 8 + 5}px;
    border-radius:${Math.random() > 0.5 ? "50% 0" : "50%"};
  `;
  petalsEl.appendChild(p);
}

/* ══════════ Confetti on load ══════════ */
function burst() {
  const colors = ["#f9c5d1", "#ffd6a5", "#c9b8ff", "#ffb3c6", "#7ee8fa"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("div");
    c.className = "confetti-piece";
    c.style.cssText = `
      left:${30 + Math.random() * 40}%;top:${20 + Math.random() * 30}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      width:${Math.random() * 10 + 5}px;height:${Math.random() * 10 + 5}px;
      border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
      animation:confettiFly ${Math.random() * 1.5 + 1}s ${Math.random() * 0.8}s cubic-bezier(.22,1,.36,1) forwards;
    `;
    document.getElementById("section-text").appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}
const style = document.createElement("style");
style.textContent = `
  @keyframes confettiFly{
    0%{opacity:1;transform:translate(0,0) rotate(0deg);}
    100%{opacity:0;transform:translate(${Math.random() > 0.5 ? "" : "-"}${60 + Math.random() * 80}px,${80 + Math.random() * 120}px) rotate(${Math.random() * 720}deg);}
  }
`;
document.head.appendChild(style);
setTimeout(burst, 2200);

/* ══════════ Smooth scroll ══════════ */
function smoothTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

/* ══════════ Polaroid captions ══════════ */
const defaultCaptions = [
  "Always smiling 🌸",
  "You & laughter ✨",
  "Golden days 🌻",
  "Simply beautiful 💜",
  "My favourite memory 🎀",
  "Radiant as ever 🌷",
];

const polaroidRotations = [-3, 2, -1.5, 3.5, -2, 1];

function makePolaroid(src, caption, index) {
  const div = document.createElement("div");
  div.className = "polaroid";
  div.style.setProperty(
    "--r",
    polaroidRotations[index % polaroidRotations.length] + "deg",
  );
  div.style.setProperty("--delay", index * 0.12 + "s");

  const area = document.createElement("div");
  area.className = "photo-area";

  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption;
    area.appendChild(img);
  } else {
    area.innerHTML = `
      <div class="placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <path d="M21 15l-5-5L5 21"/>
        </svg>
        <span>Add a photo</span>
      </div>`;
  }

  div.appendChild(area);
  const cap = document.createElement("div");
  cap.className = "caption";
  cap.textContent = caption || defaultCaptions[index % defaultCaptions.length];
  div.appendChild(cap);
  return div;
}

/* Build initial 6 empty polaroids */
const grid = document.getElementById("photoGrid");
for (let i = 0; i < 6; i++) grid.appendChild(makePolaroid(null, null, i));

/* ══════════ Add user photos ══════════ */
function addPhotos(input) {
  const files = Array.from(input.files);
  const existingPolaroids = grid.querySelectorAll(".polaroid");

  files.forEach((file, i) => {
    const url = URL.createObjectURL(file);
    const caption = `Pha 🌸 Memory ${i + 1}`;

    if (i < existingPolaroids.length) {
      const area = existingPolaroids[i].querySelector(".photo-area");
      area.innerHTML = "";
      const img = document.createElement("img");
      img.src = url;
      img.alt = caption;
      area.appendChild(img);
      existingPolaroids[i].querySelector(".caption").textContent = caption;
    } else {
      const idx = existingPolaroids.length + i;
      const p = makePolaroid(url, caption, idx);
      grid.appendChild(p);
      setTimeout(() => p.classList.add("visible"), 50);
    }
  });
  input.value = "";
}

/* ══════════ Polaroid scroll reveal ══════════ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".polaroid").forEach((p) => observer.observe(p));

/* ══════════ Letter ══════════ */
const letterText = `My dearest Pha,

Today is your day — a day the whole universe pauses just to celebrate the fact that you exist.

I want you to know that knowing you has made my life so much richer, so much warmer. The way you laugh, the way you care, the way you light up every room without even trying — these are the things I carry with me everywhere.

You deserve every wonderful thing that life has to offer. Every flower, every moment of peace, every dream you've been quietly holding onto — I hope they all find their way to you.

Thank you for being exactly who you are. Not a single part of you needs changing.

Wishing you a birthday as beautiful and full of light as you are.`;

document.getElementById("letterDate").textContent =
  new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function openLetter() {
  const paper = document.getElementById("letterPaper");
  const btn = document.getElementById("openBtn");
  const env = document.getElementById("envelopeWrap");

  btn.classList.add("hidden");
  env.style.opacity = "0";
  env.style.transform = "translateY(-20px)";
  env.style.transition = "all .5s";

  setTimeout(() => {
    env.style.display = "none";
  }, 500);

  paper.classList.add("open");
  setTimeout(() => {
    paper.classList.add("visible");
    typeWriter(document.getElementById("letterBody"), letterText, 22);
  }, 100);
}

function typeWriter(el, text, speed) {
  let i = 0;
  el.textContent = "";
  function tick() {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, speed);
    }
  }
  tick();
}
