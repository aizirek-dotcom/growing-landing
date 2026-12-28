let reviews = [];
let currentIndex = 0;
let sliderIntervalId = null;
let initialized = false;

function renderSlide() {
    const starsEl = document.querySelector(".review-stars");
    const textEl = document.querySelector("#review-text");
    const authorEl = document.querySelector("#review-author");
    const roleEl = document.querySelector("#review-role");
    const avatarEl = document.querySelector(".review-avatar");
    const counterEl = document.querySelector("#review-counter");

    if (reviews.length === 0) {
        if (starsEl) starsEl.textContent = "";
        if (textEl) textEl.textContent = "";
        if (authorEl) authorEl.textContent = "";
        if (roleEl) roleEl.textContent = "";
        if (avatarEl) avatarEl.textContent = "";
        if (counterEl) counterEl.textContent = "00 / 00";
        return;
    }

    const review = reviews[currentIndex];
    if (starsEl) {
        starsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
        starsEl.setAttribute("aria-label", `Оценка ${review.rating} из 5`);
    }
    if (textEl) textEl.textContent = review.text;
    if (authorEl) authorEl.textContent = review.author;
    if (roleEl) roleEl.textContent = review.role;
    if (avatarEl) avatarEl.textContent = review.initials;
    if (counterEl) {
        const currentNum = String(currentIndex + 1).padStart(2, "0");
        const totalNum = String(reviews.length).padStart(2, "0");
        counterEl.textContent = `${currentNum} / ${totalNum}`;
    }
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function stopSlider() {
    clearInterval(sliderIntervalId);
    sliderIntervalId = null;
}

function startSlider() {
    if (reviews.length === 0 || sliderIntervalId !== null) return;
    sliderIntervalId = setInterval(nextSlide, 5000);
}

function bindSliderControls() {
    if (initialized) return;
    initialized = true;

    const prevBtn = document.querySelector("#prev-review");
    const nextBtn = document.querySelector("#next-review");
    const reviewsSection = document.querySelector("#reviews");

    if (prevBtn) prevBtn.addEventListener("click", prevSlide);
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (reviewsSection) {
        reviewsSection.addEventListener("mouseenter", stopSlider);
        reviewsSection.addEventListener("mouseleave", startSlider);
    }
}

export function setReviews(items) {
    stopSlider();
    reviews = Array.isArray(items) ? items : [];
    currentIndex = 0;
    bindSliderControls();
    renderSlide();
    if (reviews.length > 0) {
        startSlider();
    }
}
