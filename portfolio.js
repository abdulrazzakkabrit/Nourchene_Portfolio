/* ---------------- data ---------------- */
const DATA = {
  skills: [
    { icon:"code", fr:"Langages", en:"Languages",
      items:["Python","Java","C","PHP","Dart","R","JavaScript","TypeScript"] },
    { icon:"web", fr:"Web & Frameworks", en:"Web & Frameworks",
      items:["React","Angular","Node.js","Express","Spring Boot","Django","Flask","FastAPI","ASP.NET",".NET","Flutter"] },
    { icon:"db", fr:"Bases de données", en:"Databases",
      items:["MySQL","PostgreSQL","MongoDB","Neo4j","SQL Server","pgvector"] },
    { icon:"ai", fr:"IA / Data & Outils", en:"AI / Data & Tools",
      items:["RAG","LLM","NLP","Vector Search","Docker","GitHub","Postman","Redis","LDAP / Active Directory"] },
  ],
  soft: {
    fr:["Résolution de problèmes","Pensée analytique","Travail en équipe","Communication","Gestion du temps","Adaptabilité","Sens du détail","Coordination de projet"],
    en:["Problem solving","Analytical thinking","Teamwork","Communication","Time management","Adaptability","Attention to detail","Project coordination"]
  },
  experience: [
    { id:"oasis", role_fr:"Stagiaire Développeur Full-Stack & IA", role_en:"Full-Stack & AI Developer Intern",
      co:"OASIS — Poulina Group Holding", date_fr:"Juil 2026 – Août 2026", date_en:"Jul 2026 – Aug 2026",
      pts_fr:[
        "Conception et développement de « DPG Connect », plateforme web interne de gestion des services informatiques (ITSM).",
        "Application Full-Stack (React, Node.js/Express, PostgreSQL, Docker) avec authentification LDAP/Active Directory et gestion des rôles (RBAC).",
        "Circuit d'approbation multi-niveaux avec signature électronique et génération de PDF.",
        "Assistant IA basé sur le RAG (LLM + recherche vectorielle pgvector) et agent Python de vérification automatique des postes."],
      pts_en:[
        "Designed and built “DPG Connect”, an internal IT service management (ITSM) web platform.",
        "Full-stack app (React, Node.js/Express, PostgreSQL, Docker) with LDAP/Active Directory auth and role-based access control (RBAC).",
        "Multi-level approval workflow with electronic signature and PDF generation.",
        "RAG-based AI assistant (LLM + pgvector similarity search) and a Python agent for automated workstation checks."],
      tags:["React","Node.js","PostgreSQL","Docker","RAG","pgvector","Python"] },
    { id:"bh", role_fr:"Stagiaire Développeur Logiciel", role_en:"Software Developer Intern",
      co:"BH Assurance", date_fr:"Juil 2025 – Août 2025", date_en:"Jul 2025 – Aug 2025",
      pts_fr:[
        "Conception et développement de « BH Congé », plateforme web de gestion des congés.",
        "Application Full-Stack (Flask, Angular, SQL Server via SSMS) pour digitaliser les demandes de congé.",
        "Authentification, gestion des rôles et départements, types de congés et validation hiérarchique."],
      pts_en:[
        "Designed and built “BH Congé”, a web platform for employee leave management.",
        "Full-stack app (Flask, Angular, SQL Server via SSMS) to digitalise leave requests.",
        "Authentication, role and department management, leave types and hierarchical approval."],
      tags:["Flask","Angular","SQL Server"] },
    { id:"ads", role_fr:"Stagiaire IA — NLP & RAG", role_en:"AI Intern — NLP & RAG",
      co:"Ads Valley", date_fr:"Jan 2024 – Mai 2024", date_en:"Jan 2024 – May 2024",
      pts_fr:[
        "Collecte, nettoyage et préparation de données juridiques pour l'entraînement de modèles NLP.",
        "Chatbot juridique basé sur le RAG (LLM + base documentaire) pour des réponses contextualisées.",
        "Application Full-Stack IA (FastAPI backend, Angular frontend) pour l'interaction avec le chatbot."],
      pts_en:[
        "Collected, cleaned and prepared legal datasets for NLP model training.",
        "Legal chatbot based on RAG (LLM + document knowledge base) for contextualised answers.",
        "Full-stack AI app (FastAPI backend, Angular frontend) to interact with the chatbot."],
      tags:["Python","FastAPI","Angular","RAG","NLP","LLM"] },
    { id:"cni", role_fr:"Stagiaire Développeur Full-Stack", role_en:"Full-Stack Developer Intern",
      co:"Centre National de l'Informatique (CNI)", date_fr:"Juil 2023 – Août 2023", date_en:"Jul 2023 – Aug 2023",
      pts_fr:[
        "Plateforme web de gestion des formations en architecture Full-Stack.",
        "Application complète (Angular, Spring Boot, MongoDB) pour la gestion des formations et des inscriptions.",
        "Inscription aux formations, administration et suivi des participants."],
      pts_en:[
        "Full-stack web platform for training course management.",
        "Complete app (Angular, Spring Boot, MongoDB) for managing courses and registrations.",
        "Course enrolment, administration and participant tracking."],
      tags:["Angular","Spring Boot","MongoDB","Java"] },
    { id:"telecom", role_fr:"Stagiaire Développeur Full-Stack", role_en:"Full-Stack Developer Intern",
      co:"Telecom for Future", date_fr:"Juin 2023", date_en:"Jun 2023",
      pts_fr:[
        "Plateforme web de mise en relation entre laboratoires et entreprises.",
        "Application Full-Stack (Angular, Spring Boot, MongoDB) pour gérer les demandes d'analyses médicales.",
        "Gestion des comptes, publication des besoins, soumission de propositions et suivi."],
      pts_en:[
        "Web platform connecting laboratories and companies.",
        "Full-stack app (Angular, Spring Boot, MongoDB) to manage medical analysis requests.",
        "Account management, needs publication, proposal submission and tracking."],
      tags:["Angular","Spring Boot","MongoDB","Java"] },
  ],
  projects: [
    { kicker:"Machine Learning", name:"FitPredict", url:"https://github.com/Nourchenne/FitPredict",
      fr:"Modèle de machine learning qui prédit le niveau d'obésité d'une personne à partir de ses habitudes alimentaires, de son activité physique et de son mode de vie.",
      en:"Machine-learning model predicting a person's obesity level from their eating habits, physical activity and lifestyle.",
      tags:["Machine Learning","TypeScript","Data"] },
    { kicker:"IA · RAG", name:"Nutritionist Chatbot", url:"https://github.com/Nourchenne/nutritionist_chatbot",
      fr:"Chatbot nutritionniste basé sur le RAG (Retrieval-Augmented Generation) pour fournir des réponses fiables et contextualisées.",
      en:"Nutritionist chatbot built on RAG (Retrieval-Augmented Generation) to deliver reliable, contextualised answers.",
      tags:["Python","RAG","LLM","Jupyter"] },
    { kicker:".NET · C#", name:"Smart Parking", url:"https://github.com/Nourchenne/smart-parking",
      fr:"Application .NET de réservation de places de parking en ligne : recherche de places et gestion des réservations.",
      en:".NET web app for booking parking spots online: spot search and reservation management.",
      tags:["C#",".NET","ASP.NET"] },
    { kicker:"Full-Stack", name:"BuildLink", url:"https://github.com/Nourchenne/BuildLink",
      fr:"Plateforme mettant en relation fournisseurs, architectes et clients : le client trouve l'architecte et les fournisseurs adaptés à son projet de construction.",
      en:"Platform connecting suppliers, architects and clients: clients find the right architect and suppliers for their construction project.",
      tags:["Full-Stack","Web"] },
    { kicker:"Full-Stack", name:"SkillSwap", url:"https://github.com/Nourchenne/SkillSwap",
      fr:"Plateforme d'échange de compétences entre utilisateurs : profils, offres de compétences et mise en relation.",
      en:"Skill-exchange platform between users: profiles, skill listings and matching.",
      tags:["Python","Web"] },
    { kicker:"Java · Spring Boot", name:"Kidzy", url:"https://github.com/Nourchenne/kidzy-springboot",
      fr:"Plateforme de mise en relation entre baby-sitters et parents : recherche, profils et prise de contact.",
      en:"Platform connecting babysitters and parents: search, profiles and contact.",
      tags:["Java","Spring Boot","Web"] },
  ],
  education: [
    { school:"TEK-UP University — Tunisie", deg_fr:"Diplôme d'ingénieur en informatique — Data Science & IA", deg_en:"Computer Engineering Degree — Data Science & AI", date_fr:"Sep 2024 – Prévu Jun 2027", date_en:"Sep 2024 – Expected Jun 2027" },
    { school:"ISTIC — Tunisie", deg_fr:"Licence en Génie Logiciel et Systèmes d'Information", deg_en:"Bachelor's in Software Engineering & Information Systems", date_fr:"Sep 2021 – Jun 2024", date_en:"Sep 2021 – Jun 2024" },
    { school:"Lycée Borj Cedria — Tunisie", deg_fr:"Baccalauréat Mathématiques", deg_en:"Baccalaureate in Mathematics", date_fr:"Jul 2021", date_en:"Jul 2021" },
  ],
  certs: [
    { name:"Big Data Engineer Certificate", org_fr:"IBM · En ligne", org_en:"IBM · Online" },
    { name:"Statut National de l'Étudiant Entrepreneur (SNEE)", org_fr:"PEEC — Programme Étudiant Entrepreneur de Carthage", org_en:"PEEC — Carthage Student Entrepreneur Programme" },
  ]
};

