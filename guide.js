(() => {
  const copy = {
    en: {
      welcome: 'I can show you what Nourchene builds, how her projects work, and where to reach her.',
      listen: 'Listen',
      stop: 'Stop audio',
      playing: 'Reading the answer aloud.',
      audioUnavailable: 'Voice playback is unavailable in this browser.',
      audioError: 'The browser could not play this answer.',
      voice: 'en-US',
      prompts: [
        {
          id: 'intro',
          label: 'Meet Nourchene',
          answer: 'Nourchene Dridi is a Data Science and AI engineering student. She builds full-stack applications and works with natural language processing and retrieval-augmented generation.',
        },
        {
          id: 'nutrition',
          label: 'Explore her RAG chatbot',
          answer: 'Nourchene’s Nutritionist Chatbot uses retrieval-augmented generation. It retrieves relevant information first and then uses that context to generate a response. The project walkthrough shows how those steps fit together.',
          link: 'Explore the chatbot',
        },
        {
          id: 'fitpredict',
          label: 'What is FitPredict?',
          answer: 'FitPredict is a machine learning project that explores how eating habits, physical activity, and lifestyle can be used to predict obesity levels.',
          link: 'Explore FitPredict',
        },
        {
          id: 'contact',
          label: 'Get in touch',
          answer: 'Nourchene is open to internships and entry-level roles, including remote opportunities or relocation. Her contact section links to her email, LinkedIn, and CV.',
          link: 'Go to contact',
        },
      ],
    },
    fr: {
      welcome: 'Je peux vous présenter les projets de Nourchene, expliquer leur fonctionnement et vous indiquer comment la contacter.',
      listen: 'Écouter',
      stop: 'Arrêter la lecture',
      playing: 'Lecture de la réponse à voix haute.',
      audioUnavailable: 'La lecture vocale est indisponible dans ce navigateur.',
      audioError: 'Le navigateur n’a pas pu lire cette réponse.',
      voice: 'fr-FR',
      prompts: [
        {
          id: 'intro',
          label: 'Découvrir Nourchene',
          answer: 'Nourchene Dridi est élève ingénieure en science des données et intelligence artificielle. Elle développe des applications full-stack et travaille sur le traitement automatique du langage et la génération augmentée par la recherche.',
        },
        {
          id: 'nutrition',
          label: 'Explorer son chatbot RAG',
          answer: 'Le chatbot nutritionniste de Nourchene utilise la génération augmentée par la recherche. Il recherche d’abord des informations pertinentes, puis s’appuie sur ce contexte pour générer une réponse. La présentation du projet illustre ces étapes.',
          link: 'Explorer le chatbot',
        },
        {
          id: 'fitpredict',
          label: 'Qu’est-ce que FitPredict ?',
          answer: 'FitPredict est un projet de machine learning qui explore comment les habitudes alimentaires, l’activité physique et le mode de vie peuvent servir à prédire un niveau d’obésité.',
          link: 'Explorer FitPredict',
        },
        {
          id: 'contact',
          label: 'La contacter',
          answer: 'Nourchene est ouverte aux stages et aux premiers postes, à distance ou avec mobilité. Vous trouverez son adresse e-mail, son profil LinkedIn et son CV dans la section Contact.',
          link: 'Aller à la section Contact',
        },
      ],
    },
  };

  const orb = document.getElementById('orb');
  const trigger = document.getElementById('guide-trigger');
  const guide = document.getElementById('guide');
  const closeButton = document.getElementById('guide-close');
  const prompts = document.getElementById('guide-prompts');
  const answer = document.getElementById('guide-answer');
  const link = document.getElementById('guide-link');
  const listen = document.getElementById('guide-listen');
  const audioStatus = document.getElementById('guide-audio-status');
  const linkLabel = link.querySelector('[data-guide-link-label]') || link;
  const listenLabel = listen.querySelector('[data-guide-listen-label]') || listen;
  const synthesis = window.speechSynthesis;
  const canSpeak = Boolean(synthesis && window.SpeechSynthesisUtterance);
  let selectedPrompt;
  let speech;

  function languageCopy() {
    return document.documentElement.lang.toLowerCase().startsWith('fr') ? copy.fr : copy.en;
  }

  function updateAudio(active, message = '') {
    const text = languageCopy();
    listenLabel.textContent = active ? text.stop : text.listen;
    audioStatus.textContent = canSpeak ? message : text.audioUnavailable;
    for (const element of [orb, guide]) {
      if (active) element.dataset.speaking = 'true';
      else delete element.dataset.speaking;
    }
  }

  function stopAudio() {
    if (speech) {
      speech = undefined;
      synthesis.cancel();
    }
    updateAudio(false);
  }

  function renderAnswer() {
    const text = languageCopy();
    const prompt = text.prompts.find(({ id }) => id === selectedPrompt);
    answer.textContent = prompt?.answer || text.welcome;
    link.hidden = !prompt?.link;

    if (prompt?.link) {
      link.href = `#${prompt.id}`;
      linkLabel.textContent = prompt.link;
    } else {
      link.removeAttribute('href');
      linkLabel.textContent = '';
    }

    for (const button of prompts.children) {
      button.setAttribute('aria-pressed', String(button.dataset.prompt === selectedPrompt));
    }
  }

  function renderPrompts() {
    const buttons = languageCopy().prompts.map(({ id, label }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.prompt = id;
      button.textContent = label;
      button.addEventListener('click', () => {
        stopAudio();
        selectedPrompt = id;
        renderAnswer();
      });
      return button;
    });

    prompts.replaceChildren(...buttons);
    renderAnswer();
  }

  function openGuide() {
    if (!guide.open) {
      guide.showModal();
      orb.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-expanded', 'true');
    }
    closeButton.focus();
  }

  function closeGuide() {
    stopAudio();
    guide.close();
  }

  orb.addEventListener('click', openGuide);
  trigger.addEventListener('click', openGuide);
  closeButton.addEventListener('click', closeGuide);
  link.addEventListener('click', closeGuide);
  guide.addEventListener('cancel', stopAudio);
  guide.addEventListener('close', () => {
    stopAudio();
    orb.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-expanded', 'false');
  });

  listen.disabled = !canSpeak;
  listen.addEventListener('click', () => {
    if (speech) {
      stopAudio();
      return;
    }

    const text = languageCopy();
    const utterance = new window.SpeechSynthesisUtterance(answer.textContent);
    utterance.lang = text.voice;
    utterance.onend = () => {
      if (speech !== utterance) return;
      speech = undefined;
      updateAudio(false);
    };
    utterance.onerror = () => {
      if (speech !== utterance) return;
      speech = undefined;
      updateAudio(false, text.audioError);
    };

    speech = utterance;
    updateAudio(true, text.playing);
    try {
      synthesis.speak(utterance);
    } catch {
      utterance.onerror();
    }
  });

  document.addEventListener('portfolio:language', () => {
    const focusedPrompt = document.activeElement?.dataset.prompt;
    stopAudio();
    renderPrompts();

    if (guide.open && focusedPrompt) {
      prompts.querySelector(`[data-prompt="${focusedPrompt}"]`)?.focus();
    }
  });

  renderPrompts();
  updateAudio(false);
})();
