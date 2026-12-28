// ==========================================
// ЧАСТЬ I. ОБЪЕКТ И ТИПЫ ДАННЫХ
// ==========================================
// Задание 2. Создаём объект developer
const developer = {
    name: "Айзирек",
    position: "Начинающий веб-разработчик",
    age: 18,
    projectCount: 3,
    monthsLearning: 6,
    isAvailable: true,
    skills: ["HTML5", "CSS3", "JavaScript", "Git", "Адаптивная вёрстка"],
    services: [
        {
            icon: "◈",
            value: "landing",
            title: "Лендинги",
            description: "Современные одностраничные сайты с понятной структурой."
        },
        {
            icon: "▦",
            value: "responsive",
            title: "Адаптивная вёрстка",
            description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
        },
        {
            icon: "⌘",
            value: "interactive",
            title: "Интерактивность",
            description: "Кнопки, формы и динамические элементы на JavaScript."
        }
    ]
};

console.log(developer.name);
console.log(developer.position);

// Задание 3. Проверяем типы данных
console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

// Задание 4. Добавляем вложенный объект contacts
developer.contacts = {
    email: "ayzirek.study@example.com",
    phone: "+996700000000",
    city: "Бишкек"
};

console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

// Задание 5. Используем квадратные скобки
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

// ==========================================
// ЧАСТЬ II. УПРАВЛЕНИЕ СВОЙСТВАМИ
// ==========================================

// Задание 6. Изменяем свойства
console.log(developer["position"]);

developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log(developer["position"]);
console.log(developer["projectCount"]);
console.log(developer["monthsLearning"]);

// Задание 7. Добавляем свойства
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log(developer.status);
console.log(developer.contacts.telegram);

// Задание 8. Проверяем свойства через in
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

// Задание 9. Сравниваем undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);
console.log("name" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === undefined);
console.log(developer.contacts.telegram === null);

// Задание 10. Удаляем временное свойство
developer.tempNote = "Временная запись";
delete developer.tempNote;

console.log("tempNote" in developer);
console.log(developer.tempNote);

// ==========================================
// ЧАСТЬ III. ИЗМЕНЕНИЕ САЙТА
// ==========================================

// Задание 11. Имя в .hero-kicker
const heroKicker = document.querySelector(".hero-kicker");

if (heroKicker) {
    heroKicker.id = "developer-name";
    heroKicker.textContent = "Привет! Я " + developer.name + " 👋";
}

// Задание 12. Профессия после описания в .hero
const heroCopy = document.querySelector(".hero-copy");
const heroDescription = document.querySelector(".hero-description");
const heroActions = document.querySelector(".hero-actions");

if (heroCopy && heroDescription && heroActions) {
    const pPosition = document.createElement("p");
    pPosition.id = "developer-position";
    pPosition.className = "hero-description";
    pPosition.textContent = developer.position;

    heroCopy.insertBefore(pPosition, heroActions);
}

// Задание 13. Информация о разработчике в .about-panel
const aboutPanel = document.querySelector(".about-panel");

if (aboutPanel) {
    const pName = document.createElement("p");
    pName.textContent = "Имя: " + developer.name;
    aboutPanel.appendChild(pName);

    const pPosition = document.createElement("p");
    pPosition.textContent = "Профессия: " + developer.position;
    aboutPanel.appendChild(pPosition);

    const pAge = document.createElement("p");
    pAge.textContent = "Возраст: " + developer.age;
    aboutPanel.appendChild(pAge);

    const pCity = document.createElement("p");
    pCity.textContent = "Город: " + developer.contacts.city;
    aboutPanel.appendChild(pCity);

    const pEmail = document.createElement("p");
    pEmail.textContent = "Email: " + developer.contacts.email;
    aboutPanel.appendChild(pEmail);

    const pPhone = document.createElement("p");
    pPhone.textContent = "Телефон: " + developer.contacts.phone;
    aboutPanel.appendChild(pPhone);
}

// Задание 14. Статистика
const statProjects = document.querySelector("#stat-projects");
const statExperience = document.querySelector("#stat-experience");

if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

// Задание 15. Статус вверху страницы и в .about-panel
const availabilityLabel = document.querySelector("#availability-label");

