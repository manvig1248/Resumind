/**
 * data.js
 * Predefined datasets: the skill dictionary and the career requirements.
 * Each skill maps to the keywords that identify it in a resume.
 */

const SKILLS = {
  // Web
  "HTML":               ["html", "html5"],
  "CSS":                ["css", "css3"],
  "JavaScript":         ["javascript", "js", "es6"],
  "React":              ["react", "reactjs", "react.js"],
  "Node.js":            ["node", "nodejs", "node.js"],
  "TypeScript":         ["typescript"],
  "Responsive Design":  ["responsive", "media queries", "flexbox"],
  "REST APIs":          ["rest", "api", "apis"],
  "Accessibility":      ["accessibility", "wcag"],
  // Data
  "Python":             ["python"],
  "SQL":                ["sql", "mysql", "postgresql"],
  "Excel":              ["excel", "spreadsheet"],
  "Power BI":           ["power bi", "powerbi"],
  "Tableau":            ["tableau"],
  "Statistics":         ["statistics", "statistical"],
  "Data Visualization": ["data visualization", "data visualisation", "matplotlib", "seaborn"],
  "Pandas":             ["pandas"],
  "NumPy":              ["numpy"],
  "Data Cleaning":      ["data cleaning", "data wrangling"],
  // AI / ML
  "Machine Learning":   ["machine learning", "ml"],
  "Deep Learning":      ["deep learning", "neural network", "neural networks"],
  "TensorFlow":         ["tensorflow", "keras"],
  "PyTorch":            ["pytorch"],
  "scikit-learn":       ["scikit-learn", "sklearn"],
  "Linear Algebra":     ["linear algebra"],
  "NLP":                ["nlp", "natural language processing"],
  // Software engineering
  "Java":               ["java"],
  "C++":                ["c++"],
  "Data Structures":    ["data structures", "dsa"],
  "Algorithms":         ["algorithms"],
  "OOP":                ["oop", "object oriented", "object-oriented"],
  "Operating Systems":  ["operating system", "operating systems"],
  "DBMS":               ["dbms", "database", "databases"],
  "Problem Solving":    ["problem solving", "leetcode"],
  "Git":                ["git", "github"],
  "Testing":            ["unit testing", "jest", "testing"],
  "Docker":             ["docker"],
  "Linux":              ["linux"]
};

