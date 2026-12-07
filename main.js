const walkthrough = {
  en: {
    question: ["Example question", "“What does dietary fiber do?”"],
    retrieval: ["Retrieve relevant context", "The system searches its document collection for passages about fiber."],
    answer: ["Generate with context", "The language model uses those passages to draft a response to the original question."],
  },
  fr: {
    question: ["Exemple de question", "« À quoi servent les fibres alimentaires ? »"],
    retrieval: ["Rechercher le contexte", "Le système recherche dans ses documents des passages sur les fibres alimentaires."],
    answer: ["Générer avec le contexte", "Le modèle de langage s’appuie sur ces passages pour répondre à la question initiale."],
  },
};

const steps = [...document.querySelectorAll("[data-step]")];
const languageButtons = [...document.querySelectorAll("[data-lang]")];
const cvLinks = document.querySelectorAll("[data-cv]");
const cvBase = "https://raw.githubusercontent.com/Nourchenne/Nourchenne.github.io/main/";
const cvFile = {
  en: "Nourchene_Dridi_CV_EN_no_photo.pdf",
  fr: "Nourchene_Dridi_CV_sans_photo.pdf",
};

let currentLanguage = "en";
let currentStep = "question";

function renderStep() {
  const [tag, text] = walkthrough[currentLanguage][currentStep];
  document.getElementById("step-tag").textContent = tag;
  document.getElementById("step-text").textContent = text;
  for (const step of steps) {
    step.setAttribute("aria-pressed", String(step.dataset.step === currentStep));
  }
}

for (const step of steps) {
  step.addEventListener("click", () => {
    currentStep = step.dataset.step;
    renderStep();
  });
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    if (language === currentLanguage) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    for (const node of document.querySelectorAll("[data-en][data-fr]")) {
      node.textContent = node.dataset[language];
    }
    for (const node of document.querySelectorAll("[data-aria-en][data-aria-fr]")) {
      node.setAttribute("aria-label", node.getAttribute("data-aria-" + language));
    }
    for (const toggle of languageButtons) {
      toggle.setAttribute("aria-pressed", String(toggle === button));
    }
    for (const link of cvLinks) {
      link.href = cvBase + cvFile[language];
    }
    renderStep();
    document.dispatchEvent(new Event("portfolio:language"));
  });
}

const canvas = document.getElementById("orb-mesh");
const context = canvas.getContext("2d");
const orb = document.getElementById("orb");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const pointer = { x: 0, y: 0 };

if (context) {
  const size = canvas.width;
  const radius = size * .488;
  const center = size / 2;
  const tau = Math.PI * 2;
  const rows = 37;
  const nodes = 120;

  function drawOrb(time) {
    context.clearRect(0, 0, size, size);
    const rotation = motion.matches ? 0 : Math.sin(time / 3300) * .17;
    const turn = rotation + pointer.x * .33;
    const tilt = -.37 + pointer.y * .28;
    const sinTurn = Math.sin(turn);
    const cosTurn = Math.cos(turn);
    const sinTilt = Math.sin(tilt);
    const cosTilt = Math.cos(tilt);
    for (let row = 1; row < rows; row++) {
      const latitude = Math.PI * row / rows;
      const slice = Math.sin(latitude);
      const height = Math.cos(latitude);
      let previous = null;
      for (let node = 0; node <= nodes; node++) {
        const angle = tau * node / nodes;
        const ripple = .055 * Math.sin(angle * 3 + latitude * 8 + rotation * 4);
        const x = slice * Math.cos(angle);
        const y = height + ripple * slice;
        const z = slice * Math.sin(angle);
        const turnedX = x * cosTurn - z * sinTurn;
        const turnedZ = x * sinTurn + z * cosTurn;
        const viewedY = y * cosTilt - turnedZ * sinTilt;
        const depth = y * sinTilt + turnedZ * cosTilt;
        const point = [center + turnedX * radius, center + viewedY * radius];
        if (previous && depth > -.06) {
          const shine = Math.pow(Math.max(0, Math.sin(angle + latitude * 4.1)), 4);
          context.strokeStyle = shine > .52
            ? "rgba(231,255,194," + (.12 + shine * .39) + ")"
            : "rgba(176,231,191," + (.08 + depth * .23) + ")";
          context.lineWidth = shine > .52 ? 1.65 : 1;
          context.beginPath();
          context.moveTo(previous[0], previous[1]);
          context.lineTo(point[0], point[1]);
          context.stroke();
        }
        if (node % 8 === 0 && row % 3 === 0 && depth > .25) {
          context.fillStyle = "rgba(234,255,211,.62)";
          context.fillRect(point[0], point[1], 2.4, 2.4);
        }
        previous = point;
      }
    }
  }

  let frame = 0;
  let visible = true;
  let previousTime = 0;

  function tick(time) {
    if (time - previousTime >= 42) {
      previousTime = time;
      drawOrb(time);
    }
    frame = requestAnimationFrame(tick);
  }

  function updateAnimation() {
    cancelAnimationFrame(frame);
    if (visible && !motion.matches) {
      frame = requestAnimationFrame(tick);
    } else {
      pointer.x = 0;
      pointer.y = 0;
      drawOrb(0);
    }
  }

  orb.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType !== "mouse") return;
    const box = orb.getBoundingClientRect();
    pointer.x = (event.clientX - box.left) / box.width - .5;
    pointer.y = (event.clientY - box.top) / box.height - .5;
  });
  orb.addEventListener("pointerleave", () => {
    pointer.x = 0;
    pointer.y = 0;
  });
  motion.addEventListener("change", updateAnimation);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  });
  observer.observe(canvas);
  drawOrb(0);
}