if (developer.isAvailable === true) {
    if (availabilityLabel) {
        availabilityLabel.textContent = "Открыт к новым проектам";
    }

    if (aboutPanel) {
        const pAvailability = document.createElement("p");
        pAvailability.id = "developer-availability";
        pAvailability.textContent = "Открыт к новым проектам";
        aboutPanel.appendChild(pAvailability);
    }
} else {
    if (availabilityLabel) {
        availabilityLabel.textContent = "Сейчас не принимаю проекты";
    }

    if (aboutPanel) {
        const pAvailability = document.createElement("p");
        pAvailability.id = "developer-availability";
        pAvailability.textContent = "Сейчас не принимаю проекты";
        aboutPanel.appendChild(pAvailability);
    }
}

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №10. ФУНКЦИИ В JAVASCRIPT
// ==========================================

// 01. Function Declaration: sayHello()
function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();
sayHello();

// 02. Параметр и аргумент: greet(name)
function greet(name) {
    console.log(`Привет, ${name}  !`);
}

greet("Айбек");
greet("Алина");

// 03. Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total); // 1500

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// 05. console.log() против return
function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

const a = printNumber();
const b = returnNumber();
console.log(a); // undefined
console.log(b); // 10

// 06. Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}

console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: локальная переменная недоступна снаружи

// 07. Function Expression: getProjectCount
const getProjectCount = function() {
    return developer.projectCount;
};

console.log(getProjectCount());

// 08. Arrow Function: getExperience
const getExperience = () => developer.monthsLearning;

console.log(getExperience());

// 09. Сравнение трёх способов
// Function Declaration можно вызвать до строки объявления благодаря hoisting (поднятию).
// Функции, записанные в const (Function Expression и Arrow Function), нельзя вызвать до инициализации — возникнет ReferenceError.
console.log(first());

function first() {
    return "JavaScript";
}

const second = function() {
    return "JavaScript";
};

const third = () => "JavaScript";

console.log(first(), second(), third());

// 10. showSkills(skills): массив как аргумент
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}

showSkills(developer.skills);

// 11. createSkillTag(skill): один HTML-элемент
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-pill");
    tag.textContent = skill;
    return tag;
}

// 12. renderSkills(skills): вывод навыков
function renderSkills(skills) {
    const skillsContainer = document.querySelector("#skills-list");
    if (!skillsContainer) return;

    skillsContainer.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const skillElement = createSkillTag(skills[i]);
        skillsContainer.appendChild(skillElement);
    }
}

// 13. createServiceCard(service, index)
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";
    //13 лб
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("service-order");
    orderBtn.dataset.service = service.value;
    orderBtn.textContent = "Заказать";
    orderBtn.addEventListener("click", () => orderService(orderBtn.dataset.service));

    card.appendChild(orderBtn);
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(arrow);

    return card;
}

// 14. renderServices(services): список карточек
function renderServices(services) {
    const servicesContainer = document.querySelector("#services-list");
    if (!servicesContainer) return;

    servicesContainer.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        servicesContainer.appendChild(card);
    }
}

// 15. Добавляем услугу и проверяем проект
if (developer.services.length === 3) {
    developer.services.push({
        icon: "✦",
        value: "webapp",
        title: "Веб-приложения",
        description: "Создание интерактивных веб-приложений и сервисов на JavaScript."
    });
}

// Первичная отрисовка навыков и 4 карточек услуг
renderSkills(developer.skills);
renderServices(developer.services);

// Проверка обновления title первой услуги и повторного рендеринга без дубликатов
developer.services[0].title = "Современные лендинги";
renderServices(developer.services);


// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №11. СОБЫТИЯ И ИНТЕРАКТИВНОСТЬ
// ==========================================

// Задание 01. Проверка подключения скрипта
console.log("Лабораторная работа №11 подключена!");

// ------------------------------------------
// КОМПОНЕНТ 1: ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ (ЛР №14, Задание 03 измененное )
// ------------------------------------------
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    if (themeBtn) {
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(dark));
    }
}

applyTheme(localStorage.getItem("theme") === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}


