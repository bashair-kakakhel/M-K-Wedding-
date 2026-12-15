const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const site = document.getElementById("site");
const floatingLayer = document.getElementById("floatingLayer");
const replayButton = document.getElementById("replayEnvelope");
let isOpening = false;
let isClosing = false;

function openInvitation() {
  if (isOpening || isClosing || !site.classList.contains("hidden")) return;
  isOpening = true;
  envelope.classList.add("open");
  // The flap opens, while the invitation letter stays inside the envelope.
  window.setTimeout(() => envelopeScreen.classList.add("leaving"), 850);
  window.setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    envelopeScreen.classList.remove("leaving");
    site.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    isOpening = false;
  }, 1550);
}

function closeEnvelope() {
  if (isOpening || isClosing) return;
  isClosing = true;
  site.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "auto" });
  envelope.classList.remove("open");
  envelopeScreen.classList.remove("hidden", "leaving");
  const wrap = document.querySelector(".envelope-wrap");
  wrap.style.animation = "none";
  void wrap.offsetWidth;
  wrap.style.animation = "";
  isClosing = false;
}

envelope.addEventListener("click", openInvitation);
envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});
replayButton.addEventListener("click", closeEnvelope);

// Floating petals and occasional golden sparkles.
function createFloatingItem(type) {
  const item = document.createElement("span");
  item.className = type;
  item.style.left = Math.random() * 100 + "vw";
  if (type === "petal") {
    const duration = 8 + Math.random() * 7;
    item.style.animationDuration = duration + "s";
    item.style.transform = `rotate(${Math.random() * 360}deg)`;
    floatingLayer.appendChild(item);
    window.setTimeout(() => item.remove(), duration * 1000);
  } else {
    item.style.top = Math.random() * 100 + "vh";
    item.style.animationDuration = (1.5 + Math.random() * 2) + "s";
    floatingLayer.appendChild(item);
    window.setTimeout(() => item.remove(), 4500);
  }
}
window.setInterval(() => createFloatingItem("petal"), 650);
window.setInterval(() => createFloatingItem("spark"), 850);

// Countdown to 10 January 2027.
const weddingDate = new Date(2027, 0, 10, 18, 0, 0);
function updateCountdown() {
  let remaining = Math.max(0, weddingDate.getTime() - Date.now());
  const day = Math.floor(remaining / 86400000);
  remaining %= 86400000;
  const hour = Math.floor(remaining / 3600000);
  remaining %= 3600000;
  const minute = Math.floor(remaining / 60000);
  const second = Math.floor((remaining % 60000) / 1000);
  document.getElementById("days").textContent = String(day).padStart(2, "0");
  document.getElementById("hours").textContent = String(hour).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minute).padStart(2, "0");
  document.getElementById("seconds").textContent = String(second).padStart(2, "0");
}
updateCountdown();
window.setInterval(updateCountdown, 1000);
