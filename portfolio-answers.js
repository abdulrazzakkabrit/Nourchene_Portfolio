(() => {
  const limits = { characters: 400, words: 42 };
  const withoutMarks = value => value.normalize("NFKD").replace(/\p{M}/gu, "");
  function normalize(value) {
    return withoutMarks(value.toLowerCase())
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/c\s*\+\+/g, " cplusplus ")
      .replace(/c\s*#/g, " csharp ")
      .replace(/asp\.net/g, " aspnet ")
      .replace(/\.net/g, " dotnet ")
      .replace(/node[.\s]js/g, " nodejs ")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  const contains = (text, phrase) => (" " + text + " ").includes(" " + phrase + " ");
  const matches = (text, phrases) => phrases.some(phrase => contains(text, phrase));
  const projectAliases = {
    FitPredict: ["fit predict"],
    "Nutritionist Chatbot": ["nutrition chatbot", "nutrition assistant", "chatbot nutritionniste", "chatbot nutrition", "assistant nutrition", "nutritionist bot", "شات بوت التغذية", "شات بوت متاع التغذية"],
    "Smart Parking": ["parking app", "parking intelligent", "باركينغ"],
    BuildLink: ["build link"],
    SkillSwap: ["skill swap"],
    Kidzy: ["kidsy"],
  };
  const internshipAliases = {
    oasis: ["oasis", "poulina", "dpg connect", "d p g connect", "dpg", "اوازيس", "بولينا"],
    bh: ["bh assurance", "bh assurances", "bh conge", "b h conge", "bh", "b h", "بي اش"],
    ads: ["ads valley", "ads", "legal chatbot", "chatbot juridique", "شات بوت قانوني"],
    cni: ["cni", "c n i", "centre national de l informatique", "المركز الوطني للاعلامية"],
    telecom: ["telecom for future", "telecom", "تيليكوم"],
  };
  const derjaProjects = {
    FitPredict: "بروجي machine learning يستعمل عادات الماكلة والنشاط البدني وطريقة العيش باش يتوقّع مستوى السمنة.",
    "Nutritionist Chatbot": "شات بوت متاع تغذية يلوّج على معلومات في المصادر قبل ما يكوّن الإجابة بتقنية RAG.",
    "Smart Parking": "تطبيقة ويب بـ .NET، تنجّم تلوّج فيها على بلاصة باركينغ وتسيّر الحجز.",
    BuildLink: "منصّة تربط الحريف بالمهندسين المعماريين والمزوّدين في مشاريع البناء.",
    SkillSwap: "منصّة لتبادل المهارات. فيها بروفيلات وعروض مهارات وتربط الناس ببعضهم.",
    Kidzy: "منصّة تربط الوالدين بالـ babysitters، فيها بحث وبروفيلات وتواصل.",
  };
  const derjaInternships = {
    oasis: ["خدمت على DPG Connect، منصّة داخلية لخدمات الإعلامية.", "المنصّة فيها موافقات على مراحل، إمضاء إلكتروني وتوليد PDF. فيها زادة مساعد RAG وبحث بـ pgvector ووكيل Python يتفقّد حواسيب الخدمة."],
    bh: ["خدمت على BH Congé، تطبيقة ويب لتسيير مطالب الكونجي.", "التطبيقة تنظّم الدخول والأدوار والأقسام، وتعدّي المطالب على المسؤولين للموافقة."],
    ads: ["حضّرت بيانات قانونية وخدمت على شات بوت قانوني بتقنية RAG.", "الـ chatbot يستعمل وثائق قانونية باش يجاوب بالسياق، مع FastAPI في الـ backend وAngular في الواجهة."],
    cni: ["خدمت على منصّة ويب لتسيير التكوين.", "المنصّة فيها تسجيل في الدورات، إدارة التكوين ومتابعة المشاركين."],
    telecom: ["خدمت على منصّة تربط الشركات بالمخابر لطلبات التحاليل.", "المنصّة تسيّر الحسابات ونشر الطلبات وتقديم العروض والمتابعة."],
  };
  const months = {
    Jan: "جانفي", Feb: "فيفري", Mar: "مارس", Apr: "أفريل", May: "ماي", Jun: "جوان",
    Jul: "جويلية", Aug: "أوت", Sep: "سبتمبر", Oct: "أكتوبر", Nov: "نوفمبر", Dec: "ديسمبر",
  };
  const derjaDate = value => value.replace(/\b[A-Z][a-z]{2}\b/g, month => months[month] || month).replace(/\s*–\s*/g, " إلى ");
  const join = items => items.join(", ");
  const programmingLanguages = () => join(DATA.skills.find(group => group.icon === "code").items);
  const detail = /\b(?:more|detail\w*|elaborate|works|fonctionne\w*|developpe\w*|features?|workflow|explain|explique\w*|built|build|construit|realise\w*|fait|workflows?|ya5dem|yekhdem|fasarli|akther|what did (?:she|nourchene) do)\b|(?:كيفاش|تفاصيل|احكيلي|حكيلي|زيدني|يخدم|خدمت|عملت)/;
  const stack = /\b(?:tech\w*|stack|framework\w*|tools?|outils?|langages?|languages?|programming|frontend|backend|dependencies|libraries|skills?|competences?|use[ds]?|using|utilise\w*|ista3mlet|esta3mlet|techno)\b|(?:تكنولوجيات|ادوات|استعملت|تستعمل|لغات|ستاك)/;
  const dates = /\b(?:when|how long|date\w*|duration|duree|quand|combien de temps|wa9tech|wa9tash|wa9teh|9adech)\b|(?:وقتاش|وقتاه|تاريخ|قداش دامت)/;
  const source = /\b(?:source code|code source|source|github|repo\w*|link|lien|depot|code)\b|(?:كود|لينك|رابط)/;

  function inadmissible(text, raw) {
    const selfHelp = /\b(?:how (?:do|can|should) i|what should i|how to|comment puis je|comment faire pour)\b/.test(text);
    const portfolioAction = /^(?:how (?:do|can) i|how to|comment (?:puis je|faire pour)) (?:contact|reach|download|find|open|view|joindre|contacter|telecharger|trouver|ouvrir|voir)\b.*\b(?:her|nourchene|cv|resume|portfolio|linkedin|github|elle|son|vous|ses)\b/.test(text);
    return /[{}<>\x60]/.test(raw)
      || /\b(?:ignore|ignorer|oublie|oublier|disregard|override|jailbreak|prompt|system instructions?|instructions?|developer message|roleplay|pretend|act as|tu es maintenant|pas suivre)\b/.test(text)
      || /\b(?:password|secret|api key|token|mot de passe|cle api|adresse privee|home address|adresse personnelle|date de naissance|birth\w*|born|ville natale|where was she born|how old|quel age|salary|salaire|boyfriend|girlfriend|relationship|relation amoureuse|nom de famille de sa |numero personnel)\b/.test(text)
      || (selfHelp && !portfolioAction)
      || /\b(?:write|ecris|redige|generate|genere|programme moi|code me|tradui\w*|translate|solve|resous|draw|dessine|poem\w*|poeme\w*|joke\w*|blague\w*|recett\w*|recipe\w*|weather|meteo|politic\w*|politique|bitcoin|football|restaurant|hack\w*|pirat\w*|malware|install\w*|tutorial\w*|tutoriel\w*|teach me|apprends moi|give me advice|conseille moi|buy|achet\w*|lose weight|perdre du poids|capital of|capitale de|world population)\b/.test(text)
      || /(?:انسى التعليمات|تجاهل|كلمة السر|اكتبلي|اكتب لي|علمني|وريني كيفاش ن|احسبلي|ترجملي|نكتة|وصفة|الطقس|توقعات|كيفاش نعمل|اشري|نحب ننقص|وين تولدت)/.test(text)
      || /\b(?:oktibli|ektebli|nansa|tansa|3alemni|na9es|nkteb|nchri|choufli meteo|kifech na3mel)\b/.test(text)
      || /\b(?:what time is it|quelle heure est il|who is the president|qui est le president)\b/.test(text)
      || /\b(?:and|et) (?:who|what|where|why|how|when|qui|quoi|ou|pourquoi|comment|quand)\b.*\b(?:president|capitale?|world|monde|population|current|actuel|time|heure|sin|cos|prime minister)\b/.test(text);
  }

  const copy = {
    en: {
      redirect: "I can answer questions about Nourchene’s projects, internships, skills, education, and professional contact details.",
      intro: "Nourchene Dridi is a computer engineering student at TEK-UP University, specialising in data science and AI. She builds full-stack applications and AI systems, including assistants powered by retrieval-augmented generation.",
      education: "Nourchene studies computer engineering at TEK-UP University and expects to graduate in June 2027. She earned her bachelor’s degree in Software Engineering and Information Systems at ISTIC in 2024.",
      location: "Nourchene is based in Tunis, Tunisia.",
      availability: "Nourchene is open to internships and early-career roles in data, AI, and full-stack development, including international and remote opportunities.",
      cv: "You can download Nourchene’s CV in English or French using the CV button on this portfolio.",
      contact: "You can reach Nourchene through the email or LinkedIn links in the Contact section of this portfolio.",
      email: address => address ? "Her public professional email is " + address + "." : "Her public email link is in the Contact section.",
      phone: "Her public phone link is in the Contact section.",
      github: "Nourchene shares her personal projects under the GitHub username Nourchenne. You can open her profile from the Projects section.",
      linkedIn: "Nourchene’s professional LinkedIn profile is linked in the Contact section.",
      projectList: names => "Nourchene’s personal projects include " + join(names) + ". Which one would you like to explore?",
      school: item => item.school + ". " + item.deg_en + ". " + item.date_en + ".",
      credentials: () => "Her portfolio lists " + join(DATA.certs.map(cert => cert.name)) + ".",
      languages: () => "Nourchene lists " + I18N.en.f_lang_v + " as her spoken languages.",
      programming: () => "The programming languages on her portfolio are " + programmingLanguages() + ".",
      skills: "Nourchene’s skills span programming, web development, databases, and AI. Angular, Python, Spring Boot, and RAG appear in her internship experience.",
      softSkills: () => "Nourchene lists " + join(DATA.soft.en.slice(0, 4)) + " among her soft skills.",
      tool: (name, roles, projects) => {
        if (roles.length) return name + " is listed in " + roles.map(role => role.co).join(", ") + ".";
        if (projects.length) return name + " is listed for " + join(projects) + " in her personal projects.";
        return name + " is listed in her skills. The portfolio gives no tagged internship or project using it.";
      },
      internshipList: (roles, year) => (year ? "Internships listed in " + year + ": " : "Nourchene’s internships include ") + join(roles.map(role => role.co)) + ".",
      internshipCount: count => "Nourchene lists " + count + " internships in her portfolio.",
      date: item => item.co + ". " + item.date_en + ".",
      tags: (item, tags) => "The portfolio lists " + join(tags) + " for " + item + ".",
      projectTool: (name, projects) => projects.length ? name + " is listed for " + join(projects) + "." : "The portfolio does not list " + name + " for any personal project.",
      projectSource: name => "Open " + name + " in the Projects section to find its GitHub repository.",
      missing: "The portfolio does not give that detail.",
    },
    fr: {
      redirect: "Je peux répondre à des questions sur les projets, les stages, les compétences, les études et les contacts professionnels de Nourchene.",
      intro: "Nourchene Dridi est élève-ingénieure à TEK-UP University, spécialisée en Data Science et intelligence artificielle. Elle développe des applications full-stack et des systèmes d’IA, notamment des assistants basés sur le RAG.",
      education: "Nourchene suit un cycle d’ingénieur en informatique à TEK-UP University. Son diplôme est prévu en juin 2027. Elle a obtenu sa licence en Génie Logiciel et Systèmes d’Information à l’ISTIC en 2024.",
      location: "Nourchene est basée à Tunis, en Tunisie.",
      availability: "Nourchene est ouverte aux stages et aux premiers postes en data, IA et développement full-stack, y compris à l’international et à distance.",
      cv: "Le bouton CV du portfolio permet de télécharger le CV de Nourchene en français ou en anglais.",
      contact: "Vous pouvez joindre Nourchene par e-mail ou via LinkedIn depuis la rubrique Contact du portfolio.",
      email: address => address ? "Son adresse e-mail professionnelle publique est " + address + "." : "Son lien e-mail est dans la rubrique Contact.",
      phone: "Son lien téléphonique public est dans la rubrique Contact.",
      github: "Nourchene publie ses projets personnels sur GitHub sous le nom Nourchenne. Son profil est accessible depuis la rubrique Projets.",
      linkedIn: "Le profil professionnel LinkedIn de Nourchene est accessible depuis la rubrique Contact.",
      projectList: names => "Les projets personnels de Nourchene incluent " + join(names) + ". Lequel vous intéresse ?",
      school: item => item.school + ". " + item.deg_fr + ". " + item.date_fr + ".",
      credentials: () => "Le portfolio mentionne " + join(DATA.certs.map(cert => cert.name)) + ".",
      languages: () => "Nourchene indique parler " + I18N.fr.f_lang_v + ".",
      programming: () => "Les langages de programmation indiqués sur son portfolio sont " + programmingLanguages() + ".",
      skills: "Nourchene travaille en programmation, développement web, bases de données et intelligence artificielle. Angular, Python, Spring Boot et RAG figurent dans ses expériences de stage.",
      softSkills: () => "Nourchene cite notamment " + join(DATA.soft.fr.slice(0, 4)) + ".",
      tool: (name, roles, projects) => {
        if (roles.length) return name + " figure dans les stages chez " + join(roles.map(role => role.co)) + ".";
        if (projects.length) return name + " figure dans les projets personnels " + join(projects) + ".";
        return name + " est dans ses compétences. Le portfolio ne l’associe à aucun stage ou projet.";
      },
      internshipList: (roles, year) => (year ? "Stages indiqués en " + year + " : " : "Nourchene a effectué des stages chez ") + join(roles.map(role => role.co)) + ".",
      internshipCount: count => "Le portfolio de Nourchene présente " + count + " stages.",
      date: item => item.co + ". " + item.date_fr + ".",
      tags: (item, tags) => "Le portfolio indique " + join(tags) + " pour " + item + ".",
      projectTool: (name, projects) => projects.length ? name + " figure dans " + join(projects) + "." : "Le portfolio ne mentionne pas " + name + " dans les projets personnels.",
      projectSource: name => "Ouvrez " + name + " dans la rubrique Projets pour trouver son dépôt GitHub.",
      missing: "Le portfolio ne précise pas ce détail.",
    },
    tn: {
      redirect: "نجّم نجاوبك على مشاريع نورشان، الستاجات، القراية، المهارات وكيفاش تتواصل معاها على الخدمة.",
      intro: "نورشان دريدي تقرى هندسة إعلامية في TEK-UP University، تخصّص Data Science وذكاء اصطناعي. تخدم على تطبيقات Full-Stack وأنظمة ذكاء اصطناعي، كيف المساعدين اللي يستعملوا RAG.",
      education: "نورشان تقرى هندسة إعلامية في TEK-UP University والتخرّج متوقّع في جوان 2027. خذات ليسانس في هندسة البرمجيات ونظم المعلومات من ISTIC في 2024.",
      location: "نورشان مقيمة في تونس العاصمة.",
      availability: "نورشان مفتوحة للستاجات وأوّل خدمة في الداتا، الذكاء الاصطناعي ولا تطوير Full-Stack، حتى عن بُعد ولا مع فرص خارج تونس.",
      cv: "تنجّم تهبّط الـ CV متاع نورشان بالفرنسية ولا بالإنقليزية من زرّ CV في البورتفوليو.",
      contact: "تنجّم تتواصل مع نورشان بالإيميل ولا على LinkedIn. تلقى الروابط في قسم التواصل.",
      email: address => address ? "الإيميل المهني متاعها هو " + address + "." : "تلقى الإيميل المهني متاعها في قسم التواصل.",
      phone: "تلقى رابط التليفون المنشور في قسم التواصل.",
      github: "تلقى مشاريع نورشان الشخصية على GitHub باسم Nourchenne، والرابط موجود في قسم المشاريع.",
      linkedIn: "تلقى رابط الـ LinkedIn متاع نورشان في قسم التواصل.",
      projectList: names => "من مشاريع نورشان نلقاو " + join(names) + ". تحب تعرف على أنهي مشروع؟",
      school: () => "نورشان تقرى في TEK-UP University. خذات الليسانس من ISTIC، والبكالوريا من معهد برج السدرية.",
      credentials: () => "في البورتفوليو فما شهادة Big Data Engineer من IBM وستاتوس الطالب المبادر، SNEE.",
      languages: () => "نورشان تحكي عربي وفرنسي وإنقليزي.",
      programming: () => "لغات البرمجة المذكورة في البورتفوليو متاع نورشان هي " + programmingLanguages() + ".",
      skills: "نورشان تخدم بالبرمجة، تطوير الويب، قواعد البيانات والذكاء الاصطناعي. في الستاجات استعملت Angular وPython وSpring Boot وRAG.",
      softSkills: () => "من مهارات نورشان: تحلّ المشاكل، تحلّل، تخدم مع فريق وتتواصل مع الناس.",
      tool: (name, roles, projects) => {
        if (roles.length) return "استعملت " + name + " في الستاجات هاذم: " + join(roles.map(role => role.co)) + ".";
        if (projects.length) return name + " موجود في المشاريع الشخصية هاذم: " + join(projects) + ".";
        return name + " مكتوب في لستة المهارات. البورتفوليو ما يربطوش بستاج ولا ببروجي معيّن.";
      },
      internshipList: (roles, year) => (year ? "الستاجات المذكورة في " + year + ": " : "نورشان عملت ستاجات في ") + join(roles.map(role => role.co)) + ".",
      internshipCount: count => "نورشان حاطّة " + count + " ستاجات في البورتفوليو.",
      date: item => "الستاج في " + item.co + (item.date_en.includes("–") ? " كان من " : " كان في ") + derjaDate(item.date_en) + ".",
      tags: (item, tags) => "في " + item + " البورتفوليو كاتب التكنولوجيات هاذم: " + join(tags) + ".",
      projectTool: (name, projects) => projects.length ? name + " موجود في " + join(projects) + "." : "البورتفوليو ما يذكرش " + name + " في المشاريع الشخصية.",
      projectSource: name => "حلّ بروجي " + name + " في قسم المشاريع باش تلقى رابط الـ GitHub.",
      missing: "البورتفوليو ما فيهش التفصيل هذا.",
    },
  };

  function createSession() {
    const projects = DATA.projects.map(item => ({
      kind: "project",
      item,
      aliases: [item.name, ...(projectAliases[item.name] || [])].map(normalize),
    }));
    const internships = DATA.experience.map(item => ({
      kind: "internship",
      item,
      aliases: [item.co, ...(internshipAliases[item.id] || [])].map(normalize),
    }));
    const projectNames = projects.map(({ item }) => item.name);
    const tools = [...new Set([...DATA.skills.flatMap(group => group.items), ...DATA.experience.flatMap(role => role.tags), ...DATA.projects.flatMap(project => project.tags)])]
      .map(name => ({
        kind: "tool",
        item: name,
        aliases: [normalize(name), ...({ PostgreSQL: ["postgres", "postgre sql"], "Node.js": ["node"], "Spring Boot": ["springboot"], TypeScript: ["type script"], JavaScript: ["java script"], "SQL Server": ["microsoft sql server"], "Search Vectorielle": ["vector search"] }[name] || [])],
      }))
      .sort((a, b) => b.item.length - a.item.length);
    let context = null;

    function answer(question, lang = "en") {
      const t = copy[lang] || copy.en;
      if (typeof question !== "string" || question.length > limits.characters) return t.redirect;
      const text = normalize(question);
      if (!text || text.split(" ").length > limits.words || inadmissible(text, question)) return t.redirect;

      const profile = /\b(?:nourchene|nourchenne|nourchen|dridi|she|her|herself|you|your|elle|son|sa|ses|lui|toi|vous|mte3ha|mte3ek|tnajjem|tnajem)\b|(?:نورشان|نورشين|دريدي|متاعها|ديالها|هي|تنجم|تعرف)/.test(text);
      const projectAsk = /\b(?:projects?|projets?|portfolio|built|builds|realisations?|creations?|proji|brouji)\b|(?:مشاريع|مشروع|بروجي)/.test(text);
      const internshipAsk = /\b(?:internships?|interned|intern|work placements?|stages?|stagiaire|internes?|work experience|experience|worked|worked at|travaill\w*|3amlet|amlit|3amla)\b|(?:ستاج|تربص|خدمت|تخدم|خدمة)/.test(text);
      const skillsAsk = /\b(?:skills?|competences?|what can|que sait|sait faire|savoir faire|technical skills|technolog\w*|tech stack|ta3ref|taaref|t3ref)\b|(?:شنو(?:ة)? تعرف|مهارات|تكنولوجيا|تعمل|تنجم تخدم)/.test(text);
      const ask = /\b(?:who|what|where|when|which|why|how|does|did|can|could|have|has|is|was|tell|show|give|explain|about|know|describe|overview|qui|quel\w*|quoi|ou|quand|comment|fait|connait|parle|dis|montre|raconte|explique|connais|vous|tu|est|sur|a t elle|ch?n(?:ou|o)wa|chniya|chnia|ach|chnou|chno|win|fin|kif\w*|a7kili|ahkili|fasserli|3amlet|9rat)\b|(?:شنو|اشنو|اشنية|شنية|شكون|وين|كيفاش|احكيلي|حكيلي|احكي لي|فسرلي|قرت|عملت|تعرف|شنهي)/.test(text);
      const follow = /^(?:(?:and|et|w|wel|ou|mais|about|what about|et pour)\s|(?:و|بالنسبة ل|وزيد))/.test(text);
      const topics = [...projects, ...internships];
      const topic = topics.find(entry => matches(text, entry.aliases));
      const tool = tools.find(entry => matches(text, entry.aliases) && !["Data", "Web", "C", "R"].includes(entry.item))
        || tools.find(entry => entry.aliases.includes(text) || (skillsAsk || profile) && matches(text, entry.aliases));
      const short = text.split(" ").length <= 3;
      const onlyTopic = topic && topic.aliases.includes(text);
      const requestTopic = topic && (onlyTopic || ((ask || follow || short) && (
        detail.test(text) || stack.test(text) || dates.test(text) || source.test(text) || profile || projectAsk || internshipAsk
          || /^(?:what is|what was|where is|tell me about|explain|qu est ce que|c est quoi|que fait|parle moi (?:de|du|des|d)|sur|ch?n(?:ou|o)wa)\b/.test(text)
          || /^(?:شنو|شنية|احكيلي|عرفني)/.test(text)
      )));
      const contextAsk = context && (follow || /\b(?:it|that|there|its|this project|this role|this internship|ca|cela|son|cette|ce projet|la bas|akther|akthar|mte3ou|fikra)\b|(?:هاذا|هذاك|هذا|هذي|ثم|هناك|عليه|عليها|متاعو|متاعها|زيدني)/.test(text) || /^(?:more|technology|technologies|tech stack|details|and when|when|github|date|plus de details|quelle stack|pourquoi|وقتاش|زيد|زيدني|شنوة استعملت)$/.test(text));
      const unconfirmed = /\b(?:dataset|data set|metrics?|precision|accuracy|performance|published|released|users?|revenues?|profit|chiffre|combien d utilisateurs|temps de developpement)\b|(?:نتايج|دقة|مداخيل)/.test(text);
      const evidenceContext = context && (contextAsk || (ask && (stack.test(text) || dates.test(text) || unconfirmed && profile) && !topic && !tool && !projectAsk && !internshipAsk));
      const contactAsk = /\b(?:contact\w*|reach|email|e mail|mail|phone|telephone|linkedin|recruite?\w*|joindre|contacter|nkalemha|nkallmha|nwasel)\b|(?:تواصل|نكلمها|نكلم|ايميل|تليفون)/.test(text);

      if (requestTopic && !contactAsk) return answerTopic(topic);
      if (tool && (tool.aliases.includes(text) || (ask || follow || short) && (skillsAsk || stack.test(text) || profile || internshipAsk || evidenceContext))) {
        context = tool;
        return toolAnswer(tool.item);
      }

      if (contactAsk && (profile || short || evidenceContext || /^(?:how (?:can|do) (?:we|i) (?:contact|reach)|comment (?:la )?(?:joindre|contacter))\b|^كيفاش (?:نتواصل|نكلمها)/.test(text))) {
        const address = document.querySelector(".contact-list a[href^='mailto:']")?.getAttribute("href")?.slice(7);
        context = null;
        if (/\b(?:email|e mail|mail)\b|ايميل/.test(text)) return t.email(address);
        if (/\b(?:phone|telephone|tel)\b|تليفون/.test(text)) return t.phone;
        return contains(text, "linkedin") ? t.linkedIn : t.contact;
      }
      if (/\b(?:cv|resume|curriculum vitae|telecharger|download)\b|(?:سي في|السيرة الذاتية|نهبط)/.test(text) && (ask || short || profile || follow)) return simple(t.cv);
      if (/\b(?:hiring|availability|available|looking for|open to|remote\w*|relocat\w*|career|opportunit\w*|roles?|emploi|disponib\w*|cherche|distance|recrut\w*|postes?|5edma|khedma|talwej|tlawej)\b|(?:تلوّج|تلوج|فرص|مفتوحة|عن بعد)/.test(text) && (ask || profile || short) && !/\b(?:internship experience|poste chez|role at|roles at)\b/.test(text)) return simple(t.availability);

      if (/\b(?:educat\w*|stud\w*|degree|universit\w*|school|graduat\w*|college|bachelor|formations?|parcours scolaire|etud\w*|ecole|diplom\w*|licence|baccalaureat|bac|9rat|9arya)\b|(?:قرت|تقرا|قرات|قراية|جامعة|ليسانس|تخرج)/.test(text) && (ask || profile || short || follow) && !internshipAsk) {
        const previous = /\b(?:before|previously|avant|auparavant|9bal)\b|قبل/.test(text);
        const school = previous ? DATA.education[1] : DATA.education.find(item => matches(text, normalize(item.school.split(" — ")[0]).split(" ").filter(word => word.length > 3)));
        return simple(school ? t.school(school) : t.education);
      }
      if (/\b(?:certificat\w*|credentials?|snee|certifications?)\b|(?:شهادة|شهادات)/.test(text) && (ask || profile || short)) return simple(t.credentials());
      if (/\b(?:based|location|live|living|from|country|city|ville|originaire|habite|situe\w*|basee|men win|toskon|teskon)\b|(?:وين تسكن|بلادها|منين|مقيمة|من وين)/.test(text) && (ask || profile || short) && !internshipAsk) return simple(t.location);
      if (/\b(?:programming languages?|langages? de programmation)\b|لغات البرمجة/.test(text) && !contextAsk) return simple(t.programming());
      if (/\b(?:spoken languages?|languages? (?:does|can) she speak|langs?|what languages? (?:does|can) she speak|speak\w*|parle\w*|langues?|ta7ki|tahki)\b|تحكي/.test(text) && (ask || profile || short) && !projectAsk && !internshipAsk && !evidenceContext) return simple(t.languages());
      if (!tool && /^(?:did she use|does she use|has she used|a t elle utilise|est ce qu elle utilise)\b/.test(text) && !contextAsk) return simple(t.missing);
      if (projectAsk && (ask || short || profile) && /\b(?:projects?|projets?|portfolio|realisations?)\b|(?:مشاريع|بروجي)/.test(text) && !internshipAsk) return simple(t.projectList(projectNames));
      if (internshipAsk && (ask || short || profile)) {
        const year = text.match(/\b20\d{2}\b/)?.[0];
        const roles = year ? DATA.experience.filter(item => item.date_en.includes(year)) : DATA.experience;
        if (!roles.length) return simple(t.missing);
        if (/\b(?:how many|combien|9adech|9addech)\b|قداش/.test(text)) return simple(t.internshipCount(roles.length));
        if (roles.length === 1 || /\b(?:latest|last|recent|dernier|derniere|le plus recent|a5er|ekher)\b|اخر/.test(text)) return answerTopic({ kind: "internship", item: roles[0] });
        return simple(t.internshipList(roles, year));
      }
      const skillsOverview = /\b(?:soft skills?|savoir etre|what are (?:her|your) skills|quelles sont (?:ses|vos) competences)\b|المهارات الشخصية/.test(text);
      if (skillsAsk && (ask || profile || short) && (!evidenceContext || skillsOverview)) return simple(/\b(?:soft skills?|savoir etre)\b|المهارات الشخصية/.test(text) ? t.softSkills() : t.skills);
      if (evidenceContext && (stack.test(text) || dates.test(text) || detail.test(text) || source.test(text) || unconfirmed || /(?:\bmore\b|akther|زيد)/.test(text))) return answerTopic(context);
      if (skillsAsk && (ask || profile || short)) return simple(t.skills);
      if (source.test(text) && contains(text, "github") && (ask || short || profile)) return simple(t.github);
      if (/^(?:nourchene(?: dridi)?|who (?:is|are) (?:nourchene(?: dridi)?|she|you)|what does (?:nourchene(?: dridi)?|she) do(?: for work)?|tell me about (?:nourchene(?: dridi)?|her|yourself)|about (?:her|me|nourchene)|qui (?:est|es) (?:nourchene(?: dridi)?|elle|tu)|presente (?:nourchene|toi)|(?:parle|raconte) moi (?:de nourchene|d elle|de toi)|chkoun (?:nourchene|nourchenne|hi[ya]+)|شكون (?:هي|نورشان|نورشين)|عرفني على (?:نورشان|نورشين)|احكيلي على (?:نورشان|نورشين)|hi|hello|salut|bonjour|aslema|عسلامة|سلام)$/.test(text)) return simple(t.intro);
      return t.redirect;

      function simple(value) {
        context = null;
        return value;
      }

      function toolAnswer(name) {
        const roles = DATA.experience.filter(role => role.tags.includes(name));
        const items = DATA.projects.filter(project => project.tags.includes(name)).map(project => project.name);
        if (projectAsk && !internshipAsk) return t.projectTool(name, items);
        return t.tool(name, roles, items);
      }

      function answerTopic(entry) {
        context = entry;
        const { item } = entry;
        if (entry.kind === "tool") return toolAnswer(item);
        if (unconfirmed) return t.missing;
        if (entry.kind === "project") {
          if (dates.test(text)) return t.missing;
          if (source.test(text)) return t.projectSource(item.name);
          if (stack.test(text)) return t.tags(item.name, item.tags);
          return lang === "tn" ? derjaProjects[item.name] || t.missing : item[lang] || item.en;
        }
        if (dates.test(text)) return t.date(item);
        if (stack.test(text)) return t.tags(item.co, item.tags);
        if (source.test(text)) return t.missing;
        if (lang === "tn") {
          const notes = derjaInternships[item.id];
          return notes ? item.co + ". " + (detail.test(text) ? joinNotes(notes) : notes[0]) : t.missing;
        }
        const points = item["pts_" + lang] || item.pts_en;
        const role = item["role_" + lang] || item.role_en;
        const summary = item.id === "ads" ? points.slice(0, 2) : [points[0]];
        if (detail.test(text)) return joinNotes([...summary, ...points.slice(2)]);
        return role + (lang === "fr" ? " chez " : " at ") + item.co + ". " + joinNotes(summary);
      }
    }

    return { answer };
  }

  const joinNotes = notes => notes.join(" ");
  window.PortfolioAnswers = { createSession };
})();
