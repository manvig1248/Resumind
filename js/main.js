/**
 * main.js
 * Page routing and event handlers that connect the modules together.
 */

const PAGES = {
  home:            { label: "Home",            render: renderHome },
  input:           { label: "Resume",          render: renderInput },
  career:          { label: "Career",          render: renderCareer },
  analysis:        { label: "Analysis",        render: renderAnalysis },
  recommendations: { label: "Recommendations", render: renderRecommendations },
  roadmap:         { label: "Roadmap",         render: renderRoadmap },
  progress:        { label: "Progress",        render: renderProgress }
};

/** Draws the navigation bar and the page named in the URL hash (#input, #career, ...). */
function showPage() {
  const requested = location.hash.slice(1) || "home";
  const pageId = PAGES[requested] ? requested : "home";

  document.getElementById("nav").innerHTML =
    '<a class="logo" href="#home">Resumind</a>' +
    Object.entries(PAGES).map(([id, page]) =>
      `<a class="nav-link ${id === pageId ? "active" : ""}" href="#${id}">${page.label}</a>`
    ).join("");

  document.getElementById("app").innerHTML = PAGES[pageId].render();
  window.scrollTo(0, 0);
}

/* ---------- Event handlers (called from the HTML) ---------- */

function updateField(field, value) {
  state[field] = value;
  saveState();

  const detected = document.getElementById("detected-skills");
  if (detected) detected.innerHTML = renderDetectedSkills();
}

async function onPdfUpload(file) {
  if (!file) return;
  const status = document.getElementById("upload-status");
  status.textContent = "Reading PDF…";

  try {
    const { text, pages } = await extractPdfText(file);
    updateField("resumeText", text);
    document.getElementById("resume-text").value = text;
    status.textContent = `Extracted text from ${pages} page(s).`;
  } catch (error) {
    status.textContent = "Could not read this PDF (scanned or blocked). Please paste the text instead.";
  }
}

function selectCareer(name) {
  state.career = name;
  saveState();
  showPage();
}

function createRoadmap() {
  generateRoadmap(analyseSkills());
  location.hash = "roadmap";
}

function onTaskToggle(day, checkbox) {
  setTaskDone(day, checkbox.checked);
  checkbox.closest(".task").classList.toggle("done", checkbox.checked);
  document.getElementById("progress-card").innerHTML = renderProgressCard();
}

function resetProgress() {
  if (!confirm("Reset all progress?")) return;
  state.completed = {};
  saveState();
  showPage();
}

window.addEventListener("hashchange", showPage);
showPage();
