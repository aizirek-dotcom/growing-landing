export function initFAQ() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    for (const questionBtn of faqQuestions) {
        questionBtn.addEventListener("click", () => {
            const currentItem = questionBtn.closest(".faq-item");
            if (!currentItem) return;

            const isAlreadyOpen = currentItem.classList.contains("active");
            const allFaqItems = document.querySelectorAll(".faq-item");

            for (const item of allFaqItems) {
                item.classList.remove("active");
                const btn = item.querySelector(".faq-question");
                const icon = item.querySelector(".faq-question span");
                if (btn) btn.setAttribute("aria-expanded", "false");
                if (icon) icon.textContent = "＋";
            }

            if (!isAlreadyOpen) {
                currentItem.classList.add("active");
                questionBtn.setAttribute("aria-expanded", "true");
                const currentIcon = questionBtn.querySelector("span");
                if (currentIcon) currentIcon.textContent = "−";
            }
        });
    }
}
