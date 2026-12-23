export function getProjectStatus(progress) {
  if (progress >= 100) return "Completed";
  if (progress > 0) return "In Progress";
  return "Not Started";
}

export function isValidProgress(progress) {
  return Number.isInteger(progress) && progress >= 0 && progress <= 100;
}

const projects = [
  { id: 1, name: "Metro Station Upgrade", location: "Chennai", progress: 65 },
  { id: 2, name: "Highway Improvement", location: "Coimbatore", progress: 100 },
  { id: 3, name: "Water Treatment Facility", location: "Madurai", progress: 25 }
];

function renderProjects() {
  const list = document.querySelector("#project-list");
  if (!list) return;

  list.innerHTML = "";
  projects.forEach((project) => {
    const status = getProjectStatus(project.progress);
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-top">
        <div>
          <h3>${escapeHtml(project.name)}</h3>
          <p class="project-location">${escapeHtml(project.location)}</p>
        </div>
        <span class="status ${status === "Completed" ? "completed" : ""}">${status}</span>
      </div>
      <div class="progress-row"><span>Completion</span><strong>${project.progress}%</strong></div>
      <div class="progress-track"><div class="progress-fill" style="width: ${project.progress}%"></div></div>
      <div class="update-row">
        <label>Update progress
          <input type="number" min="0" max="100" step="1" value="${project.progress}" aria-label="Progress for ${escapeHtml(project.name)}">
        </label>
        <button type="button" data-project-id="${project.id}">Save progress</button>
      </div>`;
    list.appendChild(card);
  });

  document.querySelector("#total-count").textContent = projects.length;
  document.querySelector("#active-count").textContent = projects.filter(p => p.progress > 0 && p.progress < 100).length;
  document.querySelector("#completed-count").textContent = projects.filter(p => p.progress === 100).length;
  document.querySelector("#empty-message").hidden = projects.length > 0;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

if (typeof document !== "undefined") {
  document.querySelector("#project-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#project-name");
    const locationInput = document.querySelector("#project-location");
    const name = nameInput.value.trim();
    const location = locationInput.value.trim();
    if (!name || !location) return;

    projects.push({ id: Date.now(), name, location, progress: 0 });
    nameInput.value = "";
    locationInput.value = "";
    renderProjects();
  });

  document.querySelector("#project-list")?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-project-id]");
    if (!button) return;

    const project = projects.find(p => p.id === Number(button.dataset.projectId));
    const input = button.parentElement.querySelector("input");
    const progress = Number(input.value);
    if (!isValidProgress(progress)) {
      input.setCustomValidity("Enter a whole number from 0 to 100.");
      input.reportValidity();
      return;
    }
    input.setCustomValidity("");
    project.progress = progress;
    renderProjects();
  });

  renderProjects();
}