const I18N = {
  fr:{ nav_about:"À propos",nav_skills:"Compétences",nav_exp:"Expérience",nav_proj:"Projets",nav_edu:"Parcours",nav_contact:"Contact",
    hero_projects:"Explorer mes projets",hero_internships:"Stages",hero_experience:"Découvrir mes réalisations",
    hero_personal:"Projets personnels",hero_view_all:"Parcourir tous les projets",
    orb_title:"Projets en vedette",orb_description:"Survolez le cadre ou touchez-le, puis choisissez l’étoile d’un projet.",
    role:"Élève-ingénieure en Data Science & Intelligence Artificielle",
    lede:"Je conçois des applications full-stack et des systèmes d'IA — de la donnée brute jusqu'à des assistants intelligents basés sur le RAG et le NLP.",
    cta_contact:"Me contacter",cta_cv:"Télécharger le CV",
    about_h:"À propos",
    about_1:"Élève-ingénieure en 3ᵉ année du cycle d'ingénieur en informatique, spécialité Data Science & Intelligence Artificielle à TEK-UP University (diplôme prévu en 2027), et titulaire d'une licence en Génie Logiciel et Systèmes d'Information.",
    about_2:"À travers cinq stages, j'ai construit des applications web complètes et des systèmes d'IA en conditions réelles : plateformes ITSM et de gestion RH, chatbots juridiques basés sur le RAG, agents Python et pipelines de données. J'aime prendre un problème métier et le mener jusqu'à un produit fonctionnel, testé et utile.",
    about_3:"Rigoureuse, organisée et rapide à m'adapter, je cherche un stage ou une première expérience où contribuer à des projets Data / IA ou Full-Stack ambitieux.",
    f_loc:"Localisation",f_focus:"Domaines",f_focus_v:"Data Science, IA, Full-Stack",f_grad:"Diplôme prévu",f_lang:"Langues",f_lang_v:"Arabe, Français, Anglais",f_status:"Statut",f_status_v:"Ouverte aux stages & emplois",
    skills_h:"Compétences techniques",soft_h:"Savoir-être",
    exp_h:"Expérience",
    proj_h:"Projets personnels",proj_sub:"Projets réalisés en autonomie — code public sur GitHub. Cliquez sur une carte pour voir le dépôt.",
    proj_gh:"Voir tous mes projets sur GitHub",
    edu_h:"Formation",cert_h:"Certifications",
    contact_h:"Travaillons ensemble",
    contact_p:"Vous recrutez un profil Data / IA ou Full-Stack — pour un stage ou un poste, sur site ou à distance ? Je suis ouverte aux opportunités à l'international et ravie d'échanger sur votre projet.",
    foot:"Conçu & développé par Nourchene Dridi" },
  en:{ nav_about:"About",nav_skills:"Skills",nav_exp:"Experience",nav_proj:"Projects",nav_edu:"Background",nav_contact:"Contact",
    hero_projects:"Explore my projects",hero_internships:"Internships",hero_experience:"Explore the systems I built",
    hero_personal:"Personal projects",hero_view_all:"Browse the project library",
    orb_title:"Featured projects",orb_description:"Hover over the frame or tap it, then choose a project star.",
    role:"Data Science & Artificial Intelligence Engineering Student",
    lede:"I build full-stack applications and AI systems — from raw data all the way to intelligent assistants powered by RAG and NLP.",
    cta_contact:"Get in touch",cta_cv:"Download CV",
    about_h:"About",
    about_1:"Third-year computer engineering student specialising in Data Science & Artificial Intelligence at TEK-UP University (graduating 2027), holding a Bachelor's degree in Software Engineering and Information Systems.",
    about_2:"Across five internships I have built complete web applications and AI systems in real conditions: ITSM and HR platforms, RAG-based legal chatbots, Python agents and data pipelines. I like taking a business problem and carrying it through to a working, tested, useful product.",
    about_3:"Rigorous, organised and quick to adapt, I'm looking for an internship or first role contributing to ambitious Data / AI or Full-Stack projects.",
    f_loc:"Location",f_focus:"Focus",f_focus_v:"Data Science, AI, Full-Stack",f_grad:"Graduating",f_lang:"Languages",f_lang_v:"Arabic, French, English",f_status:"Status",f_status_v:"Open to internships & jobs",
    skills_h:"Technical skills",soft_h:"Soft skills",
    exp_h:"Experience",
    proj_h:"Personal projects",proj_sub:"Projects built independently — public code on GitHub. Click a card to open the repository.",
    proj_gh:"See all my projects on GitHub",
    edu_h:"Education",cert_h:"Certifications",
    contact_h:"Let's work together",
    contact_p:"Hiring a Data / AI or Full-Stack profile — for an internship or a full-time role, on-site or remote? I'm open to opportunities worldwide and would love to hear about your project.",
    foot:"Designed & built by Nourchene Dridi" }
};

