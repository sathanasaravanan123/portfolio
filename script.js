// 1. Dynamic Data for Sathana's Portfolio
const skills = ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design", "DOM Manipulation", "Git & GitHub"];

const projects = [
    {
        title: "Interactive To-Do App",
        category: "js",
        description: "A task manager built with JavaScript that saves tasks to LocalStorage."
    },
    {
        title: "Personal Portfolio Website",
        category: "web",
        description: "Responsive portfolio website featuring dark mode and smooth animations."
    },
    {
        title: "Weather Dashboard",
        category: "js",
        description: "Fetches live weather data using JavaScript Fetch API."
    },
    {
        title: "Restaurant Landing Page",
        category: "web",
        description: "Modern layout designed with CSS Grid and Flexbox."
    }
];

// 2. Typing Animation in Hero Section
const roles = ["Web Developer", "Frontend Designer", "JavaScript Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 400);
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}
typeEffect();

// 3. Render Skills Dynamically
const skillsContainer = document.getElementById("skills-container");
skills.forEach(skill => {
    const span = document.createElement("span");
    span.className = "skill-tag";
    span.textContent = skill;
    skillsContainer.appendChild(span);
});

// 4. Render & Filter Projects
const projectsContainer = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayProjects(filter) {
    projectsContainer.innerHTML = "";
    const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);

    filtered.forEach(project => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;
        projectsContainer.appendChild(card);
    });
}
displayProjects("all");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        displayProjects(btn.dataset.filter);
    });
});

// 5. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
});

// 6. Contact Form Submission Handler
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const visitorName = document.getElementById("name").value;
    formStatus.textContent = `Thank you, ${visitorName}! Your message has been sent to Sathana.`;
    contactForm.reset();
});

// 7. Auto-update Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

