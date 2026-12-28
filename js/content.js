import { loadJSON } from "./api.js";
import { setServices } from "./services.js";
import { setProjects } from "./projects.js";
import { setReviews } from "./reviews.js";

let loading = false;
let retryBound = false;

function getSections() {
    return [
        {
            status: document.getElementById("services-status"),
            retry: document.getElementById("services-retry"),
            container: document.getElementById("services-list"),
            emptyText: "Услуги пока не добавлены."
        },
        {
            status: document.getElementById("projects-status"),
            retry: document.getElementById("projects-retry"),
            container: document.getElementById("projects-list"),
            emptyText: "Проекты пока не добавлены."
        },
        {
            status: document.getElementById("reviews-status"),
            retry: document.getElementById("reviews-retry"),
            container: document.getElementById("review-card"),
            emptyText: "Отзывов пока нет."
        }
    ];
}

function showSectionState(section, state, message = "") {
    if (section.status) {
        section.status.classList.remove("loading", "error", "empty");
        if (state === "success") {
            section.status.hidden = true;
            section.status.textContent = "";
        } else {
            section.status.hidden = false;
            section.status.classList.add(state);
            section.status.textContent = message;
        }
    }

    if (section.container) {
        section.container.hidden = state !== "success";
    }

    if (section.retry) {
        section.retry.hidden = state !== "error";
        section.retry.disabled = state === "loading";
    }
}

function bindRetryButtons() {
    if (retryBound) return;
    retryBound = true;
    for (const section of getSections()) {
        if (section.retry) {
            section.retry.addEventListener("click", reload);
        }
    }
}

async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

export async function reload() {
    bindRetryButtons();
    if (loading) return;
    loading = true;

    const [servicesSection, projectsSection, reviewsSection] = getSections();
    [servicesSection, projectsSection, reviewsSection].forEach((section) => {
        showSectionState(section, "loading", "Загрузка...");
    });

    try {
        const [projects, services, reviews] = await loadContent();

        setServices(services);
        setProjects(projects);
        setReviews(reviews);

        showSectionState(
            servicesSection,
            services.length === 0 ? "empty" : "success",
            servicesSection.emptyText
        );
        showSectionState(
            projectsSection,
            projects.length === 0 ? "empty" : "success",
            projectsSection.emptyText
        );
        showSectionState(
            reviewsSection,
            reviews.length === 0 ? "empty" : "success",
            reviewsSection.emptyText
        );
    } catch (err) {
        const errorText = "Ошибка загрузки данных: " + err.message;
        [servicesSection, projectsSection, reviewsSection].forEach((section) => {
            showSectionState(section, "error", errorText);
        });
    } finally {
        loading = false;
        getSections().forEach((section) => {
            if (section.retry) section.retry.disabled = false;
        });
    }
}
