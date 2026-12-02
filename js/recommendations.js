/**
 * recommendations.js  (Recommendation module)
 * Rule-based logic: items covering more missing skills are ranked first.
 */

function getRecommendations(analysis) {
  const missing = analysis.missingCore.concat(analysis.missingPreferred);
  const relevance = skills => skills.filter(skill => missing.includes(skill)).length;

  return {
    missing,
    courses: [...analysis.career.courses].sort((a, b) => relevance(b.covers) - relevance(a.covers)),
    projects: [...analysis.career.projects].sort((a, b) => relevance(b.uses) - relevance(a.uses))
  };
}
