// =============================
//  LuxuryNad Portfolio Script
// =============================

// Select the toggle switch
const toggle = document.createElement("button");
toggle.className = "theme-toggle";
toggle.innerHTML = "🌙"; // default icon for dark mode
document.body.appendChild(toggle);

// Check for saved theme in localStorage
const currentTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", currentTheme);
if (currentTheme === "light") toggle.innerHTML = "☀️";

// Toggle theme on click
toggle.addEventListener("click", () => {
  const newTheme =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  toggle.innerHTML = newTheme === "light" ? "☀️" : "🌙";
});

// Optional: smooth fade when switching
document.body.style.transition = "background 0.4s ease, color 0.4s ease";

// =============================
//  Dynamic Projects Section
// =============================

// Project data (you can edit/add more later)
const projects = [
  {
    name: "Pharos Network",
    role: "Regional Lead — grew regional engagement and organized local events.",
    link: "#"
  },
  {
    name: "Coraluna",
    role: "Moderator — community moderation and engagement initiatives.",
    link: "#"
  },
  {
    name: "VelixoMarket",
    role: "Moderator — community support and campaign coordination.",
    link: "#"
  },
  {
    name: "ZentraFi",
    role: "Moderator — moderation and growth initiatives.",
    link: "#"
  }
];

// Select the container
const projectContainer = document.querySelector(".projects-list");

// Clear any static HTML (so JS fully controls it)
projectContainer.innerHTML = "";

// Generate each project card dynamically
projects.forEach(project => {
  const card = document.createElement("div");
  card.className = "project";
  card.innerHTML = `
    <h3>${project.name}</h3>
    <p>${project.role}</p>
    <a href="${project.link}" target="_blank">View Project ↗</a>
  `;
  projectContainer.appendChild(card);
});


// =============================
//  Fade-in on Scroll
// =============================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});

