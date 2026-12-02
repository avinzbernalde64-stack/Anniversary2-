
// =================================
// ELEMENTS
// =================================

const screen = document.querySelector(".anniversary-screen");

const intro = document.getElementById("intro");
const giftsScreen = document.getElementById("giftsScreen");
const openEnvelope = document.getElementById("openEnvelope");

const giftOverlay = document.getElementById("giftOverlay");
const closeGift = document.getElementById("closeGift");
const giftTitle = document.getElementById("giftTitle");
const giftDescription = document.getElementById("giftDescription");

const messageScreen = document.getElementById("messageScreen");
const messageScroll = document.getElementById("messageScroll");
const backToGifts = document.getElementById("backToGifts");
const autoScrollButton = document.getElementById("autoScrollButton");

const memoriesScreen = document.getElementById("memoriesScreen");
const memoriesScroll = document.getElementById("memoriesScroll");
const backFromMemories = document.getElementById("backFromMemories");
const memoryScrollButton = document.getElementById("memoryScrollButton");

// FLOWERS ELEMENTS

const flowerScreen = document.getElementById("flowerScreen");
const backFromFlowers = document.getElementById("backFromFlowers");
const vinylRecord = document.getElementById("vinylRecord");

// BACKGROUND MUSIC

const music = document.getElementById("backgroundMusic");
const soundToggle = document.getElementById("soundToggle");

let currentFlowerPage = 1;

music.volume = 0.5;


// =================================
// MUSIC PLAY FUNCTION
// =================================

async function playMusic() {

    try {

        await music.play();
        soundToggle.textContent = "♫";

    } catch (error) {

        console.log("Music could not play:", error);
        soundToggle.textContent = "🔇";

    }

}


// =================================
// AUTOMATIC MUSIC ON PAGE LOAD
// =================================

window.addEventListener("load", () => {

    playMusic();

});


// =================================
// OPEN ENVELOPE
// =================================

openEnvelope.addEventListener("click", () => {

    screen.classList.add("opened");

    // Start music if autoplay was blocked
    playMusic();

    setTimeout(() => {

        intro.classList.add("hide");
        giftsScreen.classList.add("show");

    }, 700);

});


// =================================
// GIFT CONTENTS
// =================================

const gifts = {

    message: {
        title: "A Letter for You 💌",
        description: `
            <p>
                To my favorite person,
                thank you for being part of my life.
                No matter how far apart we are,
                my heart will always choose you.
                I love you so much! ♡
            </p>
        `
    },

    memories: {
        title: "Our Memories 🧸",
        description: `
            <p>
                Every moment with you is a memory
                I will always treasure.
                From our little dates to our random
                conversations, I want to make
                a thousand more memories with you.
                ♡
            </p>
        `
    },

    flowers: {
        title: "Flowers for You 💐",
        description: `
            <p>
                Just like these flowers,
                I hope our love continues to bloom.
                You deserve all the beautiful
                things in this world.
                I love you! ♡
            </p>
        `
    }

};


// =================================
// MESSAGE TEXT ANIMATION
// =================================

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    root: messageScroll,
    threshold: 0.15
});


// =================================
// AUTO SCROLL VARIABLES
// =================================

let autoScrolling = false;
let scrollAnimation = null;


// =================================
// START AUTO SCROLL
// =================================

function startAutoScroll() {

    stopAutoScroll();

    autoScrolling = true;

    autoScrollButton.textContent = "Ⅱ Pause reading";

    function scrollStep() {

        if (!autoScrolling) return;

        if (
            messageScroll.scrollTop + messageScroll.clientHeight
            >= messageScroll.scrollHeight - 2
        ) {

            stopAutoScroll();

            autoScrollButton.textContent = "✓ Finished reading";

            return;

        }

        messageScroll.scrollTop += 0.35;

        scrollAnimation = requestAnimationFrame(scrollStep);

    }

    scrollAnimation = requestAnimationFrame(scrollStep);

}


// =================================
// STOP AUTO SCROLL
// =================================

function stopAutoScroll() {

    autoScrolling = false;

    if (scrollAnimation) {

        cancelAnimationFrame(scrollAnimation);

        scrollAnimation = null;

    }

}


// =================================
// PAUSE / RESUME BUTTON
// =================================

