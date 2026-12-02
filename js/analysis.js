/**
 * analysis.js  (Career Analysis Engine)
 * Compares the user's skills with the selected career and scores the match.
 */

const CORE_WEIGHT = 0.75;       // share of the score from core skills
const PREFERRED_WEIGHT = 0.25;  // share of the score from preferred skills

/** Compares user skills with the target career (plus any job-description skills). */
function analyseSkills() {
  const career = CAREERS[state.career];
  const { skills, other } = getUserSkills();
  const jobSkills = detectSkills(state.jobDescription);

  // Skills found in a pasted job description become extra core requirements.
  const core = [...new Set(career.core.concat(jobSkills))];
  const preferred = career.preferred.filter(skill => !core.includes(skill));

  const matchedCore = core.filter(skill => skills.has(skill));
  const missingCore = core.filter(skill => !skills.has(skill));
  const matchedPreferred = preferred.filter(skill => skills.has(skill));
  const missingPreferred = preferred.filter(skill => !skills.has(skill));

  const additional = [...skills]
    .filter(skill => !core.includes(skill) && !preferred.includes(skill))
    .concat(other);

  return {
    career,
    jobSkills,
    matchedCore,
    missingCore,
    matchedPreferred,
    missingPreferred,
    additional,
    score: calculateScore(core, matchedCore, preferred, matchedPreferred)
  };
}

/** Weighted percentage of matched core and preferred skills. */
function calculateScore(core, matchedCore, preferred, matchedPreferred) {
  const coreRatio = matchedCore.length / core.length;
  if (!preferred.length) return Math.round(coreRatio * 100);

  const preferredRatio = matchedPreferred.length / preferred.length;
  return Math.round((CORE_WEIGHT * coreRatio + PREFERRED_WEIGHT * preferredRatio) * 100);
}

/** Simple resume quality checks. Returns [{ label, passed }, ...]. */
function checkResumeHealth(text) {
  if (!text.trim()) return [];

  const wordCount = text.trim().split(/\s+/).length;
  return [
    { label: "Email address",                   passed: /[\w.+-]+@[\w-]+\.[\w.]+/.test(text) },
    { label: "LinkedIn or GitHub link",         passed: /linkedin|github\.com/i.test(text) },
    { label: "Education section",               passed: /education|b\.?tech|university|college/i.test(text) },
    { label: "Projects section",                passed: /project/i.test(text) },
    { label: "Experience or internship",        passed: /experience|intern/i.test(text) },
    { label: "Measurable results (numbers, %)", passed: /\d+\s?%|\b\d{2,}\+?\b/.test(text) },
    { label: "Enough detail (150+ words)",      passed: wordCount >= 150 }
  ];
}
