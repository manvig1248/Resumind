/**
 * roadmap.js  (Roadmap and progress tracking)
 * Builds a 30-day plan: 20 days learning, 7 days project, 3 days final prep.
 */

const LEARNING_STEPS = [
  "Read an introduction to {skill} and note the key concepts",
  "Follow a beginner tutorial on {skill}",
  "Practise 5 exercises in {skill}",
  "Build a small demo using {skill}",
  "Revise {skill} and write a short summary"
];

const PROJECT_STEPS = [
  'Plan scope and features of "{project}"',
  "Set up the repository and basic structure",
  "Build the core feature",
  "Add secondary features",
  "Test and fix bugs",
  "Write a README and push to GitHub",
  "Deploy it or record a short demo"
];

const ROADMAP_PHASES = [
  { title: "Weeks 1-3: Learn the missing skills", from: 1,  to: 20 },
  { title: "Week 4: Build a project",             from: 21, to: 27 },
  { title: "Final days: Resume and interview prep", from: 28, to: 30 }
];

/** Creates the 30-day task list from the analysis and stores it. */
function generateRoadmap(analysis) {
  const skillsToLearn = analysis.missingCore.concat(analysis.missingPreferred).slice(0, 6);
  const tasks = [];

  // Days 1-20: split evenly between the missing skills.
  skillsToLearn.forEach((skill, index) => {
    const start = Math.floor(index * 20 / skillsToLearn.length);
    const end = Math.floor((index + 1) * 20 / skillsToLearn.length);
    for (let day = start; day < end; day++) {
      tasks.push(LEARNING_STEPS[(day - start) % LEARNING_STEPS.length].replace("{skill}", skill));
    }
  });
  while (tasks.length < 20) {
    tasks.push("Strengthen a core skill: solve a practice problem or revise a past project");
  }

  // Days 21-27: build the project that covers the most missing skills.
  const project =
    analysis.career.projects.find(p => p.uses.some(skill => skillsToLearn.includes(skill))) ||
    analysis.career.projects[0];
  PROJECT_STEPS.forEach(step => tasks.push(step.replace("{project}", project.title)));

  // Days 28-30: wrap-up.
  tasks.push(
    "Update your resume with new skills and projects",
    "Polish your GitHub and portfolio",
    "Do a mock interview for " + state.career
  );

  state.roadmap = tasks.map((task, index) => ({ day: index + 1, task }));
  state.completed = {};
  saveState();
}

function setTaskDone(day, isDone) {
  state.completed[day] = isDone;
  saveState();
}

/** Completion percentage for tasks whose day number passes the filter. */
function getProgress(dayFilter = () => true) {
  const tasks = state.roadmap.filter(item => dayFilter(item.day));
  const done = tasks.filter(item => state.completed[item.day]).length;
  return { done, total: tasks.length, percent: tasks.length ? Math.round(done / tasks.length * 100) : 0 };
}
