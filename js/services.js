import { orderService } from "./form.js";

let services = [];

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("service-order");
    orderBtn.dataset.service = service.value;
    orderBtn.textContent = "Заказать";
    orderBtn.addEventListener("click", () => orderService(orderBtn.dataset.service));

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

    card.append(orderBtn, icon, number, title, desc, arrow);
    return card;
}

export function renderServices() {
    const container = document.querySelector("#services-list");
    if (!container) return;

    container.replaceChildren();
    services.forEach((service, index) => {
        container.appendChild(createServiceCard(service, index));
    });
}

export function setServices(items) {
    services = Array.isArray(items) ? items : [];
    renderServices();
}