const ICONS = {
  code:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  web:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>',
  db:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>',
  ai:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><path d="M9 15h6"/></svg>'
};

let LANG = "en";

function chip(t){ return '<span class="chip">'+t+'</span>'; }

const timeline = document.getElementById("timeline");
let pinnedExperience = location.hash.startsWith("#experience-") ? location.hash.slice(1) : null;
let hoveredExperience = null;
let openExperience = null;
let experiencePreview;
let experienceHint;
let experienceRows = new Map();
let experienceEnterTimer;
let experienceLeaveTimer;

function updateExperience() {
  const selection = hoveredExperience || pinnedExperience;
  openExperience = experienceRows.has(selection) ? selection : null;
  experiencePreview.classList.toggle("has-selection", Boolean(openExperience));
  experienceHint.classList.toggle("is-active", !openExperience);
  experienceHint.setAttribute("aria-hidden", String(Boolean(openExperience)));
  for (const [id, { toggle, details }] of experienceRows) {
    const expanded = id === openExperience;
    toggle.setAttribute("aria-expanded", String(expanded));
    details.classList.toggle("is-active", expanded);
    details.setAttribute("aria-hidden", String(!expanded));
    details.inert = !expanded;
    details.tabIndex = expanded ? 0 : -1;
  }
}

function showExperience(id) {
  window.clearTimeout(experienceEnterTimer);
  window.clearTimeout(experienceLeaveTimer);
  pinnedExperience = id;
  hoveredExperience = null;
  updateExperience();
}

