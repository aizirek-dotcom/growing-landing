const developer = {
    name: "Айзирек",
    profession: "JavaScript Developer",
    age: 18,
    city: "Бишкек",
    email: "ayzirek.study@example.com",
    phone: "+996700000000",
    availability: "Открыт к новым проектам",
    skills: ["HTML5", "CSS3", "JavaScript", "Git", "Адаптивная вёрстка"],
    monthsLearning: 4
};

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-pill");
    tag.textContent = skill;
    return tag;
}

export function initAbout() {
    const skillsContainer = document.querySelector("#skills-list");
    if (skillsContainer) {
        skillsContainer.replaceChildren();
        developer.skills.forEach((skill) => {
            skillsContainer.appendChild(createSkillTag(skill));
        });
    }

    const aboutPanel = document.querySelector(".about-panel");
    if (aboutPanel) {
        const oldDetails = aboutPanel.querySelector("#developer-details");
        if (oldDetails) oldDetails.remove();

        const details = document.createElement("div");
        details.id = "developer-details";
        details.className = "developer-details";

        const lines = [
            `Имя: ${developer.name}`,
            `Профессия: ${developer.profession}`,
            `Возраст: ${developer.age}`,
            `Город: ${developer.city}`,
            `Email: ${developer.email}`,
            `Телефон: ${developer.phone}`,
            developer.availability
        ];

        lines.forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            details.appendChild(p);
        });

        aboutPanel.appendChild(details);
    }

    const availabilityLabel = document.querySelector("#availability-label");
    if (availabilityLabel) {
        availabilityLabel.textContent = developer.availability;
    }

    const statExperience = document.getElementById("stat-experience");
    if (statExperience) {
        statExperience.textContent = String(developer.monthsLearning);
    }

    const statSkills = document.getElementById("stat-skills");
    if (statSkills) {
        statSkills.textContent = String(developer.skills.length);
    }
}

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