// ------------------------------------------
// КОМПОНЕНТ 2: FAQ-АККОРДЕОН (Задания 06–10)
// ------------------------------------------

// Задание 06. Исследуем FAQ
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Количество вопросов FAQ:", faqQuestions.length);

for (const questionBtn of faqQuestions) {
    console.log("Вопрос:", questionBtn.textContent.trim());
}

// Задания 08, 09, 10. Открытие/закрытие, режим «только один открытый», значки и aria-expanded
for (const questionBtn of faqQuestions) {
    questionBtn.addEventListener("click", () => {
        const currentItem = questionBtn.closest(".faq-item");
        if (!currentItem) return;

        const isAlreadyOpen = currentItem.classList.contains("active");

        // Задание 09. Закрываем все пункты перед открытием нового
        const allFaqItems = document.querySelectorAll(".faq-item");
        for (const item of allFaqItems) {
            item.classList.remove("active");
            const btn = item.querySelector(".faq-question");
            const icon = item.querySelector(".faq-question span");
            if (btn) btn.setAttribute("aria-expanded", "false");
            if (icon) icon.textContent = "＋";
        }

        // Если текущий пункт был закрыт — открываем его (если был открыт — он останется закрытым)
        if (!isAlreadyOpen) {
            currentItem.classList.add("active");
            questionBtn.setAttribute("aria-expanded", "true");
            const currentIcon = questionBtn.querySelector("span");
            if (currentIcon) currentIcon.textContent = "−";
        }
    });
}

// ------------------------------------------
// КОМПОНЕНТ 3: СЛАЙДЕР ОТЗЫВОВ (Задания 11–15)
// ------------------------------------------

// Задание 11. Массив из трёх учебных отзывов
const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        initials: "АМ",
        rating: 5
    },
    {
        text: "«Очень понравилась чистая структура кода и плавная смена светлой и тёмной темы.»",
        author: "Бекзат К.",
        role: "Учебный отзыв (вымышленный)",
        initials: "БК",
        rating: 4
    },
    {
        text: "«Отличное развитие проекта от простой вёрстки до интерактивного портфолио на JavaScript.»",
        author: "Данияр Т.",
        role: "Учебный отзыв (вымышленный)",
        initials: "ДТ",
        rating: 5
    }
];

let currentIndex = 0;
console.log("Первый отзыв:", reviews[currentIndex]);

// Задание 12. Функция renderSlide() без innerHTML
function renderSlide() {
    const starsEl = document.querySelector(".review-stars");
    const textEl = document.querySelector("#review-text");
    const authorEl = document.querySelector("#review-author");
    const roleEl = document.querySelector("#review-role");
    const avatarEl = document.querySelector(".review-avatar");
    const counterEl = document.querySelector("#review-counter");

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

// Задание 13. Переключение вперёд по кругу
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// Задание 14. Переключение назад по кругу
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// Задание 15. Подключение кнопок и первичная отрисовка


// Задания 09–10 (ЛР №14). Автоматический слайдер, управление таймером и кнопки
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");
const reviewsSection = document.querySelector("#reviews");
let sliderIntervalId = null;

function startSlider() {
    if (sliderIntervalId !== null) return;
    sliderIntervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(sliderIntervalId);
    sliderIntervalId = null;
}

if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide);
}
if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide);
}

if (reviewsSection) {
    reviewsSection.addEventListener("mouseenter", stopSlider);
    reviewsSection.addEventListener("mouseleave", startSlider);
}

renderSlide();
startSlider();




// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №12. МЕТОДЫ МАССИВОВ И ПОРТФОЛИО
// ==========================================

