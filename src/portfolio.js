/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Simple letter badge used as a logo (no external image files needed)
const badge = (text, bg) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" rx="40" fill="' +
      bg +
      '"/><text x="100" y="128" font-family="Arial, sans-serif" font-size="84" font-weight="bold" text-anchor="middle" fill="#ffffff">' +
      text +
      "</text></svg>"
  );

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Roshan Kumar",
  title: "Hi, I'm Roshan",
  subTitle: emoji(
    "AI & Full-Stack Engineer 🚀 building RAG pipelines, multi-modal AI search agents and scalable web applications with Python, FastAPI, LangChain, Node.js and React. B.Tech in CSE from IIIT Kalyani, currently working as SDE-1 at Meril Life Sciences (NuvoAi)."
  ),
  resumeLink: "https://github.com/roshan9888", // Set to empty to hide the button (the resume file itself is src/containers/greeting/resume.pdf)
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/roshan9888",
  linkedin: "https://www.linkedin.com/in/roshan-kumar-6517a8228/",
  gmail: "roshan816000@gmail.com",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "AI ENGINEER WHO BUILDS END-TO-END, FROM RAG PIPELINES TO FULL-STACK APPS",
  skills: [
    emoji(
      "⚡ Build end-to-end RAG pipelines with vector search (Milvus, FAISS), reranking and streaming LLM responses using Ollama and LangChain"
    ),
    emoji(
      "⚡ Develop multi-modal AI agents for web, academic (PubMed, Google Scholar), YouTube and Reddit search"
    ),
    emoji(
      "⚡ Design scalable backends and REST APIs with FastAPI, Node.js, Express and Elasticsearch, secured with JWT authentication"
    ),
    emoji(
      "⚡ Create responsive full-stack web apps with the MERN stack and deploy them using Docker"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Indian Institute of Information Technology, Kalyani",
      logo: badge("IIIT", "#0b5ed7"),
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "2021 - 2025",
      desc: "CGPA: 7.9. Kalyani, West Bengal.",
      descBullets: [
        "Core subjects: Operating Systems, OOP, DBMS, Data Structures & Algorithms",
        "Contributed to the TNP IIIT Kalyani placement portal, improving functionality and user experience"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "SDE - 1 (AI Chat & RAG Pipeline Engineering)",
      company: "Meril Life Sciences Pvt. Ltd. (NuvoAi)",
      companylogo: badge("M", "#c62828"),
      date: "June 2025 - Present",
      desc: "On-site. Building NuvoAi's AI chat and retrieval-augmented generation platform.",
      descBullets: [
        "Developed an end-to-end RAG pipeline using Milvus for cosine-similarity vector search with configurable reranking (0.3 threshold) for high-precision semantic retrieval",
        "Built multi-modal AI search agents for web search, academic search (PubMed, Google Scholar), WolframAlpha, YouTube/Reddit content extraction and multi-engine image search",
        "Implemented a document pipeline for PDF, DOCX and TXT uploads using RecursiveCharacterTextSplitter (500-token chunks, 100-token overlap) with embeddings stored in MinIO",
        "Integrated multiple Ollama LLMs with SSE-based streaming and dynamic model selection for chat, RAG and embedding workflows",
        "Designed secure authentication with JWT, bcrypt hashing and sensitive-query keyword filtering for safe LLM operations"
      ]
    },
    {
      role: "Full Stack Developer Intern",
      company: "NuvoAi (Merai)",
      companylogo: badge("N", "#6a1b9a"),
      date: "Jan 2025 - June 2025",
      desc: "On-site. Real-time search system and gene dataset platform (Nuomics project).",
      descBullets: [
        "Developed a scalable search backend with Node.js and Elasticsearch for diseases, genes and datasets with multi-index querying",
        "Built RESTful APIs with advanced filtering, sorting and highlighting; optimized Elasticsearch queries for large-scale biomedical datasets",
        "Implemented debounced and paginated search APIs with query DSL and aggregations for low-latency, intelligent retrieval",
        "Built gene/dataset information routes and integrated Express.js with the frontend through Elasticsearch to API to UI pipelines"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "AI AND FULL-STACK PROJECTS THAT I HAVE BUILT",
  projects: [
    {
      image: badge("AI", "#00897b"),
      projectName: "AI YouTube RAG Assistant",
      projectDesc:
        "AI-powered YouTube assistant for Q&A, fact-checking and timestamped summaries. Hybrid RAG combines video context with external web knowledge using Ollama + Llama-3, FAISS, HuggingFace embeddings, conversation memory and semantic question classification. Built with FastAPI, LangChain, Docker and Docker Compose.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/roshan9888/Youtube-AI-RAG-System"
        }
      ]
    },
    {
      image: badge("CW", "#ef6c00"),
      projectName: "CodingWeb - Ed-Tech Platform (MERN)",
      projectDesc:
        "MERN stack platform for creating, consuming and rating educational content with user authentication, course management, payment integration and Cloudinary media management. Responsive UI, REST APIs, Redux state management and JWT auth. Deployed on Vercel, Render and MongoDB Atlas.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/roshan9888/CodingWeb"
        },
        {
          name: "Live Demo",
          url: "https://coding-project-new-rk.vercel.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Competitive programming results, contributions and certifications.",

  achievementsCards: [
    {
      title: "Flipkart GRID 6.0",
      subtitle:
        "Qualified for Level 2, placing among the top 1000 out of 484,306 participants.",
      image: badge("F", "#2874f0"),
      imageAlt: "Flipkart GRID 6.0",
      footerLink: []
    },
    {
      title: "900+ Problems Solved",
      subtitle:
        "Solved over 900 problems on LeetCode (Acoder0001) and GeeksforGeeks.",
      image: badge("DSA", "#f9a825"),
      imageAlt: "DSA Problem Solving",
      footerLink: [
        {
          name: "LeetCode Profile",
          url: "https://leetcode.com/Acoder0001/"
        }
      ]
    },
    {
      title: "CodeRush Challenge - Rank 5",
      subtitle:
        "Ranked 5th (Junior Topper) in the intra-college CodeRush Challenge at IIIT Kalyani, organised by AlgoUniversity.",
      image: badge("5th", "#2e7d32"),
      imageAlt: "CodeRush Challenge",
      footerLink: []
    },
    {
      title: "TNP IIIT Kalyani Placement Portal",
      subtitle:
        "Contributed to the college placement portal, enhancing functionality and user experience.",
      image: badge("TNP", "#37474f"),
      imageAlt: "TNP Placement Portal",
      footerLink: [
        {
          name: "Portal Repository",
          url: "https://github.com/TnP-IIIT-Kalyani/Placement-Portal"
        }
      ]
    },
    {
      title: "NuvoAi Internship Certificate",
      subtitle: "Full Stack Developer Intern, Jan 2025 - June 2025.",
      image: badge("N", "#6a1b9a"),
      imageAlt: "NuvoAi Internship",
      footerLink: [
        {
          name: "Certificate",
          url: "https://drive.google.com/file/d/176W6njpwSHGXA9xCIFfDDEImVVEGh3uJ/view?usp=sharing"
        }
      ]
    },
    {
      title: "HackerRank SQL and Node.js Certificates",
      subtitle:
        "Completed the HackerRank Basic SQL Test and Node.js Essential Training.",
      image: badge("SQL", "#1b5e20"),
      imageAlt: "HackerRank and Node.js certificates",
      footerLink: [
        {
          name: "SQL Certificate",
          url: "https://drive.google.com/file/d/16exMDs_BF7V5EAocHm-ZeXfqjZSZwcAF/view?usp=sharing"
        },
        {
          name: "Node.js Certificate",
          url: "https://drive.google.com/file/d/1PKCIzetP1-z5YtQkmaEwyL1PXfTfmiXy/view?usp=sharing"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "",
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Have a project in mind, an AI role to discuss or just want to say hi? My inbox is open.",
  number: "+91-620-386-0591",
  email_address: "roshan816000@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
