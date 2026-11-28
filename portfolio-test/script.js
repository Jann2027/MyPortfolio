/* =====================================================
   JANNATHUL FIRTHOSE - DATA PORTFOLIO
   Complete JavaScript
   ===================================================== */

"use strict";

/* =====================================================
   PART 1: PERSONAL INFORMATION AND PORTFOLIO CONTENT
   Edit this section when you want to update information.
   ===================================================== */

const SITE = {

  brand: "Jannathul Firthose",
  name: "Jannathul Firthose S",

  targetRoles: "Data Analyst · BI · Data Engineering · AI/ML Foundations",

  tagline: "Building Data Solutions Through Analytics and Engineering",

  summary:
    "I clean, model and analyse data with SQL and Python, and present findings through Power BI and Excel dashboards.",

  photo: "",

  /* ---------- ABOUT ME ---------- */

  about: [

    "Data analytics professional with a growing focus on data engineering. I work across the full data workflow: preparing and validating data in Python, writing analytical queries in PostgreSQL, and building Power BI and Excel dashboards that turn numbers into decisions.",

    "I completed a six-month Data Analyst internship at Emglitz Technologies (April to September 2026) and delivered two end-to-end projects. I am seeking an entry-level Data Analyst, BI Analyst or Data Engineer role where I can contribute to real projects.",

    "Engineering makes data reliable, analytics makes it useful, and machine learning builds on both. I am building skills across all three, starting from the analytics side."

  ],

  facts: [

    ["Location", "Coimbatore, Tamil Nadu"],

    ["Analytics Stack", "SQL, Python, Power BI, Excel"],

    ["Engineering Stack", "PostgreSQL, SQLAlchemy, Pandas, GitHub"],

    ["Also Familiar With", "Java, HTML, CSS, JavaScript (Basic)"],

    ["Experience", "6-month Data Analyst internship"],

    ["Open To", "Data Analyst, BI Analyst and Data Engineer roles"]

  ],


  /* ---------- TECHNICAL SKILLS ----------
     Each path has a workflow (numbered steps) and its tools.
     Keep only what you can explain in an interview. */

  skills: [

    {
      group: "Data Analyst Path",
      hint: "Dashboards, SQL analysis and business insights",
      flow: [
        "Define the business question",
        "Extract data with SQL",
        "Clean and prepare in Python",
        "Analyse and find insights",
        "Build dashboards (Power BI, Excel)",
        "Report findings"
      ],
      items: [
        "SQL", "Python", "Pandas", "Advanced Excel", "PivotTables", "Slicers",
        "Power BI", "Business Intelligence", "Dashboard Design", "KPI Tracking",
        "EDA", "Statistical Analysis", "Data Cleaning", "Data Visualization",
        "Data Storytelling", "Reporting & Documentation"
      ]
    },

    {
      group: "Data Engineer Path",
      hint: "Data preparation, SQL and Python-to-database workflows",
      flow: [
        "Extract source data",
        "Profile, clean and validate with Pandas",
        "Load into PostgreSQL with SQLAlchemy",
        "Transform with SQL (CTEs, window functions)",
        "Run data quality checks",
        "Document and version with GitHub"
      ],
      items: [
        "ETL / ELT", "Data Pipelines", "Data Transformation",
        "Data Profiling", "Data Validation", "Data Quality Checks",
        "PostgreSQL", "pgAdmin", "SQL Joins & Aggregations", "Subqueries",
        "CTEs", "Window Functions", "Python", "Pandas", "SQLAlchemy",
        "Git / GitHub"
      ]
    },

    {
      group: "AI & ML Foundations",
      hint: "Python-based data preparation and ML fundamentals",
      flow: [
        "Prepare and clean data",
        "Explore patterns (EDA)",
        "Apply AI/ML fundamentals",
        "Work with geospatial data"
      ],
      items: [
        "Python", "Pandas", "Jupyter Notebook", "EDA",
        "Data Preparation", "AI/ML Fundamentals",
        "Geospatial Data Analysis", "AI/ML for Geodata (ISRO IIRS)"
      ]
    }

  ],

  toolsStrip: {
    title: "Tools & Languages",
    items: ["GitHub", "VS Code", "Jupyter Notebook", "Java", "HTML", "CSS", "JavaScript (Basic)"]
  },


  /* =====================================================
     PROJECTS
     ===================================================== */

  projects: [

    {

      id: "customer-behavior",

      title: "Customer Shopping Behavior Analysis",

      tags: [
        "Python",
        "Pandas",
        "SQLAlchemy",
        "PostgreSQL",
        "Power BI",
        "Jupyter Notebook"
      ],

      short:
        "An end-to-end data analytics project exploring customer shopping behavior, purchasing patterns, satisfaction and customer loyalty.",

      bullets: [
        "Cleaned and prepared customer shopping data using Python and Pandas.",
        "Wrote 10 SQL queries in PostgreSQL to analyse customer behavior.",
        "Developed an interactive Power BI dashboard with KPI cards, charts and slicers.",
        "Prepared a project report and presentation."
      ],

      kpis: [
        ["Customers", "3.9K"],
        ["Average Purchase", "$59.76"],
        ["Average Rating", "3.75"]
      ],

      images: [
        {
          src: "images/customer-dashboard.png",
          caption: "Customer Shopping Behavior Power BI Dashboard"
        }
      ],

      overviewTitle: "Business Problem",

      overview:
        "Understand customer shopping behavior and identify opportunities to improve sales, satisfaction and customer loyalty.",

      stepsTitle: "Project Workflow",

      steps: [
        "Cleaned the dataset using Python and Pandas, handled 37 missing ratings and created additional analytical columns.",
        "Performed SQL analysis using PostgreSQL, including aggregations, subqueries, CTEs, CASE statements and window functions.",
        "Designed an interactive Power BI dashboard using KPI cards, charts and slicers.",
        "Prepared a project report and presentation."
      ],

      findings: [
        "Clothing leads in both revenue and number of sales.",
        "Young Adults contribute the highest revenue and sales among the age groups.",
        "27% of customers have subscriptions, indicating an opportunity to explore customer loyalty.",
        "The average purchase amount is $59.76 across approximately 3.9K customers."
      ],

      github: "https://github.com/Jann2027/customer_behavior_analysis",

      liveUrl: ""

    },

    {

      id: "fashion-retail",

      title: "Fashion Retail Sales Analytics Dashboard",

      tags: [
        "Microsoft Excel",
        "PivotTables",
        "Slicers",
        "Data Visualization"
      ],

      short:
        "An interactive Excel dashboard analysing 2,400 fictional fashion retail transactions from January to March 2025.",

      bullets: [
        "Developed an interactive Excel dashboard using PivotTables.",
        "Tracked orders, quantity sold, revenue, customer ratings and delivery performance.",
        "Analysed product, gender and order-mode trends.",
        "Implemented heatmaps, map charts and interactive slicers."
      ],

      kpis: [
        ["Orders", "2,400"],
        ["Quantity Sold", "11,997"],
        ["Revenue", "$649.0K"],
        ["Average Rating", "4.0"],
        ["Delivery Days", "2.3"]
      ],

      images: [
        {
          src: "images/fashion-dashboard.png",
          caption: "Fashion Retail Sales Excel Dashboard"
        }
      ],

      overviewTitle: "Project Overview",

      overview:
        "Analyse the sales and delivery performance of a fictional fashion retailer using 2,400 transactions.",

      stepsTitle: "Key Features",

      steps: [
        "Created KPI indicators for orders, quantity sold, revenue, average rating and delivery days.",
        "Analysed weekly sales trends and product-level performance.",
        "Developed gender-based and order-mode analysis.",
        "Added a heatmap, map chart and interactive slicers that filter the views they are connected to."
      ],

      findings: [
        "The App is the most-used order mode.",
        "Female customers account for 52.5% in the order-mode heatmap.",
        "T-Shirts, Jeans and Sneakers are the top three products by quantity sold.",
        "Most orders are delivered within 1–3 days, with an average of 2.3 days."
      ],

      github: "https://github.com/Jann2027/Fashion-Retail-Sales-Analytics",

      liveUrl: ""

    }

  ],


  /* ---------- INTERNSHIPS ----------
     The first item is the main card (with points).
     The others are small cards beside it (with a summary line).
     Check every line is true for you before publishing. */

  showInternships: true,

  internships: [

    {
      role: "Data Analyst Intern",
      company: "Emglitz Technologies",
      dates: "Apr 2026 – Sep 2026",
      duration: "6 months",

      points: [
        "Cleaned, validated and prepared datasets using Python and Pandas, resolving missing values and data quality issues before analysis.",
        "Wrote SQL queries in PostgreSQL, using joins, CTEs and window functions, to extract and aggregate business data.",
        "Loaded processed data into PostgreSQL with SQLAlchemy to create repeatable, analysis-ready tables.",
        "Built Power BI and Excel dashboards with KPIs and slicers, and summarised findings in clear reports."
      ]
    },

    {
      role: "Cyber Security & Ethical Hacking Intern",
      company: "CODTECH IT Solutions",
      dates: "Mar 2025 – Apr 2025",
      summary: "Gained hands-on exposure to cybersecurity fundamentals and ethical hacking practices."
    },

    {
      role: "Web Development Intern",
      company: "CodSoft",
      dates: "Feb 2025 – Mar 2025",
      summary: "Built responsive web pages using HTML, CSS and JavaScript."
    }

  ],


  /* =====================================================
     CERTIFICATES
     ===================================================== */

  certificates: [

    {
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte (via Forage)",
      date: "Nov 2026",
      image: "images/cert-2.jpg",
      verify: ""
    },

    {
      title: "SQL and Relational Databases 101",
      issuer: "IBM (Cognitive Class)",
      date: "Feb 2026",
      image: "images/cert-4.jpg",
      verify: "https://courses.cognitiveclass.ai/certificates/5f51f15676634fa5a46869035b637a29"
    },

    {
      title: "Business Analytics with Excel",
      issuer: "Simplilearn SkillUP",
      date: "Nov 2026",
      image: "images/cert-3.jpg",
      verify: ""
    },

    {
      title: "Python Developer Associate Certification",
      issuer: "SkillCertify",
      date: "Oct 2026",
      image: "images/cert-1.jpg",
      verify: "https://skillcertify.org/verify/SC-2026-ODELFAKYX20T"
    },

    {
      title: "AI/ML for Geodata Analysis",
      issuer: "IIRS – ISRO",
      date: "Sep 2024",
      image: "images/cert-iirs-geodata.jpg",
      verify: "https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php"
    },

    {
      title: "JavaScript (Basic)",
      issuer: "HackerRank",
      date: "Oct 2026",
      image: "images/cert-hackerrank-javascript.jpg",
      verify: ""
    }

  ],


  /* =====================================================
     EDUCATION
     ===================================================== */

  education: [

    {
      level: "Bachelor's Degree",
      degree: "B.E. Electronics and Communication Engineering",
      school: "Government College of Engineering, Salem",
      years: "2022 – 2026",
      detail: "CGPA: 8.6",
      subjects: []
    },

    {
      level: "Higher Secondary Education",
      degree: "Higher Secondary Certificate – 12th Standard",
      school: "Masood Thaika Higher Secondary School",
      location: "Tenkasi, Tamil Nadu",
      years: "",
      detail: "Percentage: 89.83%",
      subjects: ["Mathematics", "Physics", "Chemistry", "Biology"]
    }

  ],


  /* ---------- CONTACT (no resume, by choice) ---------- */

  contact: {
    email: "jannathulfirthoseofficial@gmail.com",
    linkedin: "https://www.linkedin.com/in/jannathul-firthose-s-a2aa10255",
    github: "https://github.com/jann2027"
  }

};


