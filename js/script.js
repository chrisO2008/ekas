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

var gallerySection = document.getElementById("gallerySection");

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

        element.textContent =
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

        butterfly.textContent = "🦋";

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

function updateMusicButton() {

    var playing = !birthdayMusic.paused;

    musicButton.textContent = playing ? "🎵" : "🔇";

    musicButton.setAttribute(
        "aria-pressed",
        playing ? "true" : "false"
    );

    musicButton.setAttribute(
        "aria-label",
        playing ? "Pause birthday music" : "Play birthday music"
    );

}


/* =====================================
   AUTOMATIC MUSIC ON WEBSITE OPEN
===================================== */

// Attempt to start music immediately

function startBirthdayMusic() {

    birthdayMusic.play().then(function () {

        updateMusicButton();

    }).catch(function () {

        // Browser may block automatic playback

        updateMusicButton();

    });

}


// Try playing when the page has loaded

window.addEventListener("load", function () {

    startBirthdayMusic();

});


/* =====================================
   MUSIC ON/OFF BUTTON
===================================== */

musicButton.addEventListener("click", function () {

    if (birthdayMusic.paused) {

        birthdayMusic.play().then(function () {

            updateMusicButton();

        }).catch(function () {

            updateMusicButton();

        });

    } else {

        birthdayMusic.pause();

        updateMusicButton();

    }

});


birthdayMusic.addEventListener("play", updateMusicButton);

birthdayMusic.addEventListener("pause", updateMusicButton);


/* =====================================
   OPEN GIFT
===================================== */

openGift.addEventListener("click", function () {

    // Prevent repeated clicks

    openGift.disabled = true;


    // Animate gift box

    giftWrapper.classList.add("opening");


    // Backup music start after user interaction

    if (birthdayMusic.paused) {

        birthdayMusic.play().then(function () {

            updateMusicButton();

        }).catch(function () {

            updateMusicButton();

        });

    }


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

    if (blowCandles.disabled) {
        return;
    }

    blowCandles.disabled = true;


    // Extinguish flames

    candles.classList.add("blown");


    // Update instruction

    cakeInstruction.textContent =
        "Your wish has been sent to the universe! ✨💗";


    // Celebration

    createConfetti();

    setTimeout(createConfetti, 1000);

    setTimeout(createConfetti, 2200);


    // Show final message and gallery

    setTimeout(function () {

        birthdayFinalMessage.hidden = false;

        blowCandles.textContent = "Birthday Magic! 💗";


        // Reveal the photo gallery

        gallerySection.hidden = false;


        // Scroll down to the gallery

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    }, 1100);

});


/* =====================================
   PHOTO GALLERY LIGHTBOX
===================================== */

var galleryButtons = Array.prototype.slice.call(
    document.querySelectorAll(".gallery-photo")
);

var photoLightbox = document.getElementById("photoLightbox");

var lightboxImage = document.getElementById("lightboxImage");

var lightboxCounter = document.getElementById("lightboxCounter");

var closeLightbox = document.getElementById("closeLightbox");

var previousPhoto = document.getElementById("previousPhoto");

var nextPhoto = document.getElementById("nextPhoto");

var currentPhotoIndex = 0;

var lastFocusedPhoto = null;


/* =====================================
   DISPLAY SELECTED PHOTO
===================================== */

function showLightboxPhoto(index) {

    currentPhotoIndex =
        (index + galleryButtons.length) % galleryButtons.length;

    var imagePath =
        galleryButtons[currentPhotoIndex].getAttribute("data-full");

    lightboxImage.src = imagePath;

    lightboxImage.alt =
        "Ekas birthday memory " + (currentPhotoIndex + 1);

    lightboxCounter.textContent =
        (currentPhotoIndex + 1) + " of " + galleryButtons.length;

}


/* =====================================
   OPEN LIGHTBOX
===================================== */

function openLightbox(index) {

    lastFocusedPhoto = document.activeElement;

    showLightboxPhoto(index);

    photoLightbox.hidden = false;

    document.body.classList.add("lightbox-open");

    closeLightbox.focus();

}


/* =====================================
   CLOSE LIGHTBOX
===================================== */

function hideLightbox() {

    photoLightbox.hidden = true;

    document.body.classList.remove("lightbox-open");

    lightboxImage.src = "";


    // Return keyboard focus to the selected picture

    if (lastFocusedPhoto) {

        lastFocusedPhoto.focus();

    }

}


/* =====================================
   CLICK GALLERY PHOTOS
===================================== */

galleryButtons.forEach(function (button, index) {

    button.addEventListener("click", function () {

        openLightbox(index);

    });

});


/* =====================================
   LIGHTBOX BUTTONS
===================================== */

closeLightbox.addEventListener("click", hideLightbox);


previousPhoto.addEventListener("click", function () {

    showLightboxPhoto(currentPhotoIndex - 1);

});


nextPhoto.addEventListener("click", function () {

    showLightboxPhoto(currentPhotoIndex + 1);

});


/* =====================================
   CLOSE WHEN BACKGROUND IS CLICKED
===================================== */

photoLightbox.addEventListener("click", function (event) {

    if (event.target === photoLightbox) {

        hideLightbox();

    }

});


/* =====================================
   KEYBOARD NAVIGATION
===================================== */

document.addEventListener("keydown", function (event) {

    if (photoLightbox.hidden) {
        return;
    }

    if (event.key === "Escape") {

        hideLightbox();

    }

    if (event.key === "ArrowLeft") {

        showLightboxPhoto(currentPhotoIndex - 1);

    }

    if (event.key === "ArrowRight") {

        showLightboxPhoto(currentPhotoIndex + 1);

    }

});