// Задание 01. Массив проектов (12 объектов: 4 landing, 4 shop, 4 app)
// React включён только в категории shop и app, чтобы в landing + React проверить Empty State
const projects = [
    {
        id: 1,
        title: "Growing Landing",
        description: "Персональный сайт-портфолио с тёмной темой, аккордеоном и динамическими карточками.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-1.png"
    },
    {
        id: 2,
        title: "Coffee House",
        description: "Атмосферный одностраничный сайт кофейни с меню, акциями и картой проезда.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/project-2.jpg"
    },
    {
        id: 3,
        title: "Nomad Travel",
        description: "Промо-страница авторских туров по Кыргызстану с галереей маршрутов.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "images/project-3.png"
    },
    {
        id: 4,
        title: "Design Conf",
        description: "Лендинг ежегодной конференции по веб-дизайну и фронтенд-разработке.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/project-4.jpg"
    },
    {
        id: 5,
        title: "TechStore",
        description: "Интернет-магазин гаджетов с выбором характеристик и расчётом стоимости заказа.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-5.png"
    },
    {
        id: 6,
        title: "Flora Market",
        description: "Онлайн-витрина комнатных растений с карточками ухода и фильтром по размеру.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-6.jpg"
    },
    {
        id: 7,
        title: "BookShelf Shop",
        description: "Книжный интернет-магазин с подборками новинок и рейтингом читателей.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2024,
        image: "images/project-7.webp"
    },
    {
        id: 8,
        title: "Minimal Wear",
        description: "Каталог базовой одежды с адаптивной сеткой товаров и просмотром размеров.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/project-8.jpg"
    },
    {
        id: 9,
        title: "TaskFlow App",
        description: "Веб-приложение для планирования учебных задач и отслеживания прогресса по дням.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-9.png"
    },
    {
        id: 10,
        title: "Budget Tracker",
        description: "Калькулятор личных доходов и расходов с наглядной статистикой по категориям.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-10.png"
    },
    {
        id: 11,
        title: "Weather Pulse",
        description: "Интерактивный виджет прогноза погоды с переключением городов и единиц измерения.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/project-11.jpg"
    },
    {
        id: 12,
        title: "Quiz Master",
        description: "Тренажёр для самопроверки знаний по основам HTML, CSS и JavaScript.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project-12.jpg"
    }
];

console.log("Всего проектов в массиве:", projects.length);

// Задание 04. Названия проектов через map()
const projectTitles = projects.map((project) => project.title);
console.log("Названия всех проектов:", projectTitles);

// Задание 05. Поиск проекта по ID через find()
const existingProject = projects.find((project) => project.id === 5);
if (existingProject) {
    console.log("Найден проект с ID 5:", existingProject.title);
} else {
    console.log("Проект с ID 5 не найден");
}

const missingProject = projects.find((project) => project.id === 999);
if (missingProject) {
    console.log("Найден проект с ID 999:", missingProject.title);
} else {
    // Если сразу написать missingProject.title без проверки, возникнет TypeError,
    // так как find() возвращает undefined при отсутствии совпадений.
    console.log("Проект с ID 999 не найден:", missingProject);
}

// Задание 06. Проверка наличия технологии через some() и includes()
const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasPythonProject = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Python:", hasPythonProject);


// Задание 07. Создание DOM-карточки проекта без innerHTML
// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №14: JSON, STORAGE, ИЗБРАННОЕ И DEBOUNCE
// ==========================================

// Задание 01. Проверка JSON.stringify() и JSON.parse()
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("ЛР №14 — Тип JSON:", typeof jsonProjects, "Количество проектов:", restoredProjects.length);

// Состояние портфолио
let limit = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let onlyFavorites = false;

// Загрузка избранного из LocalStorage (Задание 07)
let favorites = [];
try {
    favorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");
    if (!Array.isArray(favorites)) favorites = [];
} catch {
    favorites = [];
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
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

// Задание 07. Создание DOM-карточки проекта без innerHTML + кнопка избранного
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

    footer.appendChild(rating);
    footer.appendChild(year);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(footer);

    card.appendChild(img);
    card.appendChild(body);

    return card;
}

function renderProjects(items, currentLimit = 4) {
    const list = document.getElementById("projects-list");
    if (!list) return;

    list.textContent = "";

    const visibleProjects = items.slice(0, currentLimit);
    visibleProjects.forEach((project) => {
        const card = createProjectCard(project);
        list.appendChild(card);
    });
}

function searchProjects(items, searchQuery = "") {
    const normalized = searchQuery.trim().toLowerCase();
    if (normalized === "") return items;
    return items.filter((project) =>
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
    );
}

