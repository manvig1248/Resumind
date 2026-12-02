# Resumind
Resume analysis and personalised career roadmap platform (HTML5, CSS3, JavaScript).

Open `index.html` in a browser. Internet is needed only for PDF upload (PDF.js is loaded from a CDN).

## Structure
| File | Responsibility |
|---|---|
| index.html | Page shell and script loading |
| css/style.css | Styling, responsive layout, light/dark theme |
| js/storage.js | Application state and LocalStorage |
| js/data.js | Skill dictionary and career datasets |
| js/resume.js | Resume Processing: PDF text extraction, skill detection |
| js/analysis.js | Career Analysis: matching, missing skills, match score |
| js/recommendations.js | Course and project recommendations |
| js/roadmap.js | 30-day roadmap and progress calculation |
| js/dashboard.js | HTML views for every page |
| js/main.js | Routing and event handlers |
