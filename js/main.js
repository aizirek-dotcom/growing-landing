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
