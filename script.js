
// =====================================
// ABHINAV & ARPIT - NEW YEAR SURPRISE
// =====================================

// SURPRISE BUTTON
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", function () {

    surpriseMessage.style.display = "block";

    surpriseBtn.textContent = "HAPPY NEW YEAR 2027 💜";

    surpriseBtn.disabled = true;

    createFireworks(5);

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// =====================================
// FIREWORKS ANIMATION
// =====================================

const canvas = document.createElement("canvas");

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "999";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let particles = [];

window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


// CREATE FIREWORKS
function createFireworks(number = 3) {

    const colors = [
        "#c084fc",
        "#a855f7",
        "#ffffff",
        "#60a5fa",
        "#f472b6"
    ];

    for (let j = 0; j < number; j++) {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 45; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 1;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                alpha: 1,
                color: color,
                size: Math.random() * 3 + 1

            });

        }

    }

}


// ANIMATION LOOP
function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// =====================================
// AUTOMATIC FIREWORKS
// =====================================

setTimeout(() => {
    createFireworks(3);
}, 1000);

setTimeout(() => {
    createFireworks(4);
}, 2500);

console.log("Friendship Forever - Abhinav & Arpit 💜");

// =====================================
// PREMIUM PHOTO GALLERY
// ABHINAV & ARPIT
// =====================================

const galleryPhotos = document.querySelectorAll(".gallery img");

const photoViewer = document.getElementById("photoViewer");
const fullPhoto = document.getElementById("fullPhoto");

const closeViewer = document.getElementById("closeViewer");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

const photoCounter = document.getElementById("photoCounter");

let currentPhotoIndex = 0;


// OPEN PHOTO VIEWER
function openPhoto(index) {

    currentPhotoIndex = index;

    showPhoto();

    photoViewer.classList.add("active");

    document.body.style.overflow = "hidden";
}


// DISPLAY PHOTO
function showPhoto() {

    fullPhoto.src = galleryPhotos[currentPhotoIndex].src;

    photoCounter.textContent =
        `${currentPhotoIndex + 1} / ${galleryPhotos.length}`;

}


// CLICK ON PHOTO
galleryPhotos.forEach((photo, index) => {

    photo.style.cursor = "zoom-in";

    photo.addEventListener("click", function () {

        openPhoto(index);

    });

});


// NEXT PHOTO
nextPhoto.addEventListener("click", function () {

    currentPhotoIndex++;

    if (currentPhotoIndex >= galleryPhotos.length) {
        currentPhotoIndex = 0;
    }

    showPhoto();

});


// PREVIOUS PHOTO
prevPhoto.addEventListener("click", function () {

    currentPhotoIndex--;

    if (currentPhotoIndex < 0) {
        currentPhotoIndex = galleryPhotos.length - 1;
    }

    showPhoto();

});


// CLOSE VIEWER
function closePhotoViewer() {

    photoViewer.classList.remove("active");

    document.body.style.overflow = "";

}

closeViewer.addEventListener("click", closePhotoViewer);


// CLICK OUTSIDE PHOTO TO CLOSE
photoViewer.addEventListener("click", function (event) {

    if (event.target === photoViewer) {
        closePhotoViewer();
    }

});


// ESCAPE KEY
document.addEventListener("keydown", function (event) {

    if (!photoViewer.classList.contains("active")) return;

    if (event.key === "Escape") {
        closePhotoViewer();
    }

    if (event.key === "ArrowRight") {
        nextPhoto.click();
    }

    if (event.key === "ArrowLeft") {
        prevPhoto.click();
    }

});

console.log("Premium Friendship Gallery Activated 💜");
// ===================================
// NEW YEAR 2027 COUNTDOWN
// ===================================

const newYearDate = new Date("2027-01-01T00:00:00+05:30").getTime();

const countdownTimer = setInterval(function () {
    const now = new Date().getTime();
    const distance = newYearDate - now;

    if (distance <= 0) {
        clearInterval(countdownTimer);

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-heading").textContent =
            "🎉 HAPPY NEW YEAR 2027 🎉";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

}, 1000);
// ===================================
// FLOATING HEARTS ANIMATION
// ===================================

function createFloatingHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["💜", "💖", "💗", "✨"];
    heart.textContent = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createFloatingHeart, 1200);
// ===================================
// FRIENDSHIP LOCK SCREEN
// ===================================

const lockScreen = document.getElementById("lockScreen");
const secretCode = document.getElementById("secretCode");
const unlockBtn = document.getElementById("unlockBtn");
const lockError = document.getElementById("lockError");
const pageLoader = document.getElementById("pageLoader");

