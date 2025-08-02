const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainText = document.getElementById("mainText");
const container = document.querySelector(".container");

let clickCount = 0;
let noMessages = [
    { yes: "Hadi ama ben seni çok seviyorum 💔", no: "Gerçekten çok kırgınım..." },
    { yes: "Gerçekten hatamı anladım, beni affet artık 🙏", no: "Bu şekilde affedemem..." },
    { yes: "Son kez soruyorum, beni affeder misin? Seni seviyorum ❤️", no: "Hayır, affetmeyeceğim..." }
];

noBtn.addEventListener("click", () => {
    if (clickCount < noMessages.length) {
        yesBtn.innerText = noMessages[clickCount].yes;
        noBtn.innerText = noMessages[clickCount].no;
    } else {
        yesBtn.style.transform = "scale(20)";
        noBtn.style.display = "none";
        yesBtn.innerText = "Seni çok seviyorum, affettim! ❤️";
    }
    clickCount++;
});

yesBtn.addEventListener("click", () => {
    container.innerHTML = `
        <h1>Bundan sonra her anımız sevgiyle, aşkla çok güzel olacak papatyam! 💐</h1>
        <img src="images/lion.png" alt="Aslan" class="aslan">
        <div class="heart">💖💖💖</div>
        <canvas class="confetti" id="confettiCanvas"></canvas>
    `;
    startConfetti();
    startHeartRain(); // tekrar çağrılır
});

// Konfeti
function startConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 8 + 2,
            speed: Math.random() * 3 + 2,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let p of pieces) {
            p.y += p.speed;
            if (p.y > canvas.height) p.y = -p.size;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(update);
    }
    update();
}

// Kalp yağmuru
function startHeartRain() {
    const heartContainer = document.getElementById("heart-container");

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart-fall");
        heart.innerText = "💗";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDelay = Math.random() * 2 + "s";
        heartContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }, 250);
}

// Sayfa yüklenince kalp yağmuru başlasın
window.onload = startHeartRain;
// Sayfa tıklanınca müziği başlat
document.body.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play().catch((e) => {
            console.log("Müzik otomatik başlatılamadı:", e);
        });
    }
}, { once: true }); // sadece ilk tıklamada çalışsın
