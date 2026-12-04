<<<<<<< HEAD
// ===================================
// 1. إنشاء الورود المتساقطة
// ===================================

const petalsContainer =
    document.getElementById("petals");

const flowerSymbols = [
    "🌸", "🌷", "🌹", "💗", "🌺", "♡"
];

for (let i = 0; i < 35; i++) {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent =
        flowerSymbols[
            Math.floor(
                Math.random() * flowerSymbols.length
            )
        ];

    petal.style.left =
        Math.random() * 100 + "%";

    petal.style.fontSize =
        (13 + Math.random() * 20) + "px";

    petal.style.animationDuration =
        (9 + Math.random() * 13) + "s";

    petal.style.animationDelay =
        (-Math.random() * 20) + "s";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
    );

    petalsContainer.appendChild(petal);
}


// ===================================
// 2. زر الدخول إلى حديقة الورود
// ===================================

const enterBtn =
    document.getElementById("enterBtn");

enterBtn.addEventListener("click", function () {

    document.getElementById("garden")
        .scrollIntoView({
            behavior: "smooth"
        });

    createFlowerExplosion();

    startMusic();

});


// ===================================
// 3. إظهار الرسالة السرية
// ===================================

const messageBtn =
    document.getElementById("messageBtn");

messageBtn.addEventListener("click", function () {

    const message =
        document.getElementById("message");

    message.classList.add("show");

    createFlowerExplosion();

});


// ===================================
// 4. تأثير انفجار الورود والقلوب
// ===================================

function createFlowerExplosion() {

    const symbols = [
        "🌸", "💗", "🌷", "✨", "🌹"
    ];

    for (let i = 0; i < 22; i++) {

        const flower =
            document.createElement("span");

        flower.textContent =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        flower.style.position = "fixed";

        flower.style.zIndex = "20";

        flower.style.left =
            Math.random() * 100 + "vw";

        flower.style.top =
            Math.random() * 80 + "vh";

        flower.style.fontSize =
            (20 + Math.random() * 20) + "px";

        flower.style.pointerEvents = "none";

        flower.style.transition =
            "all 2s ease";

        document.body.appendChild(flower);

        requestAnimationFrame(function () {

            flower.style.transform =
                `translate(${Math.random() * 150 - 75}px,
                ${Math.random() * 180 - 90}px)
                rotate(${Math.random() * 180}deg)`;

            flower.style.opacity = "0";

        });

        setTimeout(function () {
            flower.remove();
        }, 2100);

    }

}


// ===================================
// 5. موسيقى رومانسية أصلية
// ===================================

let audioContext = null;

let isPlaying = false;

let musicTimer = null;

let noteIndex = 0;

// نغمات موسيقية هادئة

const melody = [
    523.25,
    659.25,
    783.99,
    659.25,

    587.33,
    698.46,
    880,
    698.46,

    523.25,
    659.25,
    783.99,
    1046.5,

    880,
    783.99,
    659.25,
    587.33
];


// تشغيل نغمة

function playNote(frequency, time) {

    const oscillator =
        audioContext.createOscillator();

    const volume =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value =
        frequency;

    volume.gain.setValueAtTime(
        0.0001,
        time
    );

    volume.gain.exponentialRampToValueAtTime(
        0.07,
        time + 0.08
    );

    volume.gain.exponentialRampToValueAtTime(
        0.0001,
        time + 1.1
    );

    oscillator.connect(volume);

    volume.connect(audioContext.destination);

    oscillator.start(time);

    oscillator.stop(time + 1.2);

}


// تشغيل الموسيقى

