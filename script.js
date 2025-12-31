/* ===== ЭЛЕМЕНТЫ ===== */
const startBtn = document.getElementById("start-btn");
const intro = document.getElementById("intro");
const final = document.getElementById("final");
const ledContainer = document.getElementById("leds");

/* ===== LED ===== */
const ledColors = ["#ff3b3b", "#3bff6a", "#ffe93b", "#3bdfff", "#ff7bff"];

function createLeds(count = 40) {
  for (let i = 0; i < count; i++) {
    const led = document.createElement("span");
    led.className = "led";

    led.style.top = Math.random() * 100 + "%";
    led.style.left = Math.random() * 100 + "%";
    led.style.backgroundColor =
      ledColors[Math.floor(Math.random() * ledColors.length)];

    led.style.animationDuration =
      0.8 + Math.random() * 1.5 + "s";
    led.style.animationDelay =
      Math.random() * 1.5 + "s";

    ledContainer.appendChild(led);
  }
}
createLeds();

/* ===== МУЗЫКА ===== */
const christmasMusic = new Audio("assets/audio/christmas.mp3");
christmasMusic.loop = true;
christmasMusic.volume = 0.8;

let musicStarted = false;

/* любой тап — запускает музыку один раз */
document.addEventListener("click", () => {
  if (musicStarted) return;
  christmasMusic.play().catch(() => {});
  musicStarted = true;
});

/* ===== CLICK ME ===== */
startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  final.classList.remove("hidden");
});