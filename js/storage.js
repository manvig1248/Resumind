/**
 * storage.js
 * Holds the application state and saves it in the browser's LocalStorage
 * so progress survives a page refresh.
 */

const STORAGE_KEY = "resumind-data";

const state = {
  name: "",
  resumeText: "",
  manualSkills: "",
  career: "",
  jobDescription: "",
  roadmap: [],      // [{ day: 1, task: "..." }, ...]
  completed: {}     // { dayNumber: true }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    Object.assign(state, saved);
  } catch (error) {
    console.warn("Could not load saved data:", error);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save data:", error);
  }
}

loadState();