function filterProjects(items, selectedCategory = "all") {
    if (selectedCategory === "all") return items;
    return items.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(items, selectedTechnology = "all") {
    if (selectedTechnology === "all") return items;
    return items.filter((project) => project.technologies.includes(selectedTechnology));
}

// Задание 08. Фильтрация только избранных
function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((project) => favorites.includes(project.id))
        : items;
}

function sortProjects(items, currentSort = "default") {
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

function updateCounter(count) {
    const counter = document.getElementById("count");
    if (!counter) return;

    const shownCount = Math.min(count, limit);
    counter.textContent = `Найдено ${count} из ${projects.length} проектов · Показано ${shownCount}`;
}

function showMore() {
    limit += 4;
    updateProjects();
}

function updateEmptyState(items) {
    const emptyState = document.getElementById("empty-state");
    const showMoreBtn = document.getElementById("show-more");

    const isEmpty = items.length === 0;

    if (emptyState) {
        emptyState.classList.toggle("hidden", !isEmpty);
    }

    if (showMoreBtn) {
        showMoreBtn.classList.toggle("hidden", limit >= items.length);
    }
}

// Единый конвейер обновления списка проектов
function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// Задание 04. Сохранение и восстановление фильтров в LocalStorage
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

const categoryButtons = document.querySelectorAll(".category[data-category]");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const favoritesFilterBtn = document.getElementById("favorites-filter");

try {
    const savedFilters = JSON.parse(localStorage.getItem("filters") ?? "{}");
    category = savedFilters.category ?? category;
    technology = savedFilters.technology ?? technology;
    sortBy = savedFilters.sortBy ?? sortBy;
} catch {
    // Используем значения по умолчанию
}

// Синхронизируем интерфейс с восстановленным State
categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
});
if (techSelect) techSelect.value = technology;
if (sortSelect) sortSelect.value = sortBy;

