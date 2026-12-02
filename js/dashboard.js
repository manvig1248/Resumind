/**
 * dashboard.js  (Frontend views)
 * Every function here returns the HTML for one page or one UI component.
 */

/* ---------- Small reusable components ---------- */

/** Prevents user text from being interpreted as HTML. */
function escapeHtml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  return String(text).replace(/[&<>"]/g, char => entities[char]);
}

/** type: "ok" (green), "missing" (red) or "extra" (blue). */
function renderChips(items, type) {
  if (!items.length) return '<span class="muted">None</span>';
  return items.map(item => `<span class="chip ${type}">${escapeHtml(item)}</span>`).join("");
}

function renderProgressCard() {
  const { done, percent } = getProgress();
  return `
    <div class="card">
      <b>${percent}% complete</b> <span class="muted">(${done} of 30 tasks)</span>
      <div class="bar" style="margin-top:8px"><i style="width:${percent}%"></i></div>
    </div>`;
}

function renderTask({ day, task }) {
  const done = state.completed[day];
  return `
    <label class="task ${done ? "done" : ""}" style="margin:0;font-weight:400">
      <input type="checkbox" ${done ? "checked" : ""} onchange="onTaskToggle(${day}, this)">
      <span class="day">Day ${day}</span>
      <span>${escapeHtml(task)}</span>
    </label>`;
}

function renderDetectedSkills() {
  const { skills, other } = getUserSkills();
  if (!skills.size && !other.length) {
    return '<span class="muted">Nothing detected yet. Add some text or skills.</span>';
  }
  return renderChips([...skills], "ok") + renderChips(other, "extra");
}

/** Shown instead of a page when required input is missing. */
function renderMissingInput() {
  if (!state.resumeText.trim() && !state.manualSkills.trim()) {
    return `
      <div class="card">
        <h2>No skills yet</h2>
        <p class="muted">Add your resume or skills first.</p>
        <a class="btn" href="#input">Go to Resume Input</a>
      </div>`;
  }
  if (!state.career) {
    return `
      <div class="card">
        <h2>Pick a career</h2>
        <p class="muted">Choose the role you are targeting.</p>
        <a class="btn" href="#career">Select Career</a>
      </div>`;
  }
  return "";
}

/* ---------- Pages ---------- */

function renderHome() {
  const steps = [
    ["1", "Add your resume", "Upload a PDF or type your skills manually."],
    ["2", "Choose a career", "Data Analyst, Web Developer, AI/ML or Software Developer."],
    ["3", "See your match score", "Matching, missing and additional skills at a glance."],
    ["4", "Follow your roadmap", "30 days of tasks with progress tracking."]
  ];

  return `
    <div class="hero">
      <h1>Know where you stand.<br>Know what to learn next.</h1>
      <p>Resumind compares your resume with real career requirements, shows your skill gaps,
         recommends courses and projects, and builds a personalised 30-day roadmap.</p>
      <a class="btn" href="#input">Analyse my resume</a>
    </div>
    <div class="grid">
      ${steps.map(([number, title, text]) => `
        <div class="card">
          <div class="stat-number">${number}</div>
          <h3>${title}</h3>
          <p class="muted">${text}</p>
        </div>`).join("")}
    </div>`;
}

function renderInput() {
  return `
    <h2>Resume Input</h2>
    <p class="muted">Upload a PDF or paste text, and add any skills manually.</p>

    <div class="card">
      <label>Your name (optional)</label>
      <input type="text" value="${escapeHtml(state.name)}" oninput="updateField('name', this.value)">

      <label>Upload PDF resume</label>
      <input type="file" accept="application/pdf" onchange="onPdfUpload(this.files[0])">
      <div id="upload-status" class="muted" style="font-size:14px;margin-top:6px"></div>

      <label>Resume text</label>
      <textarea id="resume-text" placeholder="Paste your resume text here…"
        oninput="updateField('resumeText', this.value)">${escapeHtml(state.resumeText)}</textarea>

      <label>Additional skills (comma separated)</label>
      <input type="text" value="${escapeHtml(state.manualSkills)}" placeholder="e.g. Python, SQL, Figma"
        oninput="updateField('manualSkills', this.value)">

      <p style="margin-top:16px"><a class="btn" href="#career">Continue to Career Selection</a></p>
    </div>

    <div class="card">
      <h3>Skills detected so far</h3>
      <div id="detected-skills">${renderDetectedSkills()}</div>
    </div>`;
}

function renderCareer() {
  const cards = Object.entries(CAREERS).map(([name, career]) => `
    <div class="card career-card ${state.career === name ? "active" : ""}" onclick="selectCareer('${name}')">
      <div style="font-size:30px">${career.icon}</div>
      <h3>${name}</h3>
      <p class="muted" style="margin:0 0 8px">${career.description}</p>
      ${career.core.map(skill => `<span class="chip">${skill}</span>`).join("")}
    </div>`).join("");

  return `
    <h2>Select Target Career</h2>
    <p class="muted">Skill requirements below are predefined for each role.</p>
    <div class="grid">${cards}</div>

    <div class="card">
      <h3>Optional: paste a job description</h3>
      <p class="muted" style="margin:0 0 8px;font-size:14px">
        Like Jobscan, skills found in the posting are added to the requirements.</p>
      <textarea placeholder="Paste a job description…"
        oninput="updateField('jobDescription', this.value)">${escapeHtml(state.jobDescription)}</textarea>
    </div>
    <a class="btn" href="#analysis">Run Analysis</a>`;
}

function renderAnalysis() {
  const blocked = renderMissingInput();
  if (blocked) return blocked;

  const result = analyseSkills();
  const health = checkResumeHealth(state.resumeText);
  const ringColour = result.score >= 70 ? "var(--ok)" : result.score >= 40 ? "var(--warn)" : "var(--bad)";

  const healthRows = health.length
    ? health.map(({ label, passed }) => `
        <div class="check-row">
          <span style="color:var(${passed ? "--ok" : "--bad"})">${passed ? "✔" : "✘"}</span>${label}
        </div>`).join("")
    : '<p class="muted">Paste resume text to see formatting checks.</p>';

  return `
    <h2>Career Analysis${state.name ? " for " + escapeHtml(state.name) : ""}</h2>
    <p class="muted">Target: ${state.career}${result.jobSkills.length ? " (including skills from your job description)" : ""}</p>

    <div class="two-col">
      <div class="card" style="text-align:center">
        <div class="ring" style="--p:${result.score};--c:${ringColour}"><div>${result.score}%</div></div>
        <p class="muted">Skill match</p>
      </div>
      <div class="card"><h3>Resume health check</h3>${healthRows}</div>
    </div>

    <div class="card">
      <h3>✅ Matching skills</h3>
      ${renderChips(result.matchedCore.concat(result.matchedPreferred), "ok")}
      <h3 style="margin-top:14px">❌ Missing core skills</h3>
      ${renderChips(result.missingCore, "missing")}
      <h3 style="margin-top:14px">⚠️ Missing preferred skills</h3>
      ${renderChips(result.missingPreferred, "missing")}
      <h3 style="margin-top:14px">➕ Additional skills</h3>
      ${renderChips(result.additional, "extra")}
    </div>
    <a class="btn" href="#recommendations">See Recommendations</a>`;
}

function renderRecommendations() {
  const blocked = renderMissingInput();
  if (blocked) return blocked;

  const { missing, courses, projects } = getRecommendations(analyseSkills());
  const tags = skills => skills
    .map(skill => `<span class="chip ${missing.includes(skill) ? "missing" : ""}">${skill}</span>`)
    .join("");

  return `
    <h2>Recommendations</h2>
    <p class="muted">Ranked by how many of your missing skills they cover.</p>

    <h3>📚 Courses</h3>
    <div class="grid">
      ${courses.map(course => `
        <div class="card">
          <h3>${course.title}</h3>
          <div class="muted" style="font-size:14px">${course.provider}</div>
          <div style="margin-top:8px">${tags(course.covers)}</div>
        </div>`).join("")}
    </div>

    <h3 style="margin-top:20px">🛠 Practical projects</h3>
    <div class="grid">
      ${projects.map(project => `
        <div class="card">
          <h3>${project.title}</h3>
          <p class="muted" style="margin:0 0 8px;font-size:14px">${project.description}</p>
          ${tags(project.uses)}
        </div>`).join("")}
    </div>

    <p class="muted" style="font-size:13px">Red tags are skills you are currently missing.</p>
    <button class="btn" onclick="createRoadmap()">Generate 30-Day Roadmap</button>`;
}

function renderRoadmap() {
  const blocked = renderMissingInput();
  if (blocked) return blocked;

  if (!state.roadmap.length) {
    return `
      <div class="card">
        <h2>No roadmap yet</h2>
        <p class="muted">Generate a 30-day plan from your analysis.</p>
        <button class="btn" onclick="createRoadmap()">Generate Roadmap</button>
      </div>`;
  }

  const phases = ROADMAP_PHASES.map(phase => `
    <div class="card">
      <h3>${phase.title}</h3>
      ${state.roadmap.filter(item => item.day >= phase.from && item.day <= phase.to).map(renderTask).join("")}
    </div>`).join("");

  return `
    <h2>30-Day Roadmap — ${state.career}</h2>
    <div id="progress-card">${renderProgressCard()}</div>
    ${phases}
    <button class="btn soft" onclick="createRoadmap()">Regenerate</button>`;
}

function renderProgress() {
  if (!state.roadmap.length) {
    return `
      <div class="card">
        <h2>Progress</h2>
        <p class="muted">Generate a roadmap to start tracking.</p>
        <a class="btn" href="#roadmap">Open Roadmap</a>
      </div>`;
  }

  const { done } = getProgress();
  const matchScore = state.career ? analyseSkills().score + "%" : "–";

  const phaseBars = ROADMAP_PHASES.map(phase => {
    const { percent } = getProgress(day => day >= phase.from && day <= phase.to);
    return `
      <p style="margin:0 0 4px">${phase.title} — ${percent}%</p>
      <div class="bar" style="margin-bottom:14px"><i style="width:${percent}%"></i></div>`;
  }).join("");

  return `
    <h2>Progress Dashboard</h2>
    <div class="card">
      ${renderProgressCard()}
      <div class="grid" style="margin-top:12px">
        <div><div class="stat-number">${done}</div>Completed</div>
        <div><div class="stat-number">${30 - done}</div>Pending</div>
        <div><div class="stat-number">${matchScore}</div>Skill match</div>
      </div>
    </div>
    <div class="card">${phaseBars}</div>
    <button class="btn soft" onclick="resetProgress()">Reset progress</button>`;
}
