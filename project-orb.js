(() => {
  // Change this list to feature different projects in the constellation.
  const featuredSlugs = ['dpg-connect', 'bh-conge', 'legal-rag-chatbot', 'fitpredict', 'nutritionist-chatbot'];

  const projects = {
    'dpg-connect': {
      name: 'DPG Connect',
      organization: 'OASIS',
      tags: ['React', 'Node.js', 'PostgreSQL', 'RAG'],
      en: 'An internal IT service management platform with approval workflows and a retrieval-augmented AI assistant.',
      fr: 'Une plateforme interne de gestion des services informatiques avec des circuits d’approbation et un assistant IA basé sur le RAG.',
      url: '#experience-oasis',
    },
    'bh-conge': {
      name: 'BH Congé',
      organization: 'BH Assurance',
      tags: ['Flask', 'Angular', 'SQL Server'],
      en: 'An employee leave platform that digitizes requests and routes them for approval.',
      fr: 'Une plateforme qui numérise les demandes de congé et les transmet pour validation hiérarchique.',
      url: '#experience-bh',
    },
    'legal-rag-chatbot': {
      name: 'Legal RAG Chatbot',
      nameFr: 'Chatbot juridique RAG',
      organization: 'Ads Valley',
      tags: ['FastAPI', 'Angular', 'RAG'],
      en: 'A chatbot that uses a legal document collection to generate answers grounded in relevant context.',
      fr: 'Un chatbot qui s’appuie sur une base documentaire juridique pour générer des réponses contextualisées.',
      url: '#experience-ads',
    },
    'nutritionist-chatbot': {
      name: 'Nutritionist Chatbot',
      tags: ['Python', 'RAG', 'LLM'],
      en: 'A nutrition chatbot that retrieves relevant information before generating contextual answers.',
      fr: 'Un chatbot nutritionniste qui recherche des informations pertinentes avant de générer des réponses contextualisées.',
      url: 'https://github.com/Nourchenne/nutritionist_chatbot',
    },
    fitpredict: {
      name: 'FitPredict',
      tags: ['Machine learning', 'TypeScript'],
      en: 'A machine learning project that predicts obesity levels from eating habits, physical activity and lifestyle.',
      fr: 'Un projet de machine learning qui prédit le niveau d’obésité à partir des habitudes alimentaires, de l’activité physique et du mode de vie.',
      url: 'https://github.com/Nourchenne/FitPredict',
    },
    'smart-parking': {
      name: 'Smart Parking',
      en: 'A .NET web app to search for parking spots and manage reservations online.',
      fr: 'Une application web .NET pour trouver des places de parking et gérer les réservations en ligne.',
      url: 'https://github.com/Nourchenne/smart-parking',
    },
    buildlink: {
      name: 'BuildLink',
      en: 'A platform that connects clients with architects and suppliers for construction projects.',
      fr: 'Une plateforme qui met en relation clients, architectes et fournisseurs pour des projets de construction.',
      url: 'https://github.com/Nourchenne/BuildLink',
    },
    skillswap: {
      name: 'SkillSwap',
      en: 'A skill exchange platform with profiles, skill listings and matching.',
      fr: 'Une plateforme d’échange de compétences avec profils, annonces et mise en relation.',
      url: 'https://github.com/Nourchenne/SkillSwap',
    },
    kidzy: {
      name: 'Kidzy',
      en: 'A platform where parents can find and contact babysitters.',
      fr: 'Une plateforme qui permet aux parents de trouver et contacter des baby-sitters.',
      url: 'https://github.com/Nourchenne/kidzy-springboot',
    },
  };

  const copy = {
    en: { open: 'Explore projects', close: 'Re-form the sphere', hint: 'Choose a star to explore a project.', overview: 'All stars', code: 'View on GitHub', internship: 'View internship' },
    fr: { open: 'Explorer les projets', close: 'Reformer la sphère', hint: 'Choisissez une étoile pour explorer un projet.', overview: 'Toutes les étoiles', code: 'Voir sur GitHub', internship: 'Voir le stage' },
  };

  const section = document.getElementById('project-orb');
  if (!section) return;

  const stage = section.querySelector('.project-orb-stage');
  const canvas = document.getElementById('project-orb-canvas');
  const launch = document.getElementById('project-orb-launch');
  const launchLabel = document.getElementById('project-orb-launch-label');
  const explore = document.getElementById('project-orb-explore');
  const points = document.getElementById('project-orb-points');
  const detail = document.getElementById('project-orb-detail');
  const context = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const featured = [...new Set(featuredSlugs)].filter(slug => Object.hasOwn(projects, slug));
  const positions = [
    [[.50, .37]],
    [[.29, .43], [.71, .30]],
    [[.23, .42], [.52, .23], [.78, .43]],
    [[.21, .29], [.72, .24], [.40, .49], [.80, .49]],
    [[.20, .25], [.51, .23], [.81, .26], [.23, .46], [.77, .45]],
    [[.17, .22], [.49, .22], [.82, .22], [.18, .45], [.51, .44], [.83, .46]],
  ];
  if (!featured.length) {
    section.hidden = true;
    return;
  }

  let expanded = false;
  let activeSlug;
  let mouseInside = false;
  let focusLabel;
  let language = document.documentElement.lang === 'fr' ? 'fr' : 'en';

  function makeTextElement(tag, className, value) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = value;
    return element;
  }

  function projectName(project) {
    return language === 'fr' && project.nameFr ? project.nameFr : project.name;
  }

  const focusLayer = makeTextElement('div', 'project-orb-focus-layer', '');
  focusLayer.setAttribute('aria-hidden', 'true');
  explore.insertBefore(focusLayer, detail);

  function renderFocus() {
    focusLayer.replaceChildren();
    if (!activeSlug) return;

    const [x, y] = coordinates[featured.indexOf(activeSlug)];
    const star = makeTextElement('div', 'project-orb-focus-star', '');
    colorProject(star, featured.indexOf(activeSlug));
    star.style.setProperty('--origin-x', `${x * 100}%`);
    star.style.setProperty('--origin-y', `${y * 100}%`);
    focusLabel = makeTextElement('span', 'project-orb-focus-label', projectName(projects[activeSlug]));
    star.append(makeTextElement('span', 'project-orb-focus-light', ''), focusLabel);
    focusLayer.append(star);
  }

  function renderDetails() {
    const text = copy[language];
    const project = projects[activeSlug];
    if (!project) {
      detail.replaceChildren(makeTextElement('p', 'project-orb-hint', text.hint));
      return;
    }

    const summary = makeTextElement('p', 'project-orb-summary', project[language]);
    const title = makeTextElement('h3', 'project-orb-title', projectName(project));
    const meta = [project.organization, ...(project.tags || [])].filter(Boolean).join(' · ');
    const internal = project.url.startsWith('#');
    const codeLink = makeTextElement('a', 'project-orb-code', `${internal ? text.internship : text.code} ${internal ? '→' : '↗'}`);
    codeLink.href = project.url;
    if (!internal) {
      codeLink.target = '_blank';
      codeLink.rel = 'noopener noreferrer';
    }
    const actions = document.createElement('div');
    actions.className = 'project-orb-actions';
    const overview = makeTextElement('button', 'project-orb-back', `← ${text.overview}`);
    overview.type = 'button';
    overview.addEventListener('click', returnToOverview);
    actions.append(overview, codeLink);
    detail.replaceChildren(title);
    if (meta) detail.append(makeTextElement('p', 'project-orb-meta', meta));
    detail.append(summary, actions);
  }

  function selectProject(slug) {
    if (activeSlug === slug) return;
    activeSlug = slug;
    stage.classList.toggle('is-focusing', Boolean(slug));
    for (const point of points.children) {
      point.setAttribute('aria-pressed', String(point.dataset.project === slug));
    }
    renderFocus();
    renderDetails();
    scheduleFrame();
  }

  function returnToOverview() {
    const previous = activeSlug;
    selectProject(undefined);
    pointButtons.find(point => point.dataset.project === previous)?.focus({ preventScroll: true });
  }

  const wideCoordinates = positions[featured.length - 1] || featured.map((_, index) => [
    .18 + .32 * (index % 3), .23 + .145 * Math.floor(index / 3),
  ]);
  // Leave the center of the smaller sky free for the selected star and its name.
  const compactSky = window.matchMedia('(max-width: 740px)');
  const compactCoordinates = wideCoordinates.map(([x, y]) => [x, y >= .4 ? y + .30 : y]);
  let coordinates = compactSky.matches ? compactCoordinates : wideCoordinates;
  const starPalette = [
    ['#76ceff', '#00558c'], ['#ff9bb9', '#a8194e'], ['#c5a5ff', '#6132a0'],
    ['#83e3ac', '#116140'], ['#ffda78', '#815100'], ['#7fe4db', '#006662'],
  ];
  function colorProject(element, index) {
    const [dark, light] = starPalette[index % starPalette.length];
    element.style.setProperty('--star-dark', dark);
    element.style.setProperty('--star-light', light);
  }
  const pointButtons = featured.map((slug, index) => {
    const point = makeTextElement('button', 'project-orb-point', '');
    const light = makeTextElement('span', 'project-orb-point-light', '');
    light.setAttribute('aria-hidden', 'true');
    point.append(light, makeTextElement('span', 'project-orb-point-label', projectName(projects[slug])));
    point.type = 'button';
    point.dataset.project = slug;
    point.setAttribute('aria-pressed', 'false');
    point.style.setProperty('--point-x', `${coordinates[index][0] * 100}%`);
    point.style.setProperty('--point-y', `${coordinates[index][1] * 100}%`);
    colorProject(point, index);
    point.style.setProperty('--point-delay', `${index * 70}ms`);
    // Keep the actual button at its original position while the separate star moves.
    point.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !detail.contains(document.activeElement)) selectProject(slug);
    });
    point.addEventListener('click', () => selectProject(slug));
    return point;
  });
  points.replaceChildren(...pointButtons);
  compactSky.addEventListener('change', () => {
    coordinates = compactSky.matches ? compactCoordinates : wideCoordinates;
    pointButtons.forEach((point, index) => point.style.setProperty('--point-y', `${coordinates[index][1] * 100}%`));
    if (activeSlug) renderFocus();
    scheduleFrame();
  });

  function toggle(open) {
    if (expanded === open) return;
    expanded = open;
    stage.classList.toggle('is-exploring', open);
    launch.setAttribute('aria-expanded', String(open));
    launchLabel.textContent = open ? copy[language].close : copy[language].open;
    explore.hidden = !open;
    if (open) renderDetails();
    else selectProject(undefined);
    scheduleFrame();
  }

  launchLabel.textContent = copy[language].open;
  launch.addEventListener('click', () => toggle(!expanded));
  stage.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    mouseInside = true;
    stage.dataset.pointer = 'mouse';
    toggle(true);
  });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    mouseInside = false;
    stage.dataset.pointer = 'touch';
  });
  stage.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    mouseInside = false;
    if (!stage.querySelector(':focus-visible')) toggle(false);
  });
  stage.addEventListener('focusout', event => {
    if (stage.contains(event.relatedTarget)) return;
    const movedOutside = Boolean(event.relatedTarget);
    queueMicrotask(() => {
      if ((!mouseInside || movedOutside) && !stage.contains(document.activeElement)) toggle(false);
    });
  });
  document.addEventListener('pointerdown', event => {
    if (expanded && !stage.contains(event.target)) toggle(false);
  });
  stage.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !expanded) return;
    event.preventDefault();
    toggle(false);
    launch.focus({ preventScroll: true });
  });
  document.addEventListener('portfolio:language', () => {
    language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    launchLabel.textContent = expanded ? copy[language].close : copy[language].open;
    for (const point of pointButtons) {
      point.querySelector('.project-orb-point-label').textContent = projectName(projects[point.dataset.project]);
    }
    if (activeSlug) focusLabel.textContent = projectName(projects[activeSlug]);
    if (expanded) renderDetails();
  });

  if (!context) {
    stage.classList.add('project-orb-fallback', 'is-arrived');
    return;
  }

  function starColors(index) {
    const hue = (index * 137.508) % 360;
    return {
      darkColor: `hsl(${hue} 74% 77%)`,
      lightColor: `hsl(${hue} 58% 17%)`,
    };
  }
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const particleCount = 2500;
  const particles = Array.from({ length: particleCount }, (_, index) => {
    const vertical = 1 - (2 * index + 1) / particleCount;
    const horizontal = Math.sqrt(1 - vertical * vertical);
    const angle = index * goldenAngle + .015 * Math.random();
    const layer = .91 + .1 * Math.random();
    const spreadAngle = Math.random() * Math.PI * 2;
    const spreadRadius = 2 + Math.random() ** 1.5 * 75;
    return {
      x: Math.cos(angle) * horizontal * layer,
      y: vertical * layer,
      z: Math.sin(angle) * horizontal * layer,
      size: .34 + Math.random() ** 2 * 1.25,
      opacity: .14 + Math.random() * .52,
      ...starColors(index),
      spreadX: Math.cos(spreadAngle) * spreadRadius,
      spreadY: Math.sin(spreadAngle) * spreadRadius,
      spreadRadius,
      scatterX: Math.random(),
      scatterY: Math.random(),
      scatter: Math.random() < .26,
    };
  });

  const stars = Array.from({ length: 225 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    size: .35 + Math.random() ** 2.5 * 1.3,
    opacity: .12 + Math.random() ** 2 * .42,
    ...starColors(particleCount + index),
  }));
  let width = 0;
  let height = 0;
  let constellationHeight = 0;
  let inView = false;
  let frame;
  let lastTime;
  const turnDuration = 72000;
  let azimuth = .3;
  let arrival = 0;
  let dispersion = 0;
  const focusWeights = new Float32Array(featured.length);

  function scheduleFrame() {
    if (!context || frame) return;
    frame = window.requestAnimationFrame(paint);
  }

  function resize() {
    const size = stage.getBoundingClientRect();
    width = size.width;
    height = size.height;
    stage.style.setProperty('--project-orb-diameter', `${2 * Math.min(width * .29, height * .32, 215)}px`);
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    scheduleFrame();
  }

  function drawStars(lightMode) {
    for (const star of stars) {
      context.globalAlpha = star.opacity;
      context.fillStyle = lightMode ? star.lightColor : star.darkColor;
      const size = lightMode ? star.size * 1.45 : star.size;
      context.fillRect(star.x * width, star.y * height, size, size);
    }
    context.globalAlpha = 1;
  }

  function drawParticles(entered, dispersed, lightMode) {
    const radius = Math.min(width * .29, height * .32, 215);
    const centerX = width * .5;
    const centerY = height * (.45 - .81 * (1 - entered) ** 3);
    const shellOpacity = .28 + .72 * entered;
    const azimuthCos = Math.cos(azimuth);
    const azimuthSin = Math.sin(azimuth);
    const tiltCos = Math.cos(.27);
    const tiltSin = Math.sin(.27);
    const flow = dispersed < .5 ? 2 * dispersed ** 2 : 1 - (-2 * dispersed + 2) ** 2 / 2;
    const surge = Math.sin(Math.PI * flow);
    const stride = width < 400 ? 2 : 1;
    const clusterScale = width < 400 ? .65 : 1;
    const zooms = Array.from(focusWeights, weight => weight ** 2 * (3 - 2 * weight));
    const greatestZoom = Math.max(...zooms);
    const nodeSpace = constellationHeight || height;

    if (flow < 1) {
      const halo = context.createRadialGradient(centerX, centerY, radius * .55, centerX, centerY, radius * 1.16);
      halo.addColorStop(0, '#9cc9ee00');
      halo.addColorStop(.63, '#9cc9ee08');
      halo.addColorStop(.75, '#9cc9ee20');
      halo.addColorStop(1, '#9cc9ee00');
      context.globalAlpha = shellOpacity * (1 - flow);
      context.fillStyle = halo;
      context.fillRect(centerX - radius * 1.16, centerY - radius * 1.16, radius * 2.32, radius * 2.32);
    }

    for (let index = 0; index < particles.length; index += stride) {
      const particle = particles[index];
      const rotatedX = particle.x * azimuthCos - particle.z * azimuthSin;
      const depth = particle.x * azimuthSin + particle.z * azimuthCos;
      const rotatedY = particle.y * tiltCos - depth * tiltSin;
      const z = particle.y * tiltSin + depth * tiltCos;
      const limb = (1 - Math.abs(z)) ** 4;
      const projection = 1 / (1 - .07 * z);
      const sphereX = centerX + rotatedX * radius * projection;
      const sphereY = centerY + rotatedY * radius * projection;
      const shellLight = particle.opacity * (.16 + .22 * (z + 1) / 2 + .75 * limb) * shellOpacity;
      const node = Math.floor(index / stride) % coordinates.length;
      const [nodeX, nodeY] = coordinates[node];
      const zoom = particle.scatter ? 0 : zooms[node];
      const background = greatestZoom - zoom;
      const clusterRadius = particle.spreadRadius * clusterScale;
      const spreadX = particle.spreadX * clusterScale;
      const spreadY = particle.spreadY * clusterScale;
      const targetX = particle.scatter ? particle.scatterX * width : (nodeX + (.5 - nodeX) * zoom) * width + spreadX * (1 + zoom);
      const targetY = particle.scatter ? particle.scatterY * height : (nodeY + (.45 - nodeY) * zoom) * nodeSpace + spreadY * (1 + zoom);
      const x = sphereX + (targetX - sphereX) * flow + spreadX * surge;
      const y = sphereY + (targetY - sphereY) * flow + spreadY * surge;
      const pointLight = particle.opacity * (particle.scatter ? .15 : .31 + .56 * zoom) * (1 - clusterRadius / 110) * (1 - .63 * background);
      const size = (lightMode ? .8 + particle.size * 1.45 : particle.size) * projection * (1 + flow * (.32 * background + .8 * zoom));
      context.globalAlpha = shellLight * (1 - flow) + pointLight * flow;
      if (lightMode) context.globalAlpha = Math.min(.95, context.globalAlpha * 1.6 + .16);
      const projectColor = starPalette[node % starPalette.length][lightMode ? 1 : 0];
      context.fillStyle = flow > .45 && !particle.scatter ? projectColor : lightMode ? particle.lightColor : particle.darkColor;
      context.fillRect(x, y, size, size);
    }
    context.globalAlpha = 1;
  }

  function paint(time) {
    frame = undefined;
    if (!width || !height || document.hidden) {
      lastTime = undefined;
      return;
    }
    const idle = !expanded && arrival === 1 && dispersion === 0;
    if (idle && inView && !reducedMotion.matches && lastTime !== undefined && time - lastTime < 30) {
      scheduleFrame();
      return;
    }
    if (expanded) constellationHeight = points.clientHeight;
    const elapsedFrame = lastTime === undefined ? 16 : Math.min(time - lastTime, 64);
    lastTime = time;
    if (reducedMotion.matches) {
      arrival = 1;
      dispersion = expanded ? 1 : 0;
    } else if (inView) {
      if (!expanded) azimuth = (azimuth + 2 * Math.PI * elapsedFrame / turnDuration) % (2 * Math.PI);
      arrival = Math.min(1, arrival + elapsedFrame / 1120);
      dispersion = expanded ? Math.min(1, dispersion + elapsedFrame / 800) : Math.max(0, dispersion - elapsedFrame / 700);
    }

    const focusIndex = featured.indexOf(activeSlug);
    let refocusing = false;
    for (let index = 0; index < focusWeights.length; index += 1) {
      const target = Number(index === focusIndex);
      if (reducedMotion.matches) focusWeights[index] = target;
      else if (inView) {
        const weight = focusWeights[index];
        focusWeights[index] = target ? Math.min(1, weight + elapsedFrame / 440) : Math.max(0, weight - elapsedFrame / 360);
      }
      if (focusWeights[index] !== target) refocusing = true;
    }

    context.clearRect(0, 0, width, height);
    const lightMode = document.documentElement.dataset.theme === 'light';
    drawStars(lightMode);
    drawParticles(arrival, dispersion, lightMode);
    const transitioning = arrival < 1 || dispersion !== Number(expanded) || refocusing;
    if (inView && !reducedMotion.matches && (transitioning || !expanded)) scheduleFrame();
    else lastTime = undefined;
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) return;
      stage.classList.add('is-arrived');
      scheduleFrame();
    }, { threshold: .12 });
    observer.observe(stage);
  } else {
    inView = true;
    stage.classList.add('is-arrived');
  }
  document.addEventListener('visibilitychange', () => {
    lastTime = undefined;
    if (!document.hidden && inView) scheduleFrame();
  });
  document.addEventListener('portfolio:theme', scheduleFrame);
  reducedMotion.addEventListener('change', scheduleFrame);
  resize();
})();
