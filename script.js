// YAHAN APNA CODE SET KAREIN
const SECRET_CODE = "2410";
let enteredCode = "";

const emojis = ["🐼", "🩷", "🎀", "✨", "🌸"];
const layer = document.getElementById("floatingLayer");

for (let i = 0; i < 14; i++) {
  const el = document.createElement("span");
  el.className = "float-item";
  el.innerText = emojis[i % emojis.length];
  el.style.left = Math.random() * 92 + "vw";
  el.style.animationDuration = (Math.random() * 4 + 6) + "s";
  el.style.animationDelay = (Math.random() * 4) + "s";
  layer.appendChild(el);
}

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

function startMusic() {
  if (!bgMusic) return;
  bgMusic.play().then(() => {
    playing = true;
    musicBtn.innerText = "🎵 Sound On";
  }).catch(() => {
    playing = false;
    musicBtn.innerText = "🔇 Tap Sound";
  });
}

function toggleMusic() {
  if (!bgMusic) return;
  if (playing) {
    bgMusic.pause();
    playing = false;
    musicBtn.innerText = "🔇 Sound Off";
  } else {
    startMusic();
  }
}

function triggerFarFar(btn) {
  if (!btn) return;
  btn.classList.remove("far-far-pop");
  void btn.offsetWidth;
  btn.classList.add("far-far-pop");
}

function updateDisplay() {
  const display = document.getElementById("codeDisplay");
  display.innerText = enteredCode ? enteredCode : "••••";
}

function pressKey(num, btn) {
  triggerFarFar(btn);
  if (enteredCode.length >= 6) return;
  enteredCode += num;
  document.getElementById("msg").innerText = "";
  updateDisplay();
}

function clearKey(btn) {
  triggerFarFar(btn);
  enteredCode = enteredCode.slice(0, -1);
  updateDisplay();
}

function resetCode(btn) {
  triggerFarFar(btn);
  enteredCode = "";
  document.getElementById("msg").innerText = "";
  updateDisplay();
}

function unlockSurprise() {
  const msg = document.getElementById("msg");

  if (enteredCode === SECRET_CODE) {
    document.getElementById("lockScreen").classList.remove("active");
    document.getElementById("homeScreen").classList.add("active");
    musicBtn.classList.remove("hidden");

    startMusic();
    confetti({
      particleCount: 100,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#ff1e78", "#ff7eb6", "#ffe3ee", "#ffcc00", "#ffffff"]
    });
  } else {
    msg.innerText = "Wrong code! Even the panda knows better 🐼🙈";
    enteredCode = "";
    updateDisplay();
  }
}

/* Mini-App Navigation */
const allApps = ["noteApp", "galleryApp", "giftApp", "wishApp", "vibeApp", "spinApp"];

function openApp(appId) {
  document.getElementById("appModal").classList.remove("hidden");
  allApps.forEach((id) => {
    document.getElementById(id).classList.toggle("hidden", id !== appId);
  });
}

function closeApp() {
  document.getElementById("appModal").classList.add("hidden");
}

function closeOnBackdrop(event) {
  if (event.target.id === "appModal") {
    closeApp();
  }
}

/* Mini-App 2: Photo Viewer */
const photos = [
  { src: "images/pic1.jpeg", fallback: "https://placehold.co/500x500/ffe3ee/ff1e78?text=Add+pic1.jpeg", caption: "🐼 Chief Snack & Nap Officer" },
  { src: "images/pic2.jpeg", fallback: "https://placehold.co/500x500/ffe3ee/ff1e78?text=Add+pic2.jpeg", caption: "🎀 Cute Until Snack Time Ends" },
  { src: "images/pic3.jpeg", fallback: "https://placehold.co/500x500/ffe3ee/ff1e78?text=Add+pic3.jpeg", caption: "✨ Official Favorite Panda" }
];
let currentPhoto = 0;

function renderPhoto() {
  const img = document.getElementById("slideImg");
  const item = photos[currentPhoto];
  img.onerror = () => { img.src = item.fallback; };
  img.src = item.src;
  document.getElementById("slideCaption").innerText = item.caption;
  document.getElementById("photoCounter").innerText = `${currentPhoto + 1} / ${photos.length}`;
}

function nextPhoto() {
  currentPhoto = (currentPhoto + 1) % photos.length;
  renderPhoto();
}

function prevPhoto() {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  renderPhoto();
}

/* Mini-App 3: Magic Gift */
function unwrapBox() {
  document.getElementById("bigGiftIcon").innerText = "🎉🐼🩷";
  document.getElementById("bigGiftText").innerText = "Jackpot! Lifetime supply of panda hugs, zero alarm clocks, and VIP front-row cake privileges!";
  confetti({
    particleCount: 70,
    spread: 65,
    origin: { y: 0.65 },
    colors: ["#ff1e78", "#ff7eb6", "#ffe3ee", "#ffcc00"]
  });
}

/* Mini-App 4: Candle Wish */
function blowWishCandle() {
  const flame = document.getElementById("wishFlame");
  if (!flame.classList.contains("out")) {
    flame.classList.add("out");
    document.getElementById("wishStatus").innerText = "Boom! Wish sent—now hand over a slice of cake! 🎉🐼";
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 },
      colors: ["#ff1e78", "#ff7eb6", "#ffe3ee", "#ffcc00"]
    });
  }
}

/* Mini-App 5: Vibes */
function showVibe(text) {
  document.getElementById("vibeResult").innerText = text;
}

/* Mini-App 6: Lucky Treat Spinner */
const treats = [
  { icon: "🍓", text: "Strawberry Panda Treat—do not share unless bribed!" },
  { icon: "🧋", text: "Sweet Boba & Extra Lazy Panda Afternoon!" },
  { icon: "🧁", text: "Surprise Cupcake + VIP Immunity From Chores!" },
  { icon: "👑", text: "Crown Upgraded: Supreme Ruler of Cute Chaos!" }
];

function spinTreat() {
  const pick = treats[Math.floor(Math.random() * treats.length)];
  const badge = document.getElementById("wheelBadge");
  triggerFarFar(badge);
  badge.innerText = pick.icon;
  document.getElementById("wheelText").innerText = pick.text;
}