function experienceDetailsHaveFocus() {
  const active = document.activeElement;
  return experiencePreview.contains(active) && active.matches(":focus-visible");
}

function closeExperienceAfterHover() {
  window.clearTimeout(experienceEnterTimer);
  window.clearTimeout(experienceLeaveTimer);
  if (!hoveredExperience) return;
  experienceLeaveTimer = window.setTimeout(() => {
    if (experienceDetailsHaveFocus()) return;
    hoveredExperience = null;
    updateExperience();
  }, 340);
}

function renderExperience() {
  const rows = DATA.experience.map(e => {
    const id = "experience-" + e.id;
    return '<article class="tl-item" data-reveal="up" id="'+id+'">'+
      '<h3 class="tl-heading"><button type="button" class="tl-toggle" id="'+id+'-toggle" aria-expanded="false" aria-controls="'+id+'-details">'+
      '<span class="tl-role">'+e["role_"+LANG]+'</span> <span class="tl-co">'+e.co+'</span><span class="tl-chevron" aria-hidden="true"></span></button></h3>'+
      '</article>';
  }).join("");
  const panels = DATA.experience.map(e => {
    const id = "experience-" + e.id;
    return '<div class="tl-details" id="'+id+'-details" role="region" aria-labelledby="'+id+'-toggle" aria-hidden="true" inert>'+
      '<h3 class="tl-detail-title">'+e.co+'</h3><div class="tl-date">'+e["date_"+LANG]+'</div>'+
      '<ul>'+e["pts_"+LANG].map(p=>'<li>'+p+'</li>').join("")+'</ul>'+
      '<div class="tl-tags">'+e.tags.map(chip).join("")+'</div></div>';
  }).join("");
  const previewHeading = LANG === "fr" ? "Détails du stage" : "Internship details";
  const previewInstruction = LANG === "fr" ? "Choisissez un stage pour découvrir les missions et les technologies utilisées." : "Choose an internship to see the work and technologies involved.";
  timeline.innerHTML = '<div class="tl-list">'+rows+'</div><div class="tl-preview">'+
    '<div class="tl-preview-hint is-active"><h3 class="tl-detail-title">'+previewHeading+'</h3><p>'+previewInstruction+'</p></div>'+
    panels+'</div>';
  experiencePreview = timeline.querySelector(".tl-preview");
  experienceHint = timeline.querySelector(".tl-preview-hint");
  experienceRows = new Map();

  for (const row of timeline.querySelectorAll(".tl-item")) {
    const toggle = row.querySelector(".tl-toggle");
    const details = document.getElementById(toggle.getAttribute("aria-controls"));
    experienceRows.set(row.id, { toggle, details });
    row.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse" || experienceDetailsHaveFocus()) return;
      window.clearTimeout(experienceEnterTimer);
      window.clearTimeout(experienceLeaveTimer);
      experienceEnterTimer = window.setTimeout(() => {
        hoveredExperience = row.id;
        updateExperience();
      }, 140);
    });
    row.addEventListener("pointerleave", event => {
      if (event.pointerType === "mouse") closeExperienceAfterHover();
    });
    toggle.addEventListener("click", () => {
      showExperience(pinnedExperience === row.id ? null : row.id);
    });
  }
  experiencePreview.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") window.clearTimeout(experienceLeaveTimer);
  });
  experiencePreview.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") closeExperienceAfterHover();
  });
  experiencePreview.addEventListener("focusout", event => {
    if (!experiencePreview.contains(event.relatedTarget) && !timeline.matches(":hover")) closeExperienceAfterHover();
  });
  showExperience(pinnedExperience);
}