function unlockWebsite() {
    const enteredCode = secretCode.value.trim().toLowerCase();

    if (enteredCode === "satuarday") {
        lockError.textContent = "";
        lockScreen.classList.add("lock-hidden");
        if (friendWelcome) {
    friendWelcome.style.display = "block";
}

        setTimeout(() => {
            lockScreen.style.display = "none";

            pageLoader.classList.remove("loader-hidden");
            pageLoader.style.display = "flex";

            setTimeout(() => {
                pageLoader.classList.add("loader-hidden");

                setTimeout(() => {
                    pageLoader.remove();
                }, 800);

            }, 1800);

        }, 700);

    } else {
        lockError.textContent = "❌ Incorrect Code! Try Again.";
        secretCode.value = "";
        secretCode.focus();
    }
}

unlockBtn.addEventListener("click", unlockWebsite);

secretCode.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlockWebsite();
    }
});
// ===================================
// PERSONAL WELCOME MESSAGE
// ===================================

const friendWelcome = document.getElementById("friendWelcome");

// Hide welcome message initially
if (friendWelcome) {
    friendWelcome.style.display = "none";
}
// ===================================
// FRIENDSHIP LETTER INTERACTION
// ===================================

const openLetterBtn = document.getElementById("openLetterBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const letterContent = document.getElementById("letterContent");
const letterEnvelope = document.getElementById("letterEnvelope");

openLetterBtn.addEventListener("click", function () {
    letterContent.classList.add("active");
    letterEnvelope.style.display = "none";

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

closeLetterBtn.addEventListener("click", function () {
    letterContent.classList.remove("active");
    letterEnvelope.style.display = "block";

    letterEnvelope.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
// ===================================
// ORIGINAL FRIENDSHIP INSTRUMENTAL
// ===================================

let friendshipAudio = null;
let friendshipMusicTimer = null;
let musicNoteIndex = 0;

const friendshipMelody = [
    261.63, 329.63, 392.00, 329.63,
    293.66, 349.23, 440.00, 392.00,
    261.63, 329.63, 392.00, 523.25,
    440.00, 392.00, 329.63, 293.66
];

function playFriendshipNote(frequency) {
    if (!friendshipAudio) return;

    const oscillator = friendshipAudio.createOscillator();
    const volume = friendshipAudio.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    volume.gain.setValueAtTime(0, friendshipAudio.currentTime);
    volume.gain.linearRampToValueAtTime(
        0.10,
        friendshipAudio.currentTime + 0.08
    );
    volume.gain.exponentialRampToValueAtTime(
        0.001,
        friendshipAudio.currentTime + 1.1
    );

    oscillator.connect(volume);
    volume.connect(friendshipAudio.destination);

    oscillator.start();
    oscillator.stop(friendshipAudio.currentTime + 1.2);
}

async function startFriendshipMusic() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        document.getElementById("musicStatus").textContent =
            "AUDIO NOT SUPPORTED";
        return;
    }

    if (!friendshipAudio) {
        friendshipAudio = new AudioContextClass();
    }

    await friendshipAudio.resume();

    playFriendshipNote(friendshipMelody[musicNoteIndex]);

    friendshipMusicTimer = setInterval(function () {
        musicNoteIndex =
            (musicNoteIndex + 1) % friendshipMelody.length;

        playFriendshipNote(friendshipMelody[musicNoteIndex]);
    }, 500);

    document.querySelector(".music-player").classList.add("playing");

    document.getElementById("musicToggle").textContent =
        "⏸ PAUSE OUR MUSIC";

    document.getElementById("musicStatus").textContent =
        "💜 PLAYING ORIGINAL MELODY";
}

function stopFriendshipMusic() {
    clearInterval(friendshipMusicTimer);
    friendshipMusicTimer = null;

    if (friendshipAudio) {
        friendshipAudio.suspend();
    }

    document.querySelector(".music-player").classList.remove("playing");

    document.getElementById("musicToggle").textContent =
        "▶ PLAY OUR MUSIC";

    document.getElementById("musicStatus").textContent =
        "MUSIC IS PAUSED";
}

document.getElementById("musicToggle").addEventListener("click", async function () {
    if (friendshipMusicTimer) {
        stopFriendshipMusic();
    } else {
        try {
            await startFriendshipMusic();
        } catch (error) {
            document.getElementById("musicStatus").textContent =
                "MUSIC COULD NOT START";
        }
    }
});