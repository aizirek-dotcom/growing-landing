const developer = {
    name: "Aizirek",
    skills: ["HTML5", "CSS3", "JavaScript", "Git", "Адаптивная вёрстка"],
    monthsLearning: 6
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
