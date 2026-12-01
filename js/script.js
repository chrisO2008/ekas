/* =====================================
   EKAS BIRTHDAY WONDERLAND
===================================== */


/* =====================================
   GET ELEMENTS
===================================== */

var welcomeSection = document.getElementById("welcomeSection");

var birthdaySection = document.getElementById("birthdaySection");

var finalSection = document.getElementById("finalSection");

var openGift = document.getElementById("openGift");

var giftWrapper = document.getElementById("giftWrapper");

var makeWish = document.getElementById("makeWish");

var blowCandles = document.getElementById("blowCandles");

var birthdayMusic = document.getElementById("birthdayMusic");

var musicButton = document.getElementById("musicButton");

var floatingElements = document.getElementById("floatingElements");

var confettiContainer = document.getElementById("confettiContainer");

var cakeInstruction = document.getElementById("cakeInstruction");

var birthdayFinalMessage = document.getElementById("birthdayFinalMessage");

var candles = document.querySelector(".candles");


/* =====================================
   CREATE FLOATING DECORATIONS
===================================== */

var decorations = [
    "💗",
    "💕",
    "🌸",
    "✨",
    "🎀",
    "🌷",
    "💮"
];


function createFloatingElements() {

    for (var i = 0; i < 20; i++) {

        var element = document.createElement("span");

        element.className = "floating-item";

        element.innerHTML =
            decorations[Math.floor(Math.random() * decorations.length)];

        element.style.left = Math.random() * 100 + "%";

        element.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        element.style.animationDelay =
            Math.random() * 10 + "s";

        element.style.fontSize =
            (15 + Math.random() * 20) + "px";

        floatingElements.appendChild(element);

    }

}

createFloatingElements();


/* =====================================
   CREATE BUTTERFLIES
===================================== */

function createButterflies() {

    for (var i = 0; i < 5; i++) {

        var butterfly = document.createElement("span");

        butterfly.className = "butterfly";

        butterfly.innerHTML = "🦋";

        butterfly.style.left = Math.random() * 100 + "%";

        butterfly.style.animationDuration =
            (12 + Math.random() * 12) + "s";

        butterfly.style.animationDelay =
            Math.random() * 10 + "s";

        floatingElements.appendChild(butterfly);

    }

}

createButterflies();


/* =====================================
   CREATE FLOWER PETALS
===================================== */

function createPetals() {

    for (var i = 0; i < 18; i++) {

        var petal = document.createElement("span");

        petal.className = "petal";

        petal.style.left = Math.random() * 100 + "%";

        petal.style.animationDuration =
            (7 + Math.random() * 10) + "s";

        petal.style.animationDelay =
            Math.random() * 10 + "s";

        floatingElements.appendChild(petal);

    }

}

createPetals();


/* =====================================
   CONFETTI EFFECT
===================================== */

function createConfetti() {

    var colors = [
        "#ff69b4",
        "#d8a7ff",
        "#ffd700",
        "#ffffff",
        "#ff8fab",
        "#b388ff"
    ];

    for (var i = 0; i < 120; i++) {

        var confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        confetti.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        confettiContainer.appendChild(confetti);

        setTimeout(function (item) {

            item.remove();

        }, 6500, confetti);

    }

}


/* =====================================
   MUSIC CONTROL
===================================== */

musicButton.addEventListener("click", function () {

    if (birthdayMusic.paused) {

        birthdayMusic.play().then(function () {

            musicButton.innerHTML = "🎵";

        }).catch(function () {

            musicButton.innerHTML = "🔇";

        });

    } else {

        birthdayMusic.pause();

        musicButton.innerHTML = "🔇";

    }

});


/* =====================================
   OPEN GIFT
===================================== */

openGift.addEventListener("click", function () {

    // Prevent repeated clicks

    openGift.disabled = true;

    // Animate gift box

    giftWrapper.classList.add("opening");

    // Start music after user interaction

    birthdayMusic.play().then(function () {

        musicButton.innerHTML = "🎵";

    }).catch(function () {

        musicButton.innerHTML = "🔇";

    });

    // Wait for gift animation

    setTimeout(function () {

        welcomeSection.hidden = true;

        birthdaySection.hidden = false;

        createConfetti();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);

});


/* =====================================
   MAKE A WISH
===================================== */

makeWish.addEventListener("click", function () {

    birthdaySection.hidden = true;

    finalSection.hidden = false;

    createConfetti();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   BLOW THE CANDLES
===================================== */

blowCandles.addEventListener("click", function () {

    // Prevent multiple clicks

    blowCandles.disabled = true;

    // Extinguish flames

    candles.classList.add("blown");

    // Update instruction

    cakeInstruction.innerHTML =
        "Your wish has been sent to the universe! ✨💗";

    // Celebrate

    createConfetti();

    setTimeout(function () {

        createConfetti();

    }, 1000);

    setTimeout(function () {

        createConfetti();

    }, 2200);


    // Show final message

    setTimeout(function () {

        birthdayFinalMessage.hidden = false;

        blowCandles.innerHTML = "Birthday Magic! 💗";

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    }, 1000);

});
