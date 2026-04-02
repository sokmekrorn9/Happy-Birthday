<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>;
/* ═══ Particle bg ═══ */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let W,
  H,
  particles = [];
function resize() {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
}
resize();
window.addEventListener("resize", resize);
for (let i = 0; i < 90; i++)
  particles.push({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    c: `hsl(${Math.random() > 0.5 ? 270 : 320},60%,${60 + Math.random() * 20}%)`,
  });
function animBg() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.c;
    ctx.globalAlpha = 0.5;
    ctx.fill();
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animBg);
}
animBg();

/* ═══ Floating hearts ═══ */
const hc = document.getElementById("hearts-container");
const hEmojis = ["♥", "💜", "🌸", "✨", "💫"];
for (let i = 0; i < 18; i++) {
  const h = document.createElement("div");
  h.className = "fheart";
  h.textContent = hEmojis[Math.floor(Math.random() * hEmojis.length)];
  h.style.cssText = `left:${Math.random() * 100}%;bottom:0;--fh-d:${4 + Math.random() * 6}s;--fh-del:${Math.random() * 8}s;`;
  hc.appendChild(h);
}

/* ═══ Generate QR ═══ */
// Change this URL to wherever you host birthday_pha.html
const TARGET_URL = "https://your-birthday-site.netlify.app";

document.getElementById("urlBox").textContent = TARGET_URL;

const tempDiv = document.createElement("div");
tempDiv.style.position = "absolute";
tempDiv.style.left = "-9999px";
document.body.appendChild(tempDiv);

const qr = new QRCode(tempDiv, {
  text: TARGET_URL,
  width: 300,
  height: 300,
  colorDark: "#2a0a3a",
  colorLight: "#ffffff",
  correctLevel: QRCode.CorrectLevel.H,
});

setTimeout(() => {
  const qrCanvas = tempDiv.querySelector("canvas");
  if (qrCanvas) {
    const dataUrl = qrCanvas.toDataURL("image/png");
    document.getElementById("qr-image").setAttribute("href", dataUrl);
    document.getElementById("qr-image").setAttribute("xlink:href", dataUrl);
  }
  tempDiv.remove();
}, 300);

/* ═══ Heartbeat extra pulse on tap ═══ */
document.getElementById("heartWrap").addEventListener("click", () => {
  document.getElementById("heartWrap").style.animation = "none";
  void document.getElementById("heartWrap").offsetWidth;
  document.getElementById("heartWrap").style.animation =
    "heartbeat 1.8s ease-in-out infinite";
  for (let i = 0; i < 8; i++) {
    const h = document.createElement("div");
    h.style.cssText = `
      position:fixed;font-size:${16 + Math.random() * 14}px;
      left:${35 + Math.random() * 30}%;bottom:40%;
      pointer-events:none;z-index:99;
      animation:floatHeart ${2 + Math.random() * 2}s ease-out forwards;
    `;
    h.textContent = "♥";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 3500);
  }
});
