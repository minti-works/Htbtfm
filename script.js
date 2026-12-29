
// ===================================
// BIRTHDAY WEBSITE - SCRIPT
// ===================================

// Add your Page 6 video file here later.
// Example: "assets/birthday-video.mp4"
const page6VideoFile = "";

// Page navigation
let currentPage = "page1";
let previousPage = "page2";

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  const nextPage = document.getElementById(pageId);
  const oldPage = document.getElementById(currentPage);

  if (!nextPage) return;

  if (oldPage && oldPage !== nextPage) {
    gsap.to(oldPage, {
      opacity: 0,
      duration: 0.35,
      onComplete: () => {
        oldPage.classList.remove("active");
        oldPage.style.opacity = "";
      }
    });
  }

  nextPage.classList.add("active");
  nextPage.style.opacity = 0;

  gsap.to(nextPage, {
    opacity: 1,
    duration: 0.65,
    ease: "power2.out"
  });

  currentPage = pageId;
}

// ===================================
// PAGE 1: AUTOMATIC 3.5 SECOND INTRO
// ===================================

window.addEventListener("load", () => {
  gsap.from("#page1 img", {
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });

  setTimeout(() => {
    showPage("page2");
  }, 3500);
});

// ===================================
// PAGE 2: PHOTO NAVIGATION
// ===================================

document.querySelectorAll(".nav-photo").forEach(photo => {
  photo.addEventListener("click", () => {
    const destination = photo.dataset.target;
    const selectedPhoto = photo.dataset.photo;

    previousPage = "page2";

    const destinationPage = document.getElementById(destination);
    const background = destinationPage.querySelector(
      ".selected-background"
    );

    if (background) {
      background.style.backgroundImage =
        `url("${selectedPhoto}")`;
    }

    showPage(destination);

    gsap.fromTo(
      destinationPage,
      { scale: 0.96 },
      {
        scale: 1,
        duration: 0.7,
        ease: "power2.out"
      }
    );
  });
});

// ===================================
// BACK BUTTONS
// ===================================

document.querySelectorAll(".back-button").forEach(button => {
  button.addEventListener("click", () => {
    const destination = currentPage === "page4"
      ? "page3"
      : "page2";

    showPage(destination);
  });
});

// ===================================
// PAGE 3: LETTER OPENING ANIMATION
// ===================================

const letterButton = document.getElementById("letterButton");

letterButton.addEventListener("click", () => {
  const letterImage = letterButton.querySelector("img");

  gsap.timeline({
    onComplete: () => {
      showPage("page4");
    }
  })
  .to(letterImage, {
    scale: 1.15,
    rotation: -5,
    duration: 0.3,
    ease: "power2.out"
  })
  .to(letterImage, {
    scaleX: 1.35,
    scaleY: 0.15,
    duration: 0.35,
    ease: "power2.inOut"
  })
  .to(letterButton, {
    opacity: 0,
    duration: 0.25
  });
});

// ===================================
// PHOTO ENLARGEMENT
// PAGE 5 AND PAGE 7
// ===================================

function enablePhotoExpansion(galleryId) {
  const gallery = document.getElementById(galleryId);

  gallery.querySelectorAll(".expandable").forEach(item => {
    item.addEventListener("click", () => {
      const isEnlarged = item.classList.contains("enlarged");

      if (isEnlarged) {
        gsap.to(item, {
          scale: 1,
          duration: 0.35,
          ease: "power2.inOut",
          onComplete: () => {
            item.classList.remove("enlarged");
            item.style.transform = "";
            item.style.zIndex = "";
          }
        });

        if (item.tagName === "VIDEO") {
          item.pause();
        }
      } else {
        // Close another enlarged item first.
        gallery.querySelectorAll(".enlarged").forEach(other => {
          other.classList.remove("enlarged");
          other.style.transform = "";
        });

        item.classList.add("enlarged");

        gsap.fromTo(
          item,
          { scale: 0.75, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out"
          }
        );
      }
    });
  });
}

enablePhotoExpansion("page5Gallery");
enablePhotoExpansion("page7Gallery");

// ===================================
// PAGE 6: PRESENT OPENING
// ===================================

const giftButton = document.getElementById("giftButton");
const videoArea = document.getElementById("videoArea");
const birthdayVideo = document.getElementById("birthdayVideo");

if (page6VideoFile) {
  birthdayVideo.src = page6VideoFile;
}

giftButton.addEventListener("click", () => {
  const giftImage = giftButton.querySelector("img");

  gsap.timeline({
    onComplete: () => {
      giftButton.style.display = "none";
      videoArea.style.display = "block";

      gsap.fromTo(
        videoArea,
        { opacity: 0, scale: 0.75 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "back.out(1.5)"
        }
      );
    }
  })
  .to(giftButton, {
    y: -20,
    duration: 0.2,
    ease: "power1.out"
  })
  .to(giftButton, {
    scale: 1.2,
    rotation: 8,
    duration: 0.35,
    ease: "power2.out"
  })
  .to(giftButton, {
    scale: 0,
    rotation: -15,
    opacity: 0,
    duration: 0.4,
    ease: "back.in(1.5)"
  });
});

// ===================================
// STOP VIDEO WHEN LEAVING PAGE 6
// ===================================

document.querySelectorAll(".back-button").forEach(button => {
  button.addEventListener("click", () => {
    if (currentPage === "page6") {
      birthdayVideo.pause();
    }
  });
});
