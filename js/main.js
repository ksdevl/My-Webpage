

import { fetchGithubRepos } from "./github.js";

/* =====================================
   1. DOM Elements
===================================== */

// Navigation
const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Theme
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

// Scroll
const scrollTopButton = document.querySelector("#scroll-top");

// Projects
const projectsGrid = document.querySelector("#projects-grid");
const projectStatus = document.querySelector("#project-status");
const projectFilters = document.querySelector("#project-filters");
const retryButton = document.querySelector("#retry-button");

// Contact
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Footer
const currentYear = document.querySelector("#current-year");

// Typing
const typingElement = document.querySelector("#typing-text");


/* =====================================
   2. Footer Year
===================================== */

currentYear.textContent = new Date().getFullYear();


/* =====================================
   3. Hamburger Menu
===================================== */

const closeMenu = () => {

    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "메뉴 열기");

};

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});

navLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

});


/* =====================================
   4. Theme Management
===================================== */


const STORAGE_KEY = "portfolio-theme";

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const savedTheme = localStorage.getItem(STORAGE_KEY);

let currentTheme =
    savedTheme ||
    (systemTheme.matches ? "dark" : "light");

const applyTheme = (theme, save = true) => {

    currentTheme = theme;

    document.documentElement.dataset.theme = theme;

    themeIcon.textContent =
        theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "라이트 모드 전환"
            : "다크 모드 전환"
    );

    if (save) {
        localStorage.setItem(STORAGE_KEY, theme);
    }

};

// 처음에는 시스템 설정을 적용하되,
// 사용자가 직접 선택한 설정이 있을 때만 저장
applyTheme(currentTheme, Boolean(savedTheme));

themeToggle.addEventListener("click", () => {

    const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme, true);

});

// 시스템 설정이 변경되면 자동 적용
systemTheme.addEventListener("change", (event) => {

    if (localStorage.getItem(STORAGE_KEY)) {
        return;
    }

    applyTheme(
        event.matches ? "dark" : "light",
        false
    );

});



/* =====================================
   5. Scroll Events
===================================== */

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    header.classList.toggle(
        "scrolled",
        scrollPosition >= 60
    );

    scrollTopButton.classList.toggle(
        "visible",
        scrollPosition >= 300
    );

});

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   6. Scroll Animation
===================================== */

const observer = new IntersectionObserver(
    (entries, observerInstance) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observerInstance.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.2
    }
);

const observeElement = (element) => {

    element.classList.add("reveal");

    observer.observe(element);

};

document.querySelectorAll(
    ".section-title, .about-content, .skill-card, .contact-form"
).forEach(observeElement);


/* =====================================
   7. Project State
===================================== */

let repositories = [];

let projectState = {
    status: "idle",
    language: "all",
    error: null
};

const setProjectState = (nextState) => {

    projectState = {
        ...projectState,
        ...nextState
    };

    renderProjects();

};


/* =====================================
   8. Project Card
===================================== */

const createProjectCard = (repo) => {

    const {
        name,
        description,
        language,
        stargazers_count,
        forks_count,
        html_url
    } = repo;

    const card = document.createElement("article");

    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = name;

    const detail = document.createElement("p");

    detail.textContent =
        description || "프로젝트 설명이 없습니다.";

    const meta = document.createElement("div");

    meta.className = "project-meta";

    const languageInfo = document.createElement("span");

    languageInfo.textContent =
        `Language: ${language || "Unknown"}`;

    const starInfo = document.createElement("span");

    starInfo.textContent =
        `⭐ ${stargazers_count}`;

    const forkInfo = document.createElement("span");

    forkInfo.textContent =
        `Forks: ${forks_count}`;

    const link = document.createElement("a");

    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "project-link";
    link.textContent = "View Repository →";

    meta.append(
        languageInfo,
        starInfo,
        forkInfo
    );

    card.append(
        title,
        detail,
        meta,
        link
    );

    return card;

};


/* =====================================
   9. Project Rendering
===================================== */

const renderProjects = () => {

    projectsGrid.replaceChildren();

    retryButton.hidden = true;

    if (projectState.status === "loading") {

        projectStatus.textContent =
            "⏳ 프로젝트를 불러오는 중입니다...";

        return;

    }

    if (projectState.status === "error") {

        projectStatus.textContent =
            "프로젝트를 불러올 수 없습니다.";

        retryButton.hidden = false;

        return;

    }

    if (projectState.status === "empty") {

        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";

        return;

    }

    if (projectState.status === "idle") {

        projectStatus.textContent =
            "프로젝트를 불러올 준비가 되었습니다.";

        return;

    }

    const filteredRepos = repositories.filter(repo => {

        if (projectState.language === "all") {
            return true;
        }

        return repo.language === projectState.language;

    });

    if (filteredRepos.length === 0) {

        projectStatus.textContent =
            "선택한 언어의 프로젝트가 없습니다.";

        return;

    }

    projectStatus.textContent = "";

    const cards = filteredRepos.map(createProjectCard);

    projectsGrid.append(...cards);

    cards.forEach(observeElement);

};