/* =====================================================
   PART 2: AUTOMATIC PAGE GENERATION
   Do not normally edit below this line.
   ===================================================== */

(function () {

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];


  /* ---------- HTML ESCAPING ---------- */

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }


  /* ---------- SAFE URL CHECK ---------- */

  function safeUrl(value) {
    const text = String(value || "").trim();
    if (!text || /^(javascript|data|vbscript):/i.test(text)) return "";
    return esc(text);
  }


  /* ---------- HTML HELPERS ---------- */

  const list = items => `
    <ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
  `;

  const tags = items => `
    <ul class="tags">${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
  `;

  const flow = items => `
    <ol class="flow">${items.map(item => `<li>${esc(item)}</li>`).join("")}</ol>
  `;


  /* ---------- IMAGE FALLBACK ---------- */

  function placeholder(label) {

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#142238"/>
        <path d="M0 350H260L330 230H470L540 350H800" fill="none" stroke="#63d5b0" stroke-width="5"/>
        <text x="50%" y="430" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#ffffff">
          ${esc(label)}
        </text>
      </svg>
    `;

    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function image(src, alt, className = "") {

    const safeSrc = safeUrl(src) || placeholder(alt);

    return `
      <img
        ${className ? `class="${esc(className)}"` : ""}
        src="${safeSrc}"
        alt="${esc(alt)}"
        loading="lazy"
      >
    `;
  }

  document.addEventListener("error", event => {

    const element = event.target;

    if (element.tagName === "IMG" && !element.dataset.fallback) {
      element.dataset.fallback = "1";
      element.src = placeholder(element.alt);
    }

  }, true);


  /* ---------- INITIAL SETUP ---------- */

  document.documentElement.classList.add("js");

  document.title = `${SITE.name} | Data Analyst & Data Engineer Portfolio`;


  /* =====================================================
     1. HOME
     ===================================================== */

  $("#brand").textContent = SITE.brand;
  $("#targetRoles").textContent = SITE.targetRoles;
  $("#heroName").textContent = SITE.name;
  $("#heroSummary").textContent = SITE.summary;
  $(".hero-tagline").textContent = SITE.tagline;


  /* =====================================================
     2. ABOUT
     ===================================================== */

  $("#aboutText").innerHTML =

    (SITE.photo ? image(SITE.photo, SITE.name, "photo") : "") +

    SITE.about.map((paragraph, index) => `
      <p class="${index === SITE.about.length - 1 ? "pull" : ""}">${esc(paragraph)}</p>
    `).join("");

  $("#aboutFacts").innerHTML =

    SITE.facts.map(fact => `
      <dt>${esc(fact[0])}</dt>
      <dd>${esc(fact[1])}</dd>
    `).join("");


  /* =====================================================
     3. PROJECTS
     ===================================================== */

  $("#projectGrid").innerHTML =

    SITE.projects.map((project, index) => `

      <article class="card project reveal" style="--i:${index}">

        <p class="eyebrow">Project ${index + 1}</p>

        <h3>${esc(project.title)}</h3>

        <p class="desc">${esc(project.short)}</p>

        <h4>What I Did</h4>

        ${list(project.bullets)}

        ${tags(project.tags)}

        <div class="actions">

          <button class="btn primary" data-open="${esc(project.id)}" type="button">
            View Project
          </button>

          <a class="btn" href="${safeUrl(project.github)}" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>

        </div>

      </article>

    `).join("");


  /* =====================================================
     4. SKILLS
     ===================================================== */

  $("#skillGroups").innerHTML =

    SITE.skills.map((group, index) => `

      <div class="card reveal" style="--i:${index}">

        <h3>${esc(group.group)}</h3>

        ${group.hint ? `<p class="hint">${esc(group.hint)}</p>` : ""}

        <h4>Workflow</h4>
        ${flow(group.flow)}

        <h4>Tools</h4>
        ${tags(group.items)}

      </div>

    `).join("");

  $("#skillExtra").innerHTML = `
    <div class="card tools-strip reveal tools-strip-card">
      <h4>${esc(SITE.toolsStrip.title)}</h4>
      ${tags(SITE.toolsStrip.items)}
    </div>
  `;


  /* =====================================================
     5. INTERNSHIPS
     ===================================================== */

  if (SITE.showInternships && SITE.internships.length) {

    const main = SITE.internships[0];
    const others = SITE.internships.slice(1);

    $("#internshipBox").innerHTML = `

      <div class="internship-layout">

        <article class="card job reveal">

          <p class="eyebrow">
            ${esc(main.dates)}${main.duration ? ` · ${esc(main.duration)}` : ""}
          </p>

          <h3>${esc(main.role)}</h3>

          <p class="meta">${esc(main.company)}</p>

          <h4>Responsibilities &amp; Learning</h4>

          ${list(main.points)}

        </article>

        <div class="internship-side">

          ${others.map((item, index) => `

            <article class="card job compact reveal" style="--i:${index + 1}">

              <p class="eyebrow">${esc(item.dates)}</p>

              <h3>${esc(item.role)}</h3>

              <p class="meta">${esc(item.company)}</p>

              ${item.summary ? `<p class="summary">${esc(item.summary)}</p>` : ""}

            </article>

          `).join("")}

        </div>

      </div>

    `;

  } else {

    $("#internship").remove();
    $$('.nav a[href="#internship"]').forEach(link => link.remove());

  }


  /* =====================================================
     6. CERTIFICATES
     ===================================================== */

  $("#certGrid").innerHTML =

    SITE.certificates.map((certificate, index) => `

      <button
        class="cert reveal"
        style="--i:${index}"
        data-cert="${index}"
        type="button"
        aria-label="View certificate: ${esc(certificate.title)}"
      >

        ${image(certificate.image, "Certificate: " + certificate.title)}

        <div class="cert-text">

          <strong>${esc(certificate.title)}</strong>

          <span>${esc(certificate.issuer)} · ${esc(certificate.date)}</span>

        </div>

      </button>

    `).join("");


  /* =====================================================
     7. EDUCATION
     ===================================================== */

  $("#educationBox").innerHTML =

    SITE.education.map((education, index) => `

      <article class="card job reveal" style="--i:${index}">

        <p class="eyebrow">${esc(education.level)}</p>

        <h3>${esc(education.degree)}</h3>

        <p class="meta">
          ${esc(education.school)}${education.location ? ` · ${esc(education.location)}` : ""}
        </p>

        ${education.years ? `<p>${esc(education.years)}</p>` : ""}

        <p class="education-detail">${esc(education.detail)}</p>

        ${
          education.subjects && education.subjects.length
            ? `
              <h4 class="subject-heading">Main Subjects</h4>
              ${tags(education.subjects)}
            `
            : ""
        }

      </article>

    `).join("");


  /* =====================================================
     8. CONTACT: Email, LinkedIn and GitHub
     ===================================================== */

  const contact = SITE.contact;

  function contactCard(label, text, href, extra = "") {

    const validUrl = safeUrl(href);

    if (!validUrl) return "";

    return `
      <a class="reveal" href="${validUrl}" ${extra}>
        <small>${esc(label)}</small>
        <span>${esc(text)}</span>
      </a>
    `;
  }

  $("#contactGrid").innerHTML =

    contactCard(
      "Email",
      contact.email,
      contact.email ? "mailto:" + contact.email : ""
    ) +

    contactCard(
      "LinkedIn",
      "Connect with me",
      contact.linkedin,
      'target="_blank" rel="noopener noreferrer"'
    ) +

    contactCard(
      "GitHub",
      "View my repositories",
      contact.github,
      'target="_blank" rel="noopener noreferrer"'
    );


  /* ---------- FOOTER ---------- */

  $("#year").textContent = new Date().getFullYear();
  $("#footName").textContent = SITE.name;


  /* =====================================================
     9. PROJECT AND CERTIFICATE POPUPS
     ===================================================== */

  const modal = $("#modal");
  const modalBody = $("#modalBody");
  const closeButton = $("#modalClose");

  function openModal(content) {
    modalBody.innerHTML = content;
    modal.showModal();
    document.body.style.overflow = "hidden";
    modal.scrollTop = 0;
  }

  function closeModal() {
    if (modal.open) modal.close();
  }

  modal.addEventListener("close", () => {
    document.body.style.overflow = "";
  });

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });


  /* ---------- PROJECT POPUP ---------- */

  function projectModal(project) {

    const screenshots = project.images.map(item => `
      <figure>
        <a href="${safeUrl(item.src)}" target="_blank" rel="noopener noreferrer">
          ${image(item.src, item.caption)}
        </a>
        <figcaption>${esc(item.caption)}</figcaption>
      </figure>
    `).join("");

    const kpis = project.kpis.map(item => `
      <div>
        <strong>${esc(item[1])}</strong>
        <span>${esc(item[0])}</span>
      </div>
    `).join("");

    return `

      <p class="eyebrow">${project.tags.slice(0, 4).map(esc).join(" · ")}</p>

      <h3>${esc(project.title)}</h3>

      <p>${esc(project.short)}</p>

      <div class="kpis">${kpis}</div>

      <div class="shots">${screenshots}</div>

      <div class="m-grid">

        <div>
          <h4>${esc(project.overviewTitle)}</h4>
          <p>${esc(project.overview)}</p>

          <h4>${esc(project.stepsTitle)}</h4>
          ${list(project.steps)}
        </div>

        <div>
          <h4>Key Findings</h4>
          ${list(project.findings)}

          <h4>Technologies Used</h4>
          ${tags(project.tags)}
        </div>

      </div>

      <div class="actions">

        <a class="btn primary" href="${safeUrl(project.github)}" target="_blank" rel="noopener noreferrer">
          View GitHub Repository ↗
        </a>

        ${
          project.liveUrl
            ? `
              <a class="btn" href="${safeUrl(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
                View Live Project ↗
              </a>
            `
            : ""
        }

      </div>

    `;
  }


  /* ---------- CERTIFICATE POPUP ---------- */

  function certificateModal(certificate) {

    const verification = certificate.verify
      ? `
        <a class="btn primary" href="${safeUrl(certificate.verify)}" target="_blank" rel="noopener noreferrer">
          Verify Certificate ↗
        </a>
      `
      : "";

    return `

      <div class="cert-view">

        <p class="eyebrow">${esc(certificate.issuer)} · ${esc(certificate.date)}</p>

        <h3>${esc(certificate.title)}</h3>

        <a href="${safeUrl(certificate.image)}" target="_blank" rel="noopener noreferrer">
          ${image(certificate.image, "Certificate: " + certificate.title)}
        </a>

        ${verification}

      </div>

    `;
  }


  /* ---------- POPUP CLICK EVENTS ---------- */

  document.addEventListener("click", event => {

    const projectButton = event.target.closest("[data-open]");

    if (projectButton) {

      const project = SITE.projects.find(item => item.id === projectButton.dataset.open);

      if (project) openModal(projectModal(project));

      return;
    }

    const certificateButton = event.target.closest("[data-cert]");

    if (certificateButton) {

      const certificate = SITE.certificates[Number(certificateButton.dataset.cert)];

      if (certificate) openModal(certificateModal(certificate));
    }

  });


  /* =====================================================
     10. SCROLL ANIMATION AND ACTIVE NAVIGATION
     ===================================================== */

  if ("IntersectionObserver" in window) {

    const fadeObserver = new IntersectionObserver(

      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            fadeObserver.unobserve(entry.target);
          }
        });
      },

      { threshold: 0.12 }

    );

    $$(".reveal").forEach(element => fadeObserver.observe(element));

    const navigationLinks = $$(".nav a");

    const sectionObserver = new IntersectionObserver(

      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
              link.classList.toggle("active", link.hash === "#" + entry.target.id);
            });
          }
        });
      },

      { rootMargin: "-35% 0px -55% 0px" }

    );

    $$("main section").forEach(section => sectionObserver.observe(section));

  } else {

    $$(".reveal").forEach(element => element.classList.add("in"));

  }

})();