function showLinkedExperience(hash) {
  const id = hash.slice(1);
  if (experienceRows.has(id)) showExperience(id);
}
window.addEventListener("hashchange", () => showLinkedExperience(location.hash));
document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#experience-"]');
  if (link && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    showLinkedExperience(link.hash);
  }
});
window.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented || !openExperience) return;
  if (!timeline.contains(document.activeElement) && !hoveredExperience) return;
  if (experiencePreview.contains(document.activeElement)) {
    experienceRows.get(openExperience).toggle.focus({ preventScroll: true });
  }
  showExperience(null);
});

function render(){
  // static i18n
  document.querySelectorAll("[data-i]").forEach(el=>{
    const k = el.getAttribute("data-i");
    if(I18N[LANG][k]!==undefined) el.textContent = I18N[LANG][k];
  });
  document.documentElement.lang = LANG;
  renderHeroSkills();

  // skills
  document.getElementById("skillCats").innerHTML = DATA.skills.map((c, i)=>
    '<div class="skill-card" data-reveal="'+(i % 2 ? "right" : "left")+'"><h3><span class="ic">'+ICONS[c.icon]+'</span>'+c[LANG]+'</h3><div class="chips">'+
    c.items.map(chip).join("")+'</div></div>').join("");
  document.getElementById("softRow").innerHTML = DATA.soft[LANG].map(s=>'<span class="soft">'+s+'</span>').join("");

  renderExperience();

  // projects
  const repoIco = '<svg class="proj-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  document.getElementById("projGrid").innerHTML = DATA.projects.map((p, index)=>{
    const inner = '<div class="proj-kicker mono">'+p.kicker+'</div><h3>'+p.name+repoIco+'</h3><p>'+p[LANG]+
      '</p><div class="tl-tags">'+p.tags.map(chip).join("")+'</div>';
    const reveal = ' data-reveal="' + (index % 2 ? 'right' : 'left') + '"';
    return p.url
      ? '<a class="proj proj-link"'+reveal+' href="'+p.url+'" target="_blank" rel="noopener">'+inner+'</a>'
      : '<div class="proj"'+reveal+'>'+inner+'</div>';
  }).join("");

  // education
  document.getElementById("eduList").innerHTML = DATA.education.map(e=>
    '<div class="edu-item"><h3>'+e.school+'</h3><div class="edu-meta">'+e["deg_"+LANG]+
    '</div><div class="edu-date">'+e["date_"+LANG]+'</div></div>').join("");

  // certs
  document.getElementById("certList").innerHTML = DATA.certs.map(c=>
    '<div class="cert-item"><h3>'+c.name+'</h3><p>'+c["org_"+LANG]+'</p></div>').join("");

  // CV link per language
  const cv = LANG==="fr" ? "Nourchene_Dridi_CV_sans_photo.pdf" : "Nourchene_Dridi_CV_EN_no_photo.pdf";
  ["cvBtn","cvBtn2","cvBtn3"].forEach(id=>{ const el=document.getElementById(id); if(el) el.setAttribute("href", cv); });
}