/* =====================================
   10. Project Language Filters
===================================== */

const renderFilters = () => {

    const languages = [
        ...new Set(
            repositories
                .map(repo => repo.language)
                .filter(Boolean)
        )
    ].sort();

    const filterOptions = [
        "all",
        ...languages
    ];

    projectFilters.innerHTML = filterOptions
        .map(language => {

            const label =
                language === "all" ? "All" : language;

            const activeClass =
                projectState.language === language
                    ? "active"
                    : "";

            return `
                <button
                    class="filter-btn ${activeClass}"
                    data-language="${language}"
                    type="button"
                >
                    ${label}
                </button>
            `;

        })
        .join("");

};

projectFilters.addEventListener("click", (event) => {

    const button = event.target.closest(".filter-btn");

    if (!button) {
        return;
    }

    const selectedLanguage =
        button.dataset.language;

    setProjectState({
        language: selectedLanguage,
        status: "success"
    });

    renderFilters();

});


/* =====================================
   11. GitHub API
===================================== */

const loadProjects = async () => {

    setProjectState({
        status: "loading",
        error: null
    });

    try {

        repositories = await fetchGithubRepos();

        renderFilters();

        if (repositories.length === 0) {

            setProjectState({
                status: "empty"
            });

            return;

        }

        setProjectState({
            status: "success",
            language: "all"
        });

        renderFilters();

    } catch (error) {

        console.error("GitHub API Error:", error);

        setProjectState({
            status: "error",
            error: error.message
        });

    }

};

retryButton.addEventListener("click", loadProjects);

loadProjects();


/* =====================================
   12. Contact Form Validation
===================================== */

const validateEmail = (email) => {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

};

const showError = (field, message) => {

    const errorElement = document.querySelector(
        `#${field}-error`
    );

    errorElement.textContent = message;

};

const clearErrors = () => {

    ["name", "email", "message"].forEach(field => {

        showError(field, "");

    });

};

contactForm.addEventListener("input", (event) => {

    const field = event.target;

    if (!["name", "email", "message"].includes(field.id)) {
        return;
    }

    showError(field.id, "");

    if (!field.value.trim()) {
        showError(field.id, "필수 입력 항목입니다.");
        return;
    }

    if (
        field.id === "email" &&
        !validateEmail(field.value.trim())
    ) {
        showError("email", "올바른 이메일 형식이 아닙니다.");
    }

});


/* =====================================
   13. Form Submission
===================================== */

// Formspree 가입 후 본인의 Endpoint로 교체
const FORMSPREE_ENDPOINT =
    "https://formspree.io/f/maejbzzv";

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    clearErrors();

    formStatus.textContent = "";

    const formData = new FormData(contactForm);

    const { name, email, message } =
        Object.fromEntries(formData.entries());

    let isValid = true;

    if (!name.trim()) {

        showError("name", "이름을 입력해주세요.");

        isValid = false;

    }

    if (!email.trim()) {

        showError("email", "이메일을 입력해주세요.");

        isValid = false;

    } else if (!validateEmail(email.trim())) {

        showError("email", "올바른 이메일 형식이 아닙니다.");

        isValid = false;

    }

    if (!message.trim()) {

        showError("message", "메시지를 입력해주세요.");

        isValid = false;

    }

    if (!isValid) {
        return;
    }

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;

    submitButton.textContent = "전송 중...";

    try {

        if (FORMSPREE_ENDPOINT.includes("여기에_본인의_ID")) {

            throw new Error("Formspree Endpoint를 먼저 설정해주세요.");

        }

        const response = await fetch(
            FORMSPREE_ENDPOINT,
            {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("이메일 전송 실패");
        }

        formStatus.textContent =
            "메시지가 정상적으로 전송되었습니다.";

        contactForm.reset();

        clearErrors();

    } catch (error) {

        console.error(error);

        formStatus.textContent =
            "전송에 실패했습니다. 설정 및 연결 상태를 확인해주세요.";

    } finally {

        submitButton.disabled = false;

        submitButton.textContent = "Send Message";

    }

});


/* =====================================
   14. Typing Effect
===================================== */

const typingWords = [
    "Python",
    "JavaScript",
    "Web Development",
    "AI Development"
];

let wordIndex = 0;

let charIndex = 0;

let isDeleting = false;

const typeEffect = () => {

    const currentWord = typingWords[wordIndex];

    if (isDeleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let delay = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length) {

        isDeleting = true;

        delay = 1200;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex =
            (wordIndex + 1) % typingWords.length;

        delay = 300;

    }

    setTimeout(typeEffect, delay);

};

typeEffect();

console.log("Portfolio JavaScript Loaded");
