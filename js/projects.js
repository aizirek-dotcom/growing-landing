import { readJSON, writeJSON } from "./storage.js";

let projects = [];
let limit = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let onlyFavorites = false;
let favorites = [];
let controlsInitialized = false;

function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

function updateFavoritesCounter() {
    const favCountEl = document.getElementById("favorites-count");
    if (favCountEl) {
        favCountEl.textContent = String(favorites.length);
    }
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    writeJSON("favorites", favorites);
    updateFavoritesCounter();
    updateProjects();
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const isFav = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("fav-btn");
    if (isFav) heart.classList.add("active");
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", isFav ? "Убрать из избранного" : "Добавить в избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.classList.add("project-card-images");

    const body = document.createElement("div");
    body.classList.add("project-card-body");

    const title = document.createElement("h3");
    title.classList.add("project-card-title");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.classList.add("project-card-desc");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.classList.add("project-card-techs");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    const footer = document.createElement("div");
    footer.classList.add("project-card-footer");

    const rating = document.createElement("span");
    rating.classList.add("project-card-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating) + ` (${project.rating}.0)`;

    const year = document.createElement("span");
    year.classList.add("project-card-year");
    year.textContent = String(project.year);

    footer.append(rating, year);
    body.append(title, desc, techList, footer);
    card.append(img, body);
    return card;
}

function renderProjects(items, currentLimit) {
    const list = document.getElementById("projects-list");
    if (!list) return;

    list.replaceChildren();
    items.slice(0, currentLimit).forEach((project) => {
        list.appendChild(createProjectCard(project));
    });
}

function searchProjects(items, searchQuery) {
    const normalized = searchQuery.trim().toLowerCase();
    if (normalized === "") return items;
    return items.filter((project) =>
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
    );
}

function filterProjects(items, selectedCategory) {
    if (selectedCategory === "all") return items;
    return items.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(items, selectedTechnology) {
    if (selectedTechnology === "all") return items;
    return items.filter((project) => project.technologies.includes(selectedTechnology));
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((project) => favorites.includes(project.id))
        : items;
}

function sortProjects(items, currentSort) {
    const copy = [...items];
    switch (currentSort) {
        case "name-asc":
            copy.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            copy.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            copy.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            copy.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }
    return copy;
}

function saveFilters() {
    writeJSON("filters", { category, technology, sortBy });
}

function updateCounter(count) {
    const counter = document.getElementById("count");
    if (!counter) return;
    const shownCount = Math.min(count, limit);
    counter.textContent = `Найдено ${count} из ${projects.length} проектов · Показано ${shownCount}`;
}

function updateEmptyState(items) {
    const emptyState = document.getElementById("empty-state");
    const showMoreBtn = document.getElementById("show-more");
    const isEmpty = projects.length > 0 && items.length === 0;

    if (emptyState) emptyState.classList.toggle("hidden", !isEmpty);
    if (showMoreBtn) showMoreBtn.classList.toggle("hidden", limit >= items.length);
}

export function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

export function initProjectsControls() {
    if (controlsInitialized) return;
    controlsInitialized = true;

    const savedFavs = readJSON("favorites", []);
    favorites = Array.isArray(savedFavs) ? savedFavs : [];

    const savedFilters = readJSON("filters", {});
    if (savedFilters && typeof savedFilters === "object") {
        category = savedFilters.category ?? category;
        technology = savedFilters.technology ?? technology;
        sortBy = savedFilters.sortBy ?? sortBy;
    }

    const categoryButtons = document.querySelectorAll(".category[data-category]");
    const techSelect = document.getElementById("tech");
    const sortSelect = document.getElementById("sort");
    const favoritesFilterBtn = document.getElementById("favorites-filter");
    const showMoreBtn = document.getElementById("show-more");
    const searchInput = document.getElementById("project-search");
    const clearSearchBtn = document.getElementById("search-clear");

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
        btn.addEventListener("click", () => {
            categoryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            category = btn.dataset.category;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    });

    if (techSelect) {
        techSelect.value = technology;
        techSelect.addEventListener("change", () => {
            technology = techSelect.value;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    }

    if (sortSelect) {
        sortSelect.value = sortBy;
        sortSelect.addEventListener("change", () => {
            sortBy = sortSelect.value;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    }

    if (favoritesFilterBtn) {
        favoritesFilterBtn.addEventListener("click", () => {
            onlyFavorites = !onlyFavorites;
            favoritesFilterBtn.classList.toggle("active", onlyFavorites);
            favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
            limit = 4;
            updateProjects();
        });
    }

    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", () => {
            limit += 4;
            updateProjects();
        });
    }

    const delayedUpdate = debounce(updateProjects, 300);
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            query = searchInput.value;
            limit = 4;
            if (query.trim() === "") {
                updateProjects();
            } else {
                delayedUpdate();
            }
        });
    }

    if (clearSearchBtn && searchInput) {
        clearSearchBtn.addEventListener("click", () => {
            searchInput.value = "";
            query = "";
            limit = 4;
            updateProjects();
            searchInput.focus();
        });
    }

    updateFavoritesCounter();
}

export function setProjects(items) {
    projects = Array.isArray(items) ? items : [];
    const statProjects = document.getElementById("stat-projects");
    if (statProjects) {
        statProjects.textContent = String(projects.length);
    }
    updateProjects();
}

