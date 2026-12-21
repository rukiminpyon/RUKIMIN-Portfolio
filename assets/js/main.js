const projectGrid = document.querySelector("#project-grid");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderProjects(projects) {
  if (!projectGrid) return;

  projectGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <a class="project-image-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(project.title)} portfolio">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" width="2375" height="1045" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">
      </a>
      <div class="project-card-body">
        <p class="project-category">${escapeHtml(project.category)}</p>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-description">${escapeHtml(project.description)}</p>
        <p class="project-detail">${escapeHtml(project.detail)}</p>
        <a class="project-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">
          View portfolio <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");
}

renderProjects(window.RUKIMIN_PROJECTS || []);

const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector(".primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