categoryButtons.forEach((btn) => {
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
    techSelect.addEventListener("change", () => {
        technology = techSelect.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });
}

if (sortSelect) {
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

const showMoreBtn = document.getElementById("show-more");
if (showMoreBtn) {
    showMoreBtn.addEventListener("click", showMore);
}

// Задание 11. Универсальный Debounce (300 мс) для поиска
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("search-clear");
const delayedUpdate = debounce(updateProjects, 300);

if (searchInput) {
    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        if (query.trim() === "") {
            updateProjects(); // при очистке обновляем сразу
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
updateProjects();

// Задание 06. SessionStorage — счётчик загрузок страницы в текущей вкладке
const sessionVisitsEl = document.getElementById("session-visits");
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = String(visits);
}
console.log("Просмотров страницы в текущей сессии (SessionStorage):", visits);

// ==========================================
// ЛАБОРАТОРНАЯ РАБОТА №13. ФОРМА, ВАЛИДАЦИЯ, МАСКА
// ==========================================

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCount = document.querySelector("#message-count");
const agreeInput = document.querySelector("#contact-agree");
const agreeError = document.querySelector("#agree-error");
const formFeedback = document.querySelector("#form-feedback");

// Регулярные выражения (из теории)
const nameRe = /^[\p{L}]+(?:[ '’-][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Показ результата проверки: true, если ошибок нет
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Сброс стилей и текста ошибки поля
function clearResult(input, error) {
    error.textContent = "";
    input.classList.remove("invalid", "valid");
    input.removeAttribute("aria-invalid");
}

// Задание 08. Имя
function validateName() {
    const value = nameInput.value.trim();
    let message = "";

    if (value === "") {
        message = "Введите имя";
    } else if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Имя может содержать только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

// Задание 09. Email
function validateEmail() {
    const value = emailInput.value.trim();
    let message = "";

    if (value === "") {
        message = "Введите email";
    } else if (!emailRe.test(value)) {
        message = "Введите корректный email";
    }
    return showResult(emailInput, emailError, message);
}

// Задание 10. Телефон
function validatePhone() {
    const raw = phoneInput.value.trim();
    const phone = raw.replace(/[\s()-]/g, "");
    let message = "";

    if (raw === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 и 9 цифр";
    }
    return showResult(phoneInput, phoneError, message);
}

// Задание 12. Услуга, сообщение, согласие
function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : "";
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";

    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение не должно превышать 500 символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreeInput.checked ? "" : "Необходимо согласие";
    return showResult(agreeInput, agreeError, message);
}

// Задание 11 (ЛР №13). Маска телефона: +996 (700) 123-456
function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    if (digits.startsWith("0")) digits = digits.slice(1);
    digits = digits.slice(0, 9);

    if (digits === "") return "";

    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

// Задание 05 (ЛР №14). Сохранение и восстановление черновика всей формы
const DRAFT_KEY = "draft";

function updateMessageCounter() {
    if (messageCount && messageInput) {
        messageCount.textContent = String(messageInput.value.length);
    }
}

function saveDraft() {
    const draft = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        service: serviceSelect.value,
        message: messageInput.value,
        agree: agreeInput.checked
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

function loadDraft() {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) {
        updateMessageCounter();
        return;
    }

    try {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
            if (typeof saved.name === "string") nameInput.value = saved.name;
            if (typeof saved.email === "string") emailInput.value = saved.email;
            if (typeof saved.phone === "string") phoneInput.value = formatPhone(saved.phone);
            if (typeof saved.service === "string") serviceSelect.value = saved.service;
            if (typeof saved.message === "string") messageInput.value = saved.message;
            if (typeof saved.agree === "boolean") agreeInput.checked = saved.agree;
        }
    } catch {
        // Совместимость, если в localStorage остался старый текстовый черновик
        messageInput.value = raw;
    }

    updateMessageCounter();
}

loadDraft();

contactForm.addEventListener("input", () => {
    updateMessageCounter();
    saveDraft();
});

contactForm.addEventListener("change", saveDraft);


// Сброс всех стилей и ошибок формы
function clearValidation() {
    clearResult(nameInput, nameError);
    clearResult(emailInput, emailError);
    clearResult(phoneInput, phoneError);
    clearResult(serviceSelect, serviceError);
    clearResult(messageInput, messageError);
    clearResult(agreeInput, agreeError);
}

// Задание 14 (ЛР №14). Управление состояниями интерфейса: Loading, Success, Error
const formStatus = document.querySelector("#form-status");
const statusSpinner = formStatus ? formStatus.querySelector(".spinner") : null;
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    if (!formStatus || !statusText || !sendBtn) return;
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    if (statusSpinner) {
        statusSpinner.hidden = type !== "loading";
    }
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

contactForm.addEventListener("input", () => {
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
});

// Задание 12 (ЛР №14). Создание Promise для имитации отправки формы
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята! Мы свяжемся с вами в ближайшее время.");
            } else {
                reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }
        }, 1500);
    });
}

// Проверка Promise через then / catch / finally (для демонстрации в консоли по Заданию 12)
sendForm(true)
    .then((res) => console.log("Тест Promise (успех):", res))
    .catch((err) => console.error("Тест Promise (ошибка):", err.message))
    .finally(() => console.log("Тест Promise завершён"));

// Задание 13 (ЛР №14). Асинхронная обработка отправки формы
let sending = false;

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;

    const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
    ];

    if (!checks.every(Boolean)) {
        formFeedback.textContent = "Исправьте ошибки в форме.";
        formFeedback.className = "form-feedback error";
        const firstInvalid = contactForm.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Отправляемые данные формы:", data);

    sending = true;
    setState("loading", "Отправляем заявку...");

         try {
        const result = await sendForm(Math.random() > 0.3);
        saveDraft();
        updateMessageCounter();
        setState("success", `${result} (${data.name})`);
    } catch (err) {
        setState("error", err.message);
    } finally {
        sending = false;
        if (sendBtn) sendBtn.disabled = false;
    }
});

// Связь карточек услуг с формой (из ЛР №13 + сохранение всей формы в черновик)
function orderService(serviceValue) {
    serviceSelect.value = serviceValue;
    if (serviceSelect.value !== serviceValue) return;

    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    messageInput.value = `Здравствуйте! Хочу заказать: ${serviceName}.`;
    updateMessageCounter();
    saveDraft();

    clearResult(serviceSelect, serviceError);
    clearResult(messageInput, messageError);

    contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.focus({ preventScroll: true });
}

