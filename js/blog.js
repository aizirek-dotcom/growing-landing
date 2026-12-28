import { requestJSON } from "./api.js";

const API_HOST = "jsonplaceholder" + ".typicode.com";
const BASE_URL = "https://" + API_HOST;
const PAGE_SIZE = 6;

let posts = [];
let users = [];
let limit = PAGE_SIZE;
let query = "";
let authorId = "all";
let loadingBlog = false;
let controlsBound = false;

function filterPosts(items, searchQuery, selectedAuthor) {
    const normalized = searchQuery.trim().toLowerCase();
    return items.filter((post) =>
        post.title.toLowerCase().includes(normalized) &&
        (selectedAuthor === "all" || post.userId === Number(selectedAuthor))
    );
}

async function loadComments(postId) {
    return requestJSON(`${BASE_URL}/posts/${postId}/comments`);
}

function fillAuthorsSelect(authorSelect) {
    if (!authorSelect) return;
    authorSelect.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Все авторы";
    authorSelect.appendChild(allOption);

    users.forEach((user) => {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;
        authorSelect.appendChild(option);
    });
    authorSelect.value = authorId;
}

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.className = "blog-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const name = document.createElement("p");
    name.className = "blog-author-name";
    name.textContent = author?.name ?? "Неизвестный автор";

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "button button-outline blog-comments-btn";
    readBtn.textContent = "Читать подробнее";

    const commentsWrap = document.createElement("div");
    commentsWrap.className = "blog-comments";
    commentsWrap.hidden = true;

    const commentsStatus = document.createElement("p");
    commentsStatus.className = "section-status";
    commentsStatus.hidden = true;

    const commentsRetry = document.createElement("button");
    commentsRetry.type = "button";
    commentsRetry.className = "button button-outline";
    commentsRetry.textContent = "Повторить";
    commentsRetry.hidden = true;

    const commentsList = document.createElement("div");
    commentsList.className = "blog-comments-list";

    commentsWrap.append(commentsStatus, commentsRetry, commentsList);

    let commentsLoading = false;
    let commentsLoaded = false;

    async function fetchCardComments() {
        if (commentsLoading) return;
        commentsLoading = true;
        commentsRetry.hidden = true;
        commentsStatus.hidden = false;
        commentsStatus.className = "section-status loading";
        commentsStatus.textContent = "Загрузка комментариев...";
        commentsList.replaceChildren();

        try {
            const comments = await loadComments(post.id);
            commentsLoaded = true;
            if (comments.length === 0) {
                commentsStatus.className = "section-status empty";
                commentsStatus.textContent = "Комментариев пока нет.";
                return;
            }
            commentsStatus.hidden = true;
            comments.forEach((comment) => {
                const item = document.createElement("div");
                item.className = "blog-comment-item";

                const cName = document.createElement("strong");
                cName.textContent = comment.name;

                const cBody = document.createElement("p");
                cBody.textContent = comment.body;

                item.append(cName, cBody);
                commentsList.appendChild(item);
            });
        } catch (err) {
            commentsStatus.className = "section-status error";
            commentsStatus.textContent = "Ошибка комментариев: " + err.message;
            commentsRetry.hidden = false;
        } finally {
            commentsLoading = false;
        }
    }

    commentsRetry.addEventListener("click", fetchCardComments);

    readBtn.addEventListener("click", () => {
        if (commentsLoading) return;
        const shouldOpen = commentsWrap.hidden;
        commentsWrap.hidden = !shouldOpen;
        readBtn.textContent = shouldOpen ? "Скрыть комментарии" : "Читать подробнее";
        if (shouldOpen && !commentsLoaded) {
            fetchCardComments();
        }
    });

    card.append(title, body, name, readBtn, commentsWrap);
    return card;
}

function renderBlog() {
    const list = document.getElementById("blog-list");
    const status = document.getElementById("blog-status");
    const moreBtn = document.getElementById("blog-more");
    if (!list) return;

    const filtered = filterPosts(posts, query, authorId);
    list.replaceChildren();

    if (filtered.length === 0) {
        list.hidden = true;
        if (status) {
            status.hidden = false;
            status.className = "section-status empty";
            status.textContent = "Публикации не найдены.";
        }
        if (moreBtn) moreBtn.hidden = true;
        return;
    }

    if (status) status.hidden = true;
    list.hidden = false;

    filtered.slice(0, limit).forEach((post) => {
        const author = users.find((user) => user.id === post.userId);
        list.appendChild(createBlogCard(post, author));
    });

    if (moreBtn) {
        moreBtn.hidden = limit >= filtered.length;
    }
}

function bindBlogControls() {
    if (controlsBound) return;
    controlsBound = true;

    const searchInput = document.getElementById("blog-search");
    const authorSelect = document.getElementById("blog-author");
    const moreBtn = document.getElementById("blog-more");
    const retryBtn = document.getElementById("blog-retry");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            query = searchInput.value;
            limit = PAGE_SIZE;
            renderBlog();
        });
    }

    if (authorSelect) {
        authorSelect.addEventListener("change", () => {
            authorId = authorSelect.value;
            limit = PAGE_SIZE;
            renderBlog();
        });
    }

    if (moreBtn) {
        moreBtn.addEventListener("click", () => {
            limit += PAGE_SIZE;
            renderBlog();
        });
    }

    if (retryBtn) {
        retryBtn.addEventListener("click", loadBlog);
    }
}

export async function loadBlog() {
    bindBlogControls();
    if (loadingBlog) return;
    loadingBlog = true;

    const status = document.getElementById("blog-status");
    const retryBtn = document.getElementById("blog-retry");
    const list = document.getElementById("blog-list");
    const moreBtn = document.getElementById("blog-more");
    const authorSelect = document.getElementById("blog-author");

    if (status) {
        status.hidden = false;
        status.className = "section-status loading";
        status.textContent = "Загрузка публикаций...";
    }
    if (retryBtn) {
        retryBtn.hidden = true;
        retryBtn.disabled = true;
    }
    if (list) list.hidden = true;
    if (moreBtn) moreBtn.hidden = true;

    try {
        const [loadedPosts, loadedUsers] = await Promise.all([
            requestJSON(`${BASE_URL}/posts`),
            requestJSON(`${BASE_URL}/users`)
        ]);
        posts = Array.isArray(loadedPosts) ? loadedPosts : [];
        users = Array.isArray(loadedUsers) ? loadedUsers : [];
        fillAuthorsSelect(authorSelect);
        renderBlog();
    } catch (err) {
        if (status) {
            status.hidden = false;
            status.className = "section-status error";
            status.textContent = "Ошибка загрузки Blog: " + err.message;
        }
        if (retryBtn) retryBtn.hidden = false;
    } finally {
        loadingBlog = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}