const heroTags = {
  en: [["Data science", "RAG", "Machine learning", "NLP", "AI engineering"], ["Python", "FastAPI", "Full-stack", "React", "PostgreSQL", "Docker"]],
  fr: [["Science des données", "RAG", "Machine learning", "TAL", "Ingénierie IA"], ["Python", "FastAPI", "Full-stack", "React", "PostgreSQL", "Docker"]]
};
const skillsReel = document.getElementById("hero-skills");
function renderHeroSkills(){
  skillsReel.setAttribute("aria-label", LANG === "fr" ? "Domaines de compétence" : "Areas of expertise");
  const lines = heroTags[LANG].map((tags, index) => {
    const row = document.createElement("div");
    row.className = "skills-reel-track" + (index === 1 ? " skills-reel-reverse" : "");
    const group = document.createElement("ul");
    for (const tag of tags) {
      const item = document.createElement("li");
      item.textContent = tag;
      group.append(item);
    }
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    row.append(group, duplicate);
    return row;
  });
  skillsReel.replaceChildren(...lines);
}

function setLang(l){
  if ((l !== "en" && l !== "fr") || l === LANG) return;
  LANG = l;
  for (const button of [document.getElementById("lfr"), document.getElementById("len")]) {
    const current = button.lang === l;
    button.classList.toggle("on", current);
    button.setAttribute("aria-pressed", String(current));
  }
  render();
  document.dispatchEvent(new Event("portfolio:language"));
}

document.getElementById("internship-count").textContent = DATA.experience.length;
document.getElementById("project-count").textContent = DATA.projects.length;
for (const button of document.querySelectorAll("#len, #lfr")) {
  button.addEventListener("click", () => setLang(button.lang));
}
document.getElementById("yr").textContent = new Date().getFullYear();
render();
