/**
 * resume.js  (Resume Processing module)
 * Extracts text from PDFs and identifies skills in free text.
 */

// Pre-compile one regular expression per keyword for fast matching.
const SKILL_PATTERNS = {};

for (const skill in SKILLS) {
  const keywords = SKILLS[skill].concat(skill.toLowerCase());
  SKILL_PATTERNS[skill] = keywords.map(buildKeywordPattern);
}

/** Matches a keyword only as a whole word ("java" must not match "javascript"). */
function buildKeywordPattern(keyword) {
  const escaped = keyword.replace(/[.+*?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(?<![a-z0-9+#.])" + escaped + "(?![a-z0-9+#])", "i");
}

/** Returns the names of all dictionary skills found in the given text. */
function detectSkills(text) {
  return Object.keys(SKILLS).filter(skill =>
    SKILL_PATTERNS[skill].some(pattern => pattern.test(text))
  );
}

/**
 * Combines skills found in the resume text with manually typed skills.
 * Manual entries not in the dictionary are kept as "other" skills.
 */
function getUserSkills() {
  const skills = new Set(detectSkills(state.resumeText));
  const other = [];

  state.manualSkills
    .split(/[,\n]/)
    .map(entry => entry.trim())
    .filter(Boolean)
    .forEach(entry => {
      const found = detectSkills(entry);
      if (found.length) found.forEach(skill => skills.add(skill));
      else other.push(entry);
    });

  return { skills, other };
}

/** Reads every page of a PDF file and returns its text (uses PDF.js). */
async function extractPdfText(file) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  let text = "";

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    text += content.items.map(item => item.str).join(" ") + "\n";
  }

  if (!text.trim()) throw new Error("No text found in PDF");
  return { text, pages: pdf.numPages };
}
