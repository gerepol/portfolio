document.addEventListener("DOMContentLoaded", () => {
    loadPortfolio();
    setupMenu();
});

async function loadPortfolio() {
    try {
        const response = await fetch("json/data.json");

        if (!response.ok) {
            throw new Error("Unable to load data.json");
        }

        const data = await response.json();

        loadHero(data.hero);
        loadAbout(data.about);
        loadSkills(data.skills);
        loadProjects(data.projects);
        loadEducation(data.education);
        loadContact(data.contact);
    }
    catch (error) {
        console.error(error);
    }

}

function loadHero(hero) {
    document.getElementById("hero-name").textContent =
        `Hello, I'm ${hero.name}`;

    document.getElementById("hero-tagline").textContent =
        hero.tagline;

    const image = document.getElementById("profile-image");
    image.src = hero.image;
    image.alt = hero.name;

    const heroSection = document.getElementById("hero");
    heroSection.style.backgroundImage = `
        linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
        url('${hero.background}')
    `;
}

function loadAbout(about) {
    document.getElementById("about-text").textContent = about.description;

}

function loadSkills(skills) {
    const list = document.getElementById("skills-list");

    list.innerHTML = "";

    skills.forEach(skill => {

        const item = document.createElement("li");

        item.textContent = skill.name;

        list.appendChild(item);
    });

}

function loadProjects(projects) {
    const container = document.getElementById("project-container");

    container.innerHTML = "";

    projects.forEach(project => {
        const card = document.createElement("article");

        card.className = "project-card";

        card.innerHTML = `
            <img src="${project.image}"
                 alt="${project.title}">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}"
               target="_blank"
               rel="noopener noreferrer">
               Visit Project
            </a>
        `;

        container.appendChild(card);
    });

}

function loadEducation(education) {
    const container = document.getElementById("education-container");

    container.innerHTML = "";

    education.forEach(item => {
        const card = document.createElement("article");

        card.className = "education-card";

        card.innerHTML = `
            <h3>${item.school}</h3>
            <p><strong>${item.course}</strong></p>
            <p>${item.year}</p>
            <p>${item.description}</p>
        `;
        container.appendChild(card);
    });

}

function loadContact(contact) {
    const container = document.getElementById("contact-container");

    container.innerHTML = `
        <p>
            <strong>Email:</strong>
            <a href="mailto:${contact.email}">
                ${contact.email}
            </a>
        </p>
        <p>
            <strong>Phone:</strong>
            <a href="tel:${contact.phone}">
                ${contact.phone}
            </a>
        </p>
        <p>
            <strong>Location:</strong>
            ${contact.location}
        </p>
        <p>
            <strong>GitHub:</strong>
            <a href="${contact.github}"
               target="_blank"
               rel="noopener noreferrer">
                Visit Profile
            </a>
        </p>
    `;

}

function setupMenu() {
    const menu = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-links");

    menu.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

}