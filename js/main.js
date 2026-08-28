// Menu
let navbar = document.querySelector(".header .navbar");

document.querySelector("#menu-btn").onclick = () => {
    navbar.classList.toggle("active");
};

// Contact-info
let contactInfo = document.querySelector(".contact-info");
document.querySelector("#info-btn").onclick = () => {
    navbar.classList.remove("active");
    contactInfo.classList.add("active");
};
document.querySelector("#close-contact-info").onclick = () => {
    contactInfo.classList.remove("active");
};

window.onscroll = () => {
    navbar.classList.remove("active");
    contactInfo.classList.remove("active");
};

/* Swiper home-slider */
var swiper = new Swiper(".home-slider", {
    loop: true,
    grabCursor: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

/* Swiper Reviews */
var swiperReviews = new Swiper(".reviews-slider", {
    loop: true,
    grabCursor: true,
    spaceBetween: 20,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

/* Swiper Apartments*/
var swiperOthers = new Swiper(".others-slider", {
    loop: true,
    grabCursor: true,
    spaceBetween: 20,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

/* Gallery */

const galleries = {
    projects: {
        images: [
            "images/project-1.jpg",
            "images/project-2.jpg",
            "images/project-3.jpg",
            "images/project-4.jpg",
            "images/project-5.jpg",
            "images/project-6.jpg",
        ],

        titles: [
            "Building",
            "Living room",
            "Room",
            "Kitchen",
            "Bathroom",
            "Office",
        ],
    },

    apartments: {
        images: [
            "images/blog-1.jpg",
            "images/blog-2.jpg",
            "images/blog-3.jpg",
            "images/blog-4.jpg",
            "images/blog-5.jpg",
            "images/blog-6.jpg",
        ],

        titles: [
            "Apartment Nr.1",
            "Apartment Nr.2",
            "Apartment Nr.3",
            "Apartment Nr.4",
            "Apartment Nr.5",
            "Apartment Nr.6",
        ],
    },
};

const galleryModal = document.querySelector("#gallery-modal");
const galleryImage = document.querySelector("#gallery-image");
const galleryTitle = document.querySelector("#gallery-title");
const galleryCounter = document.querySelector("#gallery-counter");

const galleryClose = document.querySelector("#gallery-close");
const galleryPrev = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");

let currentGallery = null;
let currentIndex = 0;

/* Open gallery */
function openGallery(galleryName, index) {
    currentGallery = galleries[galleryName];
    currentIndex = index;

    galleryModal.classList.add("active");
    document.body.classList.add("gallery-open");

    showGalleryImage();
}

/* Show current image */
function showGalleryImage() {
    if (!currentGallery) return;

    galleryImage.src = currentGallery.images[currentIndex];

    galleryTitle.textContent = currentGallery.titles[currentIndex];

    galleryCounter.textContent = `${currentIndex + 1} / ${currentGallery.images.length}`;
}

/* Next */
function nextGalleryImage() {
    if (!currentGallery) return;

    currentIndex++;

    if (currentIndex >= currentGallery.images.length) {
        currentIndex = 0;
    }

    showGalleryImage();
}

/* Previous */
function prevGalleryImage() {
    if (!currentGallery) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentGallery.images.length - 1;
    }

    showGalleryImage();
}

/* Close */
function closeGallery() {
    galleryModal.classList.remove("active");
    document.body.classList.remove("gallery-open");

    galleryImage.src = "";

    currentGallery = null;
}

/* Project + buttons */
document.querySelectorAll(".plus-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const galleryName = button.dataset.gallery;
        const index = Number(button.dataset.index);

        openGallery(galleryName, index);
    });
});

/* Apartment Details buttons */
document.querySelectorAll(".apartment-details").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();

        const galleryName = button.dataset.gallery;
        const index = Number(button.dataset.index);

        openGallery(galleryName, index);
    });
});

/* Navigation buttons */
galleryNext.addEventListener("click", nextGalleryImage);
galleryPrev.addEventListener("click", prevGalleryImage);

/* Close button */
galleryClose.addEventListener("click", closeGallery);

/* Click outside image */
galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal) {
        closeGallery();
    }
});

/* Keyboard */
document.addEventListener("keydown", (event) => {
    if (!galleryModal.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextGalleryImage();
    }

    if (event.key === "ArrowLeft") {
        prevGalleryImage();
    }

    if (event.key === "Escape") {
        closeGallery();
    }
});
