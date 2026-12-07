(() => {
  const mount = document.getElementById("experience-visuals");
  if (!mount || typeof DATA === "undefined" || !DATA.experience.length) return;

  const copy = {
    en: {
      builds: "Internship projects",
      choose: "Explore an internship project",
      workflow: "Project workflow",
      stack: "Technologies used",
      roleDetails: "See my role at this company",
      technologies: "Core technologies",
      impact: "My impact through the years",
      graphHint: "Choose a year to see what my work made possible.",
      chooseMilestone: "Choose an internship milestone",
      otherTools: "Other tools",
      showMore: "See more",
      showLess: "Show less",
    },
    fr: {
      builds: "Projets de stage",
      choose: "Explorer un projet de stage",
      workflow: "Étapes du projet",
      stack: "Technologies utilisées",
      roleDetails: "Voir mon rôle dans cette entreprise",
      technologies: "Technologies clés",
      impact: "Mes réalisations au fil des années",
      graphHint: "Choisissez une année pour découvrir les résultats de mon travail.",
      chooseMilestone: "Choisir un stage",
      otherTools: "Autres outils",
      showMore: "Voir plus",
      showLess: "Voir moins",
    },
  };

  const rolesByTool = new Map();
  for (const role of DATA.experience) {
    for (const tool of new Set(role.tags)) {
      if (!rolesByTool.has(tool)) rolesByTool.set(tool, []);
      rolesByTool.get(tool).push(role);
    }
  }

  const tools = [...rolesByTool.entries()]
    .map(([name, roles]) => ({ name, roles }))
    .sort((a, b) => b.roles.length - a.roles.length || a.name.localeCompare(b.name));

  const coreTools = tools.filter(tool => tool.roles.length >= 2);
  const otherTools = tools.filter(tool => tool.roles.length < 2);
  let showAll = false;

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  const builds = {
    oasis: {
      en: {
        name: "DPG Connect",
        summary: "Internal IT requests, from review to signed PDF.",
        steps: ["Review the request", "Collect approvals and signatures", "Generate the PDF"],
        implementation: "I built the approval workflow into an IT service platform. LDAP and Active Directory handle sign-in, and role-based permissions control access.",
      },
      fr: {
        name: "DPG Connect",
        summary: "Demandes informatiques, de la revue au PDF signé.",
        steps: ["Examiner la demande", "Recueillir les validations et signatures", "Générer le PDF"],
        implementation: "J’ai intégré ce circuit de validation à une plateforme de services informatiques. L’authentification repose sur LDAP et Active Directory, et les rôles déterminent les droits d’accès.",
      },
    },
    bh: {
      en: {
        name: "BH Congé",
        summary: "Leave requests and approvals in one place.",
        steps: ["Choose a leave type", "Submit the request", "Review it through the approval hierarchy"],
        implementation: "I built the request and approval flow with Angular and Flask. SQL Server stores the leave requests, and the application manages roles and departments.",
      },
      fr: {
        name: "BH Congé",
        summary: "Les demandes de congé et leur validation au même endroit.",
        steps: ["Choisir un type de congé", "Déposer la demande", "La soumettre à la validation hiérarchique"],
        implementation: "J’ai développé le circuit de demande et de validation avec Angular et Flask. Les demandes sont stockées dans SQL Server, et l’application gère les rôles et les départements.",
      },
    },
    ads: {
      en: {
        name: "Legal RAG chatbot",
        summary: "Legal answers grounded in source documents.",
        steps: ["Ask a question", "Retrieve relevant passages", "Generate an answer using those passages"],
        implementation: "I prepared the legal data and built the Angular interface and FastAPI backend. Retrieved documents give the language model context for its answer.",
      },
      fr: {
        name: "Chatbot juridique RAG",
        summary: "Des réponses juridiques fondées sur les documents sources.",
        steps: ["Poser une question", "Rechercher les passages pertinents", "Rédiger la réponse à partir de ces passages"],
        implementation: "J’ai préparé les données juridiques et développé l’interface Angular et le backend FastAPI. Les documents retrouvés fournissent au modèle le contexte de sa réponse.",
      },
    },
    cni: {
      en: {
        name: "Training management",
        summary: "Course registrations and participant tracking.",
        steps: ["Manage a course", "Register participants", "Track enrolments"],
        implementation: "I built a course management application with an Angular interface, a Spring Boot backend and MongoDB for course and registration data.",
      },
      fr: {
        name: "Gestion des formations",
        summary: "Gestion des formations et suivi des inscriptions.",
        steps: ["Gérer une formation", "Inscrire les participants", "Suivre les inscriptions"],
        implementation: "J’ai développé une application de gestion des formations avec une interface Angular, un backend Spring Boot et MongoDB pour les données de formation et d’inscription.",
      },
    },
    telecom: {
      en: {
        name: "Lab request platform",
        summary: "A shared space for companies and medical labs.",
        steps: ["Publish an analysis request", "Submit a proposal", "Track the request"],
        implementation: "I built a full-stack platform connecting companies and laboratories. The application handles accounts, requests and proposals with Angular, Spring Boot and MongoDB.",
      },
      fr: {
        name: "Demandes d’analyses",
        summary: "Un espace partagé pour les entreprises et les laboratoires.",
        steps: ["Publier un besoin d’analyse", "Soumettre une proposition", "Suivre la demande"],
        implementation: "J’ai développé une plateforme qui met en relation entreprises et laboratoires. L’application gère les comptes, les demandes et les propositions avec Angular, Spring Boot et MongoDB.",
      },
    },
  };
  const rolesWithBuilds = DATA.experience.filter(role => builds[role.id]);
  let selectedRole = rolesWithBuilds[0];

  const diagramIcons = {
    file: "M6 3h8l4 4v14H6z M14 3v5h4 M9 13h6 M9 16h4",
    sign: "M4 20l5-1 12-12-4-4L5 15z M14 6l4 4",
    check: "M4 12l5 5L20 6",
    calendar: "M3 6h18v15H3z M3 10h18 M7 3v6 M17 3v6 M8 15h3",
    send: "M3 10l18-7-6 18-4-8z M11 13L21 3",
    chat: "M3 4h18v13H9l-6 4z M7 9h10 M7 12h6",
    search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M15 15l6 6",
    book: "M12 6c-3-2-6-2-10-2v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2z M12 6v14",
    person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2a8 7 0 0 1 16 0v2",
    list: "M8 6h13 M8 12h13 M8 18h13 M3 6h1 M3 12h1 M3 18h1",
    lab: "M8 3h8 M10 3v7L4 20h16l-6-10V3 M7 16h10",
  };
  const diagrams = {
    oasis: ["file", "sign", "file"], bh: ["calendar", "send", "check"],
    ads: ["chat", "search", "book"], cni: ["book", "person", "list"],
    telecom: ["lab", "send", "list"],
  };
  function diagramIcon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(ns, "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", diagramIcons[name]);
    icon.append(path);
    return icon;
  }

  function buildCard(t, lang) {
    const panel = element("article", "experience-card experience-build");
    const title = element("h3", "experience-card-title", t.builds);
    const tabs = element("div", "build-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", t.choose);
    const story = element("div", "build-story");
    story.id = "internship-story";
    story.tabIndex = 0;
    story.setAttribute("role", "tabpanel");

    function showBuild(role) {
      selectedRole = role;
      const content = builds[role.id][lang];
      const icons = diagrams[role.id];
      for (const tab of tabs.children) {
        const active = tab.id === "build-tab-" + role.id;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      }
      story.setAttribute("aria-labelledby", "build-tab-" + role.id);
      panel.dataset.project = role.id;
      const cover = element("div", "build-cover");
      const heading = element("div", "build-headline");
      heading.append(element("p", "build-date", role["date_" + lang]),
        element("h4", "build-name", content.name), element("p", "build-summary", content.summary));
      const print = element("div", "build-print");
      print.setAttribute("aria-hidden", "true");
      print.append(diagramIcon(icons[0]));
      cover.append(heading, print);
      const steps = element("ol", "build-steps");
      steps.setAttribute("aria-label", t.workflow);
      content.steps.forEach((value, index) => {
        const step = element("li", "build-step");
        step.append(diagramIcon(icons[index]), element("span", "", value));
        steps.append(step);
      });
      const stack = element("ul", "build-stack");
      stack.setAttribute("aria-label", t.stack);
      for (const tag of role.tags) stack.append(element("li", "", tag));
      const link = element("a", "build-link", role.co);
      link.setAttribute("aria-label", t.roleDetails + " · " + role.co);
      link.href = "#experience-" + role.id;
      story.replaceChildren(cover, steps, element("p", "build-implementation", content.implementation), stack, link);
    }

    for (const [index, role] of rolesWithBuilds.entries()) {
      const tab = element("button", "build-tab", outcomes[role.id].company);
      tab.type = "button";
      tab.id = "build-tab-" + role.id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-label", role.co + " · " + builds[role.id][lang].name);
      tab.setAttribute("aria-controls", story.id);
      tab.addEventListener("click", () => showBuild(role));
      tab.addEventListener("keydown", event => {
        const count = rolesWithBuilds.length;
        const next = { ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count, Home: 0, End: count - 1 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        showBuild(rolesWithBuilds[next]);
        tabs.children[next].focus();
      });
      tabs.append(tab);
    }
    panel.append(title, tabs, story);
    showBuild(selectedRole);
    return panel;
  }

  const outcomes = {
    telecom: {
      company: "Telecom for Future",
      en: "Companies could publish medical analysis requests, and laboratories could submit proposals through the same platform.",
      fr: "Les entreprises pouvaient publier leurs demandes d’analyses médicales et les laboratoires y répondre sur la même plateforme.",
    },
    cni: {
      company: "CNI",
      en: "Course administrators could register participants and track enrolments alongside the courses they managed.",
      fr: "Les responsables pouvaient inscrire les participants et suivre les inscriptions depuis l’application de gestion des formations.",
    },
    ads: {
      company: "Ads Valley",
      en: "The legal chatbot could retrieve relevant passages from a document collection and use them to answer a question.",
      fr: "Le chatbot juridique pouvait rechercher les passages pertinents dans un fonds documentaire et s’en servir pour répondre à une question.",
    },
    bh: {
      company: "BH Assurance",
      en: "Employees could submit leave requests online and send them through the company’s approval hierarchy.",
      fr: "Les salariés pouvaient déposer une demande de congé en ligne et la transmettre aux responsables chargés de la valider.",
    },
    oasis: {
      company: "OASIS",
      en: "Internal IT requests could collect electronic signatures and produce a PDF after approval. A Python agent automated workstation checks.",
      fr: "Les demandes informatiques internes pouvaient recueillir des signatures électroniques et produire un PDF après validation. Un agent Python automatisait la vérification des postes.",
    },
  };
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function startMonth(role) {
    const [month, year] = role.date_en.split(" ");
    return Number(year) * 12 + months.indexOf(month);
  }
  const milestones = DATA.experience.filter(role => outcomes[role.id]).sort((a, b) => startMonth(a) - startMonth(b));
  const years = [...new Set(milestones.map(role => Math.floor(startMonth(role) / 12)))];
  let selectedYear = years.at(-1);

  function impactCard(t, lang) {
    const section = element("article", "experience-card experience-impact");
    section.id = "experience-impact";
    section.append(element("h3", "experience-card-title", t.impact));
    if (years.length) {
      section.append(element("p", "experience-caption", t.graphHint));
      const plot = element("div", "impact-milestones");
      plot.setAttribute("role", "group");
      plot.setAttribute("aria-label", t.chooseMilestone);
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("class", "impact-curve");
      svg.setAttribute("viewBox", "0 0 100 100");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      const line = document.createElementNS(ns, "path");
      let curve = "";
      let previous;
      const story = element("div", "impact-outcome");
      story.id = "impact-outcome";
      story.setAttribute("aria-live", "polite");
      function select(year) {
        selectedYear = year;
        plot.querySelectorAll("button").forEach(button => {
          button.setAttribute("aria-pressed", String(Number(button.dataset.year) === year));
        });
        story.replaceChildren();
        for (const role of milestones.filter(role => Math.floor(startMonth(role) / 12) === year)) {
          const item = element("div", "impact-entry");
          const link = element("a", "build-link", t.roleDetails);
          link.href = "#experience-" + role.id;
          item.append(element("h4", "impact-company", role.co),
            element("p", "impact-date", role["date_" + lang]),
            element("p", "impact-change", outcomes[role.id][lang]), link);
          story.append(item);
        }
      }
      for (const year of years) {
        const progress = (year - years[0]) / (years.at(-1) - years[0] || 1);
        const x = 8 + 84 * progress;
        const y = 75 - 55 * progress;
        if (previous) {
          const mid = (previous.x + x) / 2;
          curve += ` C ${mid} ${previous.y}, ${mid} ${y}, ${x} ${y}`;
        } else curve = `M ${x} ${y}`;
        previous = { x, y };
        const button = element("button", "impact-milestone", year);
        button.type = "button";
        button.dataset.year = year;
        button.style.left = x + "%";
        button.style.top = y + "%";
        button.setAttribute("aria-controls", story.id);
        button.addEventListener("click", () => select(year));
        button.addEventListener("focus", () => select(year));
        button.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse") select(year);
        });
        plot.append(button);
      }
      line.setAttribute("d", curve);
      line.setAttribute("pathLength", "1");
      svg.append(line);
      plot.prepend(svg);
      section.append(plot, story);
      select(selectedYear);
    }
    const heading = element("h4", "impact-tools-heading", t.technologies);
    const tags = element("ul", "technology-tags");
    tags.setAttribute("aria-label", t.technologies);
    for (const tool of coreTools) tags.append(element("li", "", tool.name));
    section.append(heading, tags);
    if (otherTools.length) {
      const toggle = element("button", "experience-tools-toggle");
      toggle.type = "button";
      const others = element("ul", "technology-tags");
      others.id = "other-tool-tags";
      others.setAttribute("aria-label", t.otherTools);
      for (const tool of otherTools) others.append(element("li", "", tool.name));
      toggle.setAttribute("aria-controls", others.id);
      function updateDisclosure() {
        others.hidden = !showAll;
        toggle.setAttribute("aria-expanded", String(showAll));
        toggle.textContent = showAll ? t.showLess : t.showMore;
      }
      toggle.addEventListener("click", () => {
        showAll = !showAll;
        updateDisclosure();
      });
      updateDisclosure();
      section.append(toggle, others);
    }
    return section;
  }

  function render() {
    const lang = document.documentElement.lang === "fr" ? "fr" : "en";
    const t = copy[lang];
    const cards = [];
    if (milestones.length || tools.length) cards.push(impactCard(t, lang));
    if (selectedRole) cards.push(buildCard(t, lang));
    mount.replaceChildren(...cards);
  }

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      mount.classList.add("experience-animated");
      observer.disconnect();
    }, { threshold: .12 });
    observer.observe(mount);
  }

  document.addEventListener("portfolio:language", () => {
    render();
    mount.classList.remove("experience-animated");
  });
  render();
})();
