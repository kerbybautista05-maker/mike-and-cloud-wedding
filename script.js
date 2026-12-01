
// =====================================
// WEDDING COUNTDOWN
// =====================================

const weddingDate = new Date(
    "2026-12-29T14:00:00+08:00"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =====================================
// ENVELOPE AND WEDDING MUSIC
// =====================================

document.body.classList.add("invitation-locked");

const openButton = document.getElementById("openInvitation");
const landingPage = document.getElementById("landingPage");

const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

let isPlaying = false;


// OPEN INVITATION

openButton.addEventListener("click", function () {

    openButton.disabled = true;

    // Start wedding music
    weddingMusic.volume = 0.45;

    weddingMusic.play()
        .then(() => {

            isPlaying = true;

            musicToggle.classList.add("playing");
            musicToggle.textContent = "♫";
            musicToggle.setAttribute(
                "aria-label",
                "Pause music"
            );

        })
        .catch(error => {
            console.log("Music playback error:", error);
        });

    // Envelope animation
    landingPage.classList.add("opening");

    // Show invitation
    setTimeout(function () {

        document.body.classList.remove(
            "invitation-locked"
        );

        landingPage.style.display = "none";

        window.scrollTo(0, 0);

    }, 1900);

});


// =====================================
// MUSIC PLAY / PAUSE BUTTON
// =====================================

musicToggle.addEventListener("click", function () {

    if (isPlaying) {

        weddingMusic.pause();

        musicToggle.textContent = "♪";
        musicToggle.setAttribute(
            "aria-label",
            "Play music"
        );

        isPlaying = false;

    } else {

        weddingMusic.play()
            .then(() => {

                musicToggle.textContent = "♫";
                musicToggle.setAttribute(
                    "aria-label",
                    "Pause music"
                );

                isPlaying = true;

            })
            .catch(error => {
                console.log("Music playback error:", error);
            });

    }

});