autoScrollButton.addEventListener("click", () => {

    if (autoScrolling) {

        stopAutoScroll();

        autoScrollButton.textContent = "▶ Continue reading";

    } else {

        startAutoScroll();

    }

});


// =================================
// MANUAL SCROLL PAUSES AUTO SCROLL
// =================================

messageScroll.addEventListener("wheel", () => {

    if (autoScrolling) {

        stopAutoScroll();

        autoScrollButton.textContent = "▶ Continue reading";

    }

});

messageScroll.addEventListener("touchstart", () => {

    if (autoScrolling) {

        stopAutoScroll();

        autoScrollButton.textContent = "▶ Continue reading";

    }

});


// =================================
// CLICK EACH GIFT
// =================================

document.querySelectorAll(".gift-item").forEach(button => {

    button.addEventListener("click", () => {

        const gift = button.dataset.gift;

        // MESSAGE

        if (gift === "message") {

            giftsScreen.classList.remove("show");

            messageScreen.classList.add("show");

            messageScroll.scrollTop = 0;

            giftOverlay.classList.remove("show");

            document.querySelectorAll(".reveal-text").forEach(item => {

                item.classList.remove("visible");

                revealObserver.observe(item);

            });

            setTimeout(() => {

                startAutoScroll();

            }, 700);

        }

        // MEMORIES

        else if (gift === "memories") {

            giftsScreen.classList.remove("show");

            memoriesScreen.classList.add("show");

            memoriesScroll.scrollTop = 0;

        }

        // FLOWERS

        else if (gift === "flowers") {

            giftsScreen.classList.remove("show");

            flowerScreen.classList.add("show");

            nextFlowerPage(1);

        }

        // OTHER GIFTS

        else {

            giftTitle.textContent = gifts[gift].title;

            giftDescription.innerHTML = gifts[gift].description;

            giftOverlay.classList.add("show");

        }

    });

});


// =================================
// BACK TO GIFTS FROM MESSAGE
// =================================

backToGifts.addEventListener("click", () => {

    stopAutoScroll();

    messageScreen.classList.remove("show");

    setTimeout(() => {

        giftsScreen.classList.add("show");

    }, 300);

});


// =================================
// MEMORIES: SCROLL TO SECOND PART
// =================================

memoryScrollButton.addEventListener("click", () => {

    const journey = document.querySelector(".memory-journey");

    if (journey) {

        journey.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

});


// =================================
// BACK TO GIFTS FROM MEMORIES
// =================================

backFromMemories.addEventListener("click", () => {

    memoriesScreen.classList.remove("show");

    setTimeout(() => {

        giftsScreen.classList.add("show");

    }, 300);

});


// =================================
// FLOWERS PAGE NAVIGATION
// =================================

function nextFlowerPage(pageNumber) {

    currentFlowerPage = pageNumber;

    document.querySelectorAll(".flower-page").forEach(page => {

        page.classList.remove("active");

    });

    const selectedPage = document.getElementById(
        "flowerPage" + pageNumber
    );

    if (selectedPage) {

        selectedPage.classList.add("active");

    }

}


// RETURN TO FIRST FLOWER PAGE

function backToFlowerStart() {

    nextFlowerPage(1);

}


// =================================
// BACK TO GIFTS FROM FLOWERS
// =================================

backFromFlowers.addEventListener("click", () => {

    flowerScreen.classList.remove("show");

    setTimeout(() => {

        giftsScreen.classList.add("show");

    }, 300);

});


// =================================
// VINYL RECORD CLICK
// =================================

if (vinylRecord) {

    vinylRecord.addEventListener("click", () => {

        if (music.paused) {

            playMusic();

        } else {

            music.pause();

            soundToggle.textContent = "🔇";

        }

    });

}


// =================================
// SOUND TOGGLE BUTTON
// =================================

soundToggle.addEventListener("click", () => {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

        soundToggle.textContent = "🔇";

    }

});


// =================================
// CLOSE GIFT OVERLAY
// =================================

closeGift.addEventListener("click", () => {

    giftOverlay.classList.remove("show");

});

giftOverlay.addEventListener("click", (event) => {

    if (event.target === giftOverlay) {

        giftOverlay.classList.remove("show");

    }

});


// =================================
// ESCAPE KEY
// =================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        giftOverlay.classList.remove("show");

    }

});