function startMusic() {

    if (!audioContext) {

        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    if (isPlaying) {
        stopMusic();
        return;
    }

    isPlaying = true;

    document.getElementById("musicBtn")
        .textContent = "Ⅱ إيقاف الموسيقى";

    musicTimer = setInterval(function () {

        playNote(
            melody[noteIndex % melody.length],
            audioContext.currentTime
        );

        if (noteIndex % 4 === 0) {

            playNote(
                melody[(noteIndex + 4) % melody.length] / 2,
                audioContext.currentTime
            );

        }

        noteIndex++;

    }, 650);

}


// إيقاف الموسيقى

function stopMusic() {

    isPlaying = false;

    clearInterval(musicTimer);

    document.getElementById("musicBtn")
        .textContent = "♫ تشغيل الموسيقى";

}


// زر التحكم بالموسيقى

document.getElementById("musicBtn")
    .addEventListener("click", function () {

        if (isPlaying) {

            stopMusic();

        } else {

            startMusic();

        }

=======
// ===================================
// 1. إنشاء الورود المتساقطة
// ===================================

const petalsContainer =
    document.getElementById("petals");

const flowerSymbols = [
    "🌸", "🌷", "🌹", "💗", "🌺", "♡"
];

for (let i = 0; i < 35; i++) {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent =
        flowerSymbols[
            Math.floor(
                Math.random() * flowerSymbols.length
            )
        ];

    petal.style.left =
        Math.random() * 100 + "%";

    petal.style.fontSize =
        (13 + Math.random() * 20) + "px";

    petal.style.animationDuration =
        (9 + Math.random() * 13) + "s";

    petal.style.animationDelay =
        (-Math.random() * 20) + "s";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
    );

    petalsContainer.appendChild(petal);
}


// ===================================
// 2. زر الدخول إلى حديقة الورود
// ===================================

const enterBtn =
    document.getElementById("enterBtn");

enterBtn.addEventListener("click", function () {

    document.getElementById("garden")
        .scrollIntoView({
            behavior: "smooth"
        });

    createFlowerExplosion();

    startMusic();

});


// ===================================
// 3. إظهار الرسالة السرية
// ===================================

const messageBtn =
    document.getElementById("messageBtn");

messageBtn.addEventListener("click", function () {

    const message =
        document.getElementById("message");

    message.classList.add("show");

    createFlowerExplosion();

});


// ===================================
// 4. تأثير انفجار الورود والقلوب
// ===================================

function createFlowerExplosion() {

    const symbols = [
        "🌸", "💗", "🌷", "✨", "🌹"
    ];

    for (let i = 0; i < 22; i++) {

        const flower =
            document.createElement("span");

        flower.textContent =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        flower.style.position = "fixed";

        flower.style.zIndex = "20";

        flower.style.left =
            Math.random() * 100 + "vw";

        flower.style.top =
            Math.random() * 80 + "vh";

        flower.style.fontSize =
            (20 + Math.random() * 20) + "px";

        flower.style.pointerEvents = "none";

        flower.style.transition =
            "all 2s ease";

        document.body.appendChild(flower);

        requestAnimationFrame(function () {

            flower.style.transform =
                `translate(${Math.random() * 150 - 75}px,
                ${Math.random() * 180 - 90}px)
                rotate(${Math.random() * 180}deg)`;

            flower.style.opacity = "0";

        });

        setTimeout(function () {
            flower.remove();
        }, 2100);

    }

}


// ===================================
// 5. موسيقى رومانسية أصلية
// ===================================

let audioContext = null;

let isPlaying = false;

let musicTimer = null;

let noteIndex = 0;

// نغمات موسيقية هادئة

const melody = [
    523.25,
    659.25,
    783.99,
    659.25,

    587.33,
    698.46,
    880,
    698.46,

    523.25,
    659.25,
    783.99,
    1046.5,

    880,
    783.99,
    659.25,
    587.33
];


// تشغيل نغمة

function playNote(frequency, time) {

    const oscillator =
        audioContext.createOscillator();

    const volume =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value =
        frequency;

    volume.gain.setValueAtTime(
        0.0001,
        time
    );

    volume.gain.exponentialRampToValueAtTime(
        0.07,
        time + 0.08
    );

    volume.gain.exponentialRampToValueAtTime(
        0.0001,
        time + 1.1
    );

    oscillator.connect(volume);

    volume.connect(audioContext.destination);

    oscillator.start(time);

    oscillator.stop(time + 1.2);

}


// تشغيل الموسيقى

function startMusic() {

    if (!audioContext) {

        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    if (isPlaying) {
        stopMusic();
        return;
    }

    isPlaying = true;

    document.getElementById("musicBtn")
        .textContent = "Ⅱ إيقاف الموسيقى";

    musicTimer = setInterval(function () {

        playNote(
            melody[noteIndex % melody.length],
            audioContext.currentTime
        );

        if (noteIndex % 4 === 0) {

            playNote(
                melody[(noteIndex + 4) % melody.length] / 2,
                audioContext.currentTime
            );

        }

        noteIndex++;

    }, 650);

}


// إيقاف الموسيقى

function stopMusic() {

    isPlaying = false;

    clearInterval(musicTimer);

    document.getElementById("musicBtn")
        .textContent = "♫ تشغيل الموسيقى";

}


// زر التحكم بالموسيقى

document.getElementById("musicBtn")
    .addEventListener("click", function () {

        if (isPlaying) {

            stopMusic();

        } else {

            startMusic();

        }

>>>>>>> a2b8fd8f679728ee629c06dfb38918c2f0899c5d
    });