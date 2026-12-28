import { initAbout } from "./about.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProjectsControls } from "./projects.js";
import { incrementSessionVisits } from "./storage.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

async function init() {
    incrementSessionVisits();
    initAbout();
    initTheme();
    initFAQ();
    initForm();
    initProjectsControls();
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
const visitorInput = document.querySelector("#visitor-name");
const greetBtn = document.querySelector("#greet-button");
const greetingMsg = document.querySelector("#greeting-message");

if (visitorInput && greetBtn && greetingMsg) {
    visitorInput.disabled = false;
    greetBtn.disabled = false;

    const handleGreet = () => {
        const name = visitorInput.value.trim();
        greetingMsg.textContent = name
            ? `Привет, ${name}! 👋`
            : "Привет, будущий разработчик! 👋";
        if (!name) visitorInput.focus();
    };

    greetBtn.addEventListener("click", handleGreet);
    visitorInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") handleGreet();
    });
}