const CAREERS = {
  "Web Developer": {
    icon: "🌐",
    description: "Build responsive websites and web apps.",
    core: ["HTML", "CSS", "JavaScript", "Git", "Responsive Design", "REST APIs", "React"],
    preferred: ["Node.js", "TypeScript", "Testing", "Accessibility", "SQL"],
    courses: [
      { title: "Responsive Web Design", provider: "freeCodeCamp", covers: ["HTML", "CSS", "Responsive Design", "Accessibility"] },
      { title: "JavaScript Algorithms and Data Structures", provider: "freeCodeCamp", covers: ["JavaScript"] },
      { title: "Learn Web Development", provider: "MDN Web Docs", covers: ["HTML", "CSS", "JavaScript", "REST APIs"] },
      { title: "React Official Tutorial", provider: "react.dev", covers: ["React", "TypeScript"] },
      { title: "Git and GitHub Crash Course", provider: "YouTube / GitHub Skills", covers: ["Git"] }
    ],
    projects: [
      { title: "Personal Portfolio Website", description: "Multi-page responsive portfolio hosted on GitHub Pages.", uses: ["HTML", "CSS", "Responsive Design", "Git"] },
      { title: "Weather or News App", description: "Fetch data from a public REST API and display it.", uses: ["JavaScript", "REST APIs"] },
      { title: "Task Manager with React", description: "CRUD app with filters and saved data.", uses: ["React", "JavaScript", "Testing"] }
    ]
  },

  "Data Analyst": {
    icon: "📊",
    description: "Turn raw data into insights and dashboards.",
    core: ["SQL", "Excel", "Python", "Statistics", "Data Visualization", "Pandas", "Data Cleaning"],
    preferred: ["Power BI", "Tableau", "NumPy"],
    courses: [
      { title: "SQL for Data Analysis", provider: "Mode / Khan Academy", covers: ["SQL"] },
      { title: "Python for Data Analysis with Pandas", provider: "Kaggle Learn", covers: ["Python", "Pandas", "NumPy", "Data Cleaning"] },
      { title: "Statistics and Probability", provider: "Khan Academy", covers: ["Statistics"] },
      { title: "Data Visualization", provider: "Kaggle Learn", covers: ["Data Visualization", "Tableau", "Power BI"] },
      { title: "Excel Skills for Data Analytics", provider: "Coursera", covers: ["Excel"] }
    ],
    projects: [
      { title: "Sales Dashboard", description: "Clean a sales CSV and build an interactive dashboard.", uses: ["Excel", "Data Cleaning", "Data Visualization", "Power BI", "Tableau"] },
      { title: "SQL Case Study", description: "Answer business questions on a sample database.", uses: ["SQL"] },
      { title: "Exploratory Data Analysis", description: "Analyse a Kaggle dataset with Pandas and charts.", uses: ["Python", "Pandas", "Statistics", "NumPy"] }
    ]
  },

  "AI/ML Engineer": {
    icon: "🤖",
    description: "Train and deploy machine learning models.",
    core: ["Python", "Machine Learning", "NumPy", "Pandas", "Statistics", "Linear Algebra", "scikit-learn"],
    preferred: ["Deep Learning", "TensorFlow", "PyTorch", "NLP", "Git"],
    courses: [
      { title: "Machine Learning Specialization", provider: "Coursera (Andrew Ng)", covers: ["Machine Learning", "Statistics", "scikit-learn"] },
      { title: "Intro to Machine Learning", provider: "Kaggle Learn", covers: ["scikit-learn", "Pandas", "Python"] },
      { title: "Essence of Linear Algebra", provider: "3Blue1Brown", covers: ["Linear Algebra"] },
      { title: "Practical Deep Learning", provider: "fast.ai", covers: ["Deep Learning", "PyTorch", "TensorFlow", "NLP"] },
      { title: "NumPy and Pandas Basics", provider: "Kaggle Learn", covers: ["NumPy", "Pandas"] }
    ],
    projects: [
      { title: "House Price Predictor", description: "Regression model with feature engineering.", uses: ["Python", "Pandas", "scikit-learn", "Machine Learning"] },
      { title: "Image Classifier", description: "Train a small CNN on a public dataset.", uses: ["Deep Learning", "TensorFlow", "PyTorch", "NumPy"] },
      { title: "Sentiment Analyser", description: "Classify review text with NLP techniques.", uses: ["NLP", "Machine Learning", "Statistics"] }
    ]
  },

  "Software Developer": {
    icon: "💻",
    description: "Design and build robust software systems.",
    core: ["Data Structures", "Algorithms", "OOP", "Java", "Git", "DBMS", "Problem Solving"],
    preferred: ["C++", "Python", "SQL", "Operating Systems", "Testing", "Docker", "Linux"],
    courses: [
      { title: "Data Structures and Algorithms", provider: "GeeksforGeeks / NPTEL", covers: ["Data Structures", "Algorithms", "Problem Solving"] },
      { title: "Java Programming and OOP", provider: "Oracle Java Tutorials", covers: ["Java", "OOP"] },
      { title: "Database Management Systems", provider: "NPTEL / CMU lectures", covers: ["DBMS", "SQL"] },
      { title: "Pro Git Book", provider: "git-scm.com", covers: ["Git"] },
      { title: "Operating Systems Basics", provider: "OSTEP (free book)", covers: ["Operating Systems", "Linux"] }
    ],
    projects: [
      { title: "Library Management System", description: "OOP design with a database backend.", uses: ["Java", "OOP", "DBMS"] },
      { title: "Algorithm Visualizer", description: "Visualise sorting and graph algorithms.", uses: ["Data Structures", "Algorithms", "Problem Solving"] },
      { title: "Unit-Tested CLI Tool", description: "Command-line app with tests, Git history and Docker.", uses: ["Testing", "Git", "Docker", "Linux"] }
    ]
  }
};
