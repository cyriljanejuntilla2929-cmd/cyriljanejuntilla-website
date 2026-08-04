const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach(card => {
    const video = card.querySelector("video");

    // Hover = play
    card.addEventListener("mouseenter", () => {
        video.play();
    });

    // Leave = stop (only if not fullscreen)
    card.addEventListener("mouseleave", () => {
        if (!document.fullscreenElement) {
            video.pause();
            video.currentTime = 0;
        }
    });

    // Click = fullscreen
    card.addEventListener("click", () => {
        if (video.requestFullscreen) {
            video.requestFullscreen();
        } else if (video.webkitRequestFullscreen) {
            video.webkitRequestFullscreen();
        }

        video.play();
    });
});

// When exiting fullscreen, stop all videos
document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
        videoCards.forEach(card => {
            const video = card.querySelector("video");
            video.pause();
            video.currentTime = 0;
        });
    }
});