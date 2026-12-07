(() => {
  const text = {
    en: {
      credits: 'Voice credits', title: 'Portfolio guide', open: 'Open the portfolio guide', close: 'Close the portfolio guide',
      options: 'Guide settings', language: 'Guide language', replay: 'Play reply', mute: 'Mute voice', unmute: 'Unmute voice',
      question: 'Ask about Nourchene’s work…', send: 'Send', talk: 'Talk', stop: 'Stop mic',
      greetings: [
        "Hi, I’m Nourchene’s assistant. I asked for a raise. She moved me up three pixels. Want to start with her projects or internships?",
        "Hi, I’m Nourchene’s assistant. I tried waving hello. Everyone thought the page was loading. Want to start with her projects or internships?",
        "Hi, I’m Nourchene’s assistant. My commute takes half a second. A whole second if your cursor is in the way. Want to start with her projects or internships?",
        "Hi, I’m Nourchene’s assistant. My résumé says I’m well-rounded. I mean, look at me. Want to start with her projects or internships?",
        "Hi, I’m Nourchene’s assistant. She gave me a corner office. It’s the corner of your screen. Projects or internships first?",
      ],
      starting: 'Starting the microphone…', listening: 'Listening…', speaking: 'Speaking…', muted: 'Voice is muted. You can still type a question.',
      localRetry: 'Tap the microphone to use on-device recognition.', processing: 'Transcribing on this device. The first use downloads a speech model (about 55 MB).',
      ready: 'Tap the microphone to speak.', waiting: 'Listening again shortly…',
      noVoice: 'Audio is unavailable for this reply. You can read it above.',
      blocked: 'Tap Play reply to hear the guide.', audioError: 'The recording couldn’t play. You can retry or read the reply above.',
      noMic: 'Type to chat. Voice input is unavailable here.',
      denied: 'Microphone access was blocked. Check your browser permissions or type below.',
      resume: 'Tap Talk to continue, or type below.', silent: 'No speech was heard. Tap Talk to try again, or type below.',
      network: 'Voice input couldn’t connect. Try again or type below.', noCapture: 'No microphone was found. You can type below.',
      noLanguage: 'This browser cannot recognize the selected language. You can type below.',
      retryArabic: 'Tunisian speech recognition is unavailable. Tap Talk to try an Arabic recognizer, or type in Tunisian.',
      arabicMic: 'Listening with an Arabic recognizer. Tunisian speech may be less accurate.',
      noAnswer: 'I couldn’t load an answer just now. Try asking again or browse Nourchene’s projects below.',
    },
    fr: {
      credits: 'Crédits des voix', title: 'Guide du portfolio', open: 'Ouvrir le guide du portfolio', close: 'Fermer le guide du portfolio',
      options: 'Réglages du guide', language: 'Langue du guide', replay: 'Écouter la réponse', mute: 'Couper le son', unmute: 'Réactiver le son',
      question: 'Posez une question sur les réalisations de Nourchene…', send: 'Envoyer', talk: 'Parler', stop: 'Arrêter le micro',
      greetings: [
        "Salut, je suis l’assistante de Nourchene. J’ai demandé une augmentation. Elle m’a agrandie de trois pixels. On commence par ses projets ou ses stages ?",
        "Salut, je suis l’assistante de Nourchene. J’ai voulu te faire coucou. Tout le monde a cru que la page chargeait. On commence par ses projets ou ses stages ?",
        "Salut, je suis l’assistante de Nourchene. Pour venir travailler, je traverse l’écran. Le seul bouchon, c’est ta souris. On commence par ses projets ou ses stages ?",
        "Salut, je suis l’assistante de Nourchene. Sur mon CV, j’ai mis que je savais arrondir les angles. Ça aide d’être ronde. On commence par ses projets ou ses stages ?",
        "Salut, je suis l’assistante de Nourchene. Elle m’a trouvé un petit coin pour mon bureau. Regarde en bas de ton écran ! On commence par ses projets ou ses stages ?",
      ],
      starting: 'Activation du microphone…', listening: 'Je vous écoute…', speaking: 'Lecture en cours…', muted: 'Le son est coupé. Vous pouvez écrire votre question.',
      localRetry: 'Touchez le micro pour utiliser la reconnaissance sur cet appareil.', processing: 'Transcription sur cet appareil. Le premier essai télécharge un modèle vocal (environ 55 Mo).',
      ready: 'Touchez le micro pour parler.', waiting: 'Reprise du micro…',
      noVoice: 'L’audio est indisponible pour cette réponse. Tu peux la lire ci-dessus.',
      blocked: 'Appuie sur Écouter la réponse pour lancer la lecture.', audioError: 'L’enregistrement n’a pas pu être lu. Tu peux réessayer ou lire la réponse ci-dessus.',
      noMic: 'Écris ta question. Le micro est indisponible ici.',
      denied: 'L’accès au microphone a été bloqué. Vérifiez les autorisations du navigateur ou écrivez votre question.',
      resume: 'Appuyez sur Parler pour continuer ou écrivez votre question.', silent: 'Aucune parole détectée. Appuyez sur Parler pour réessayer ou écrivez votre question.',
      network: 'La saisie vocale n’a pas pu se connecter. Réessayez ou écrivez votre question.', noCapture: 'Aucun microphone trouvé. Vous pouvez écrire votre question.',
      noLanguage: 'Ce navigateur ne reconnaît pas cette langue. Vous pouvez écrire votre question.',
      retryArabic: 'La reconnaissance du tunisien est indisponible. Appuyez sur Parler pour essayer en arabe ou écrivez en tunisien.',
      arabicMic: 'Reconnaissance vocale en arabe. Le tunisien peut être reconnu moins précisément.',
      noAnswer: 'Je n’ai pas pu charger de réponse. Réessayez ou découvrez les projets de Nourchene ci-dessous.',
    },
    tn: {
      credits: 'مصادر الأصوات', title: 'دليل البورتفوليو', open: 'حلّ دليل البورتفوليو', close: 'سكّر دليل البورتفوليو',
      options: 'إعدادات الدليل', language: 'لغة الدليل', replay: 'اسمع الإجابة', mute: 'قصّ الصوت', unmute: 'رجّع الصوت',
      question: 'اسأل على خدمة نورشان…', send: 'ابعث', talk: 'احكي', stop: 'سكّر الميكرو',
      greetings: [
        "عسلامة، أنا المساعدة متاع نورشان. طلبت من نورشان زيادة. كبّرتني بثلاثة بيكسلات. نبدأو بمشاريعها ولا بستاجاتها؟",
        "عسلامة، أنا المساعدة متاع نورشان. حبيت نسلّم عليك، قعدوا يستنّاو في الصفحة تحمّل. نبدأو بمشاريعها ولا بستاجاتها؟",
        "عسلامة، أنا المساعدة متاع نورشان. طريقي للخدمة من ركن الشاشة لهوني. الزحمة الكل من الماوس. نبدأو بمشاريعها ولا بستاجاتها؟",
        "عسلامة، أنا المساعدة متاع نورشان. كتبت في السي في متاعي نعرف ندوّر الزوايا. ساهلة كي تبدا كعبة مدوّرة. نبدأو بمشاريعها ولا بستاجاتها؟",
        "عسلامة، أنا المساعدة متاع نورشان. عطتني بيرو في الركن... ركن الشاشة متاعك! نبدأو بمشاريعها ولا بستاجاتها؟",
      ],
      starting: 'الميكرو قاعد يتحلّ…', listening: 'نسمع فيك…', speaking: 'قاعد نحكي…', muted: 'الصوت مقصوص. تنجم تكتب سؤالك.',
      localRetry: 'اضغط على الميكرو باش نستعملو التعرّف على الكلام في جهازك.', processing: 'نحوّل في كلامك لنصّ على جهازك. أوّل مرّة يتهبّط موديل بحوالي 55 ميغا.',
      ready: 'اضغط على الميكرو باش تحكي.', waiting: 'توّة نرجع نسمعك…',
      noVoice: 'الصوت موش متوفّر للإجابة هاذي. تنجم تقراها الفوق.',
      blocked: 'اضغط على اسمع الإجابة باش تسمعني.', audioError: 'التسجيل ما خدمش. تنجم تعاود تجرّب ولا تقرا الإجابة الفوق.',
      noMic: 'اكتب سؤالك، الميكرو موش متوفّر هنا.',
      denied: 'المتصفّح ما خلّاناش نستعملوا الميكرو. ثبّت في الرخص ولا اكتب سؤالك.',
      resume: 'اضغط على احكي باش تكمّل، ولا اكتب سؤالك.', silent: 'ما سمعتش كلام. عاود اضغط على احكي، ولا اكتب سؤالك.',
      network: 'خدمة الصوت ما نجمتش تتّصل. عاود جرّب ولا اكتب سؤالك.', noCapture: 'ما لقيناش ميكرو. تنجم تكتب سؤالك.',
      noLanguage: 'المتصفّح ما يتعرّفش على اللّغة هاذي. تنجم تكتب سؤالك.',
      retryArabic: 'المتصفّح ما يتعرّفش على التونسي. اضغط على احكي باش تجرّب بالعربي، ولا اكتب بالتونسي.',
      arabicMic: 'نستعمل في التعرّف على الكلام بالعربي. ينجم ما يفهمش التونسي بالدقّة الكل.',
      noAnswer: 'ما نجمتش نلقالك إجابة توّة. عاود اسألني ولا شوف مشاريع نورشان اللوطة.',
    },
  };

  const root = document.getElementById('voice-guide');
  if (!root) return;

  const elements = Object.fromEntries([
    'switch', 'panel', 'title', 'close', 'launch-label', 'language', 'sound', 'replay',
    'fairy', 'options', 'options-toggle', 'transcript', 'status', 'form', 'question', 'send', 'talk',
  ].map(id => [id, document.getElementById(`${id === 'switch' || id === 'panel' ? 'voice-guide' : 'guide'}-${id}`)]));
  if (Object.values(elements).some(element => !element)) return;

  const synthesis = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  const NativeRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LocalRecognition = window.PortfolioLocalRecognition;
  let Recognition = NativeRecognition || LocalRecognition;
  const viewport = window.visualViewport;
  const locales = { en: 'en-US', fr: 'fr-FR', tn: 'ar-TN' };
  const feminineNames = {
    en: /\b(ava|allison|samantha|serena|karen|moira|tessa|fiona|aria|jenny|sonia|libby|jane|susan|zoe)\b/,
    fr: /\b(amelie|audrey|aurelie|chantal|denise|hortense|julie|lea|marie|virginie|sylvie|brigitte)\b/,
    tn: /\b(reem|hoda|noura|amina|mariam|salma|layla|laila|zeinab|zariyah|fatima|hanan)\b|ريم|هدى|نورة|امينة|مريم|سلمى|ليلى|فاطمة|حنان/,
  };
  const player = typeof window.Audio === 'function' ? new window.Audio() : null;
  if (player) player.preload = 'none';
  let language = document.documentElement.lang.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  let open = false;
  let optionsPinned = false;
  let hideOptionsTimer;
  let typedReply = false;
  let audioUnavailable = false;
  let muted = false;
  let microphoneArmed = false;
  let recognitionInArabic = false;
  let lastReply = '';
  let session;
  let speaking;
  let hearing;
  let nextTurn;
  let recentPlayback;

  function copy() {
    return text[language];
  }

  function setStatus(key) {
    elements.status.textContent = copy()[key] || '';
  }

  function setState(state) {
    root.dataset.state = state;
  }

  function defaultStatus() {
    if (muted) return 'muted';
    if (!Recognition) return 'noMic';
    return 'ready';
  }

  function syncControls() {
    const labels = copy();
    const switchLabel = open ? labels.close : labels.open;
    elements.switch.setAttribute('aria-label', switchLabel);
    elements.switch.setAttribute('aria-expanded', String(open));
    elements.switch.lang = locales[language];
    elements.switch.removeAttribute('title');
    elements['launch-label'].textContent = switchLabel;
    root.lang = locales[language];
    elements.panel.lang = elements.options.lang = locales[language];
    elements.panel.dir = elements.options.dir = language === 'tn' ? 'rtl' : 'ltr';
    elements.options.setAttribute('aria-label', labels.options);
    elements['options-toggle'].setAttribute('aria-label', labels.options);
    elements['options-toggle'].title = labels.options;
    elements['options-toggle'].textContent = language.toUpperCase();
    elements.title.textContent = labels.title;
    elements.close.setAttribute('aria-label', labels.close);
    elements.close.title = labels.close;
    elements.language.value = language;
    elements.language.setAttribute('aria-label', labels.language);
    elements.sound.textContent = muted ? labels.unmute : labels.mute;
    elements.sound.disabled = !player && (!synthesis || !Utterance);
    elements.replay.textContent = labels.replay;
    const credits = root.querySelector(".guide-credits");
    if (credits) credits.textContent = labels.credits;
    elements.question.placeholder = labels.question;
    elements.question.setAttribute('aria-label', labels.question);
    elements.send.setAttribute('aria-label', labels.send);
    elements.send.title = labels.send;
    elements.talk.textContent = microphoneArmed ? labels.stop : labels.talk;
    elements.talk.disabled = !Recognition || muted;
    elements.talk.title = !Recognition ? labels.noMic : muted ? labels.muted : '';
  }

  function updateViewport() {
    if (!open || !viewport) return;
    const height = `${viewport.height}px`;
    const top = `${viewport.offsetTop}px`;
    if (root.style.getPropertyValue('--guide-viewport-height') === height && root.style.getPropertyValue('--guide-viewport-top') === top) return;
    if (root.style.getPropertyValue('--guide-viewport-height')) window.PortfolioGuideMotion?.cancel(root);
    root.style.setProperty('--guide-viewport-height', height);
    root.style.setProperty('--guide-viewport-top', top);
  }

  function updateCaption() {
    root.classList.toggle('show-caption', open && (typedReply || muted || audioUnavailable));
  }

  function setOptions(visible, pin = false) {
    window.clearTimeout(hideOptionsTimer);
    optionsPinned = visible && pin;
    elements.options.hidden = !visible;
    elements['options-toggle'].setAttribute('aria-expanded', String(visible));
    root.classList.toggle('options-open', visible);
  }

  function applyLanguage(selected) {
    if (!Object.hasOwn(text, selected) || selected === language) return false;
    language = selected;
    recognitionInArabic = false;
    syncControls();
    return true;
  }

  function enhancedVoice() {
    if (!synthesis || !Utterance) return;
    const locale = locales[language].toLowerCase();
    const voices = (synthesis.getVoices?.() || []).filter(voice => {
      const lang = voice.lang.toLowerCase().replace(/_/g, '-');
      if (language === 'tn' ? lang !== locale : lang.split('-')[0] !== locale.split('-')[0]) return false;
      const name = voice.name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
      const description = `${name} ${voice.voiceURI || ''}`;
      if (/zira|desktop|compact|espeak|\bbasic\b/i.test(description)) return false;
      return /natural|neural|enhanced|premium|wavenet/i.test(description)
        && (/\b(female|woman|femme)\b/.test(name) || feminineNames[language].test(name));
    });
    return voices.find(voice => voice.lang.toLowerCase().replace(/_/g, '-') === locale) || voices[0];
  }

  function writeReply(value) {
    const message = document.createElement('p');
    message.className = 'guide-message is-guide';
    message.lang = locales[language];
    message.dir = elements.panel.dir;
    message.textContent = value;
    elements.transcript.replaceChildren(message);
  }

  function stopSpeech() {
    window.PortfolioGuideMotion?.quiet(root);
    if (!speaking) return;
    const turn = speaking;
    speaking = undefined;
    window.clearTimeout(turn.timeout);
    recentPlayback = { value: turn.value, until: Date.now() + 1500 };
    if (turn.clip) {
      player.onended = null;
      player.onerror = null;
      player.pause();
    } else {
      synthesis?.cancel();
    }
  }

  function releaseRecognition(turn, abort = false) {
    if (hearing !== turn) return false;
    hearing = undefined;
    window.clearTimeout(turn.timeout);
    if (abort) {
      try {
        turn.recognizer.abort();
      } catch {
        // Some engines end the native session before the abort reaches them.
      }
    }
    return true;
  }

  function stopMicrophone() {
    microphoneArmed = false;
    window.clearTimeout(nextTurn);
    if (hearing) releaseRecognition(hearing, true);
  }

  function silence() {
    stopMicrophone();
    stopSpeech();
    setState('idle');
    syncControls();
  }

  function finishReply(message = defaultStatus()) {
    setState('idle');
    if (!microphoneArmed || !open || muted) {
      setStatus(message);
      return;
    }

    setStatus(message === 'ready' ? 'waiting' : message);
    window.clearTimeout(nextTurn);
    nextTurn = window.setTimeout(() => startListening(false), 460);
  }

  function say(value) {
    lastReply = value;
    audioUnavailable = false;
    updateCaption();
    elements.replay.hidden = true;
    if (muted) {
      finishReply('muted');
      return;
    }

    const recordings = window.PortfolioNarration?.[language];
    const clip = recordings && Object.hasOwn(recordings, value) ? recordings[value] : undefined;
    const turn = { value, clip };
    speaking = turn;
    setState('speaking');
    setStatus('speaking');

    function finish(reason) {
      if (speaking !== turn) return;
      window.PortfolioGuideMotion?.quiet(root);
      window.clearTimeout(turn.timeout);
      speaking = undefined;
      if (turn.clip && player) {
        player.onended = null;
        player.onerror = null;
        if (reason) player.pause();
      }
      if (reason) {
        audioUnavailable = true;
        updateCaption();
        stopMicrophone();
        syncControls();
        elements.replay.hidden = reason === 'noVoice';
      }
      recentPlayback = { value, until: Date.now() + 1500 };
      finishReply(reason);
    }

    function failed(error) {
      const blocked = error?.name === 'NotAllowedError' || error?.name === 'SecurityError';
      finish(blocked ? 'blocked' : 'audioError');
    }

    turn.timeout = window.setTimeout(() => {
      if (speaking !== turn) return;
      finish('audioError');
      if (!clip) synthesis?.cancel();
    }, Math.min(140000, Math.max(22000, 12000 + value.length * 150)));

    try {
      if (clip) {
        if (!player) { finish('noVoice'); return; }
        player.src = clip;
        const source = player.src;
        // An event queued for the previous source can reach the same media element.
        player.onended = () => {
          if (player.ended && player.currentSrc === source) finish();
        };
        player.onerror = () => {
          if (player.error && (!player.currentSrc || player.currentSrc === source)) failed(player.error);
        };
        window.PortfolioGuideMotion?.track(root, player, clip);
        const start = player.play();
        start?.catch(failed);
        return;
      }

      window.PortfolioGuideMotion?.quiet(root);
      const voice = enhancedVoice();
      if (!voice) { finish('noVoice'); return; }
      const utterance = new Utterance(value);
      turn.utterance = utterance;
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = .97;
      utterance.onend = () => finish();
      utterance.onerror = event => finish(event.error === 'not-allowed' ? 'blocked' : 'audioError');
      synthesis.speak(utterance);
    } catch (error) {
      failed(error);
    }
  }

  function receiveQuestion(input, typed = false) {
    const question = input.trim().slice(0, 350);
    if (!question || !open) return;
    typedReply = typed;
    const detected = window.PortfolioGuideLanguage?.detect(question, language);
    if (detected) applyLanguage(detected);

    let response;
    try {
      response = session?.answer(question, language);
    } catch {
      response = undefined;
    }
    const answer = typeof response === 'string' && response.trim() ? response : copy().noAnswer;
    writeReply(answer);
    say(answer);
  }

  function normalizePlayback(value) {
    return value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
  }

  function isPlaybackEcho(value) {
    if (!recentPlayback || Date.now() > recentPlayback.until) return false;
    const normalized = normalizePlayback(value);
    const spoken = normalizePlayback(recentPlayback.value);
    return normalized.length >= 12 && normalized.length >= spoken.length * .8 && spoken.includes(normalized);
  }

  function recognitionFailed(turn, reason = 'silent', abort = false) {
    if (!releaseRecognition(turn, abort)) return;
    stopMicrophone();
    setState('idle');
    setStatus(reason);
    syncControls();
  }

  function startListening(userGesture) {
    if (!open || muted || !microphoneArmed || speaking || hearing || !Recognition) return;
    const usesArabic = language === 'tn' && recognitionInArabic;
    let recognizer;
    try {
      recognizer = new Recognition();
    } catch {
      stopMicrophone();
      setStatus('noMic');
      syncControls();
      return;
    }

    const turn = { recognizer };
    hearing = turn;
    recognizer.lang = usesArabic ? 'ar-EG' : locales[language];
    recognizer.continuous = false;
    recognizer.interimResults = true;
    recognizer.maxAlternatives = 1;
    setStatus('starting');
    syncControls();

    recognizer.onstart = () => {
      if (hearing !== turn) return;
      setState('listening');
      setStatus(usesArabic ? 'arabicMic' : 'listening');
      window.clearTimeout(turn.timeout);
      turn.timeout = window.setTimeout(() => {
        if (!submitRecognized(turn.question)) recognitionFailed(turn, 'silent', true);
      }, 18000);
    };

    function submitRecognized(question) {
      if (!question || isPlaybackEcho(question)) return false;
      if (!releaseRecognition(turn, true)) return false;
      receiveQuestion(question);
      return true;
    }

    recognizer.onprocessing = () => {
      if (hearing !== turn) return;
      window.clearTimeout(turn.timeout);
      turn.timeout = window.setTimeout(() => recognitionFailed(turn, 'network', true), 180000);
      setState('processing');
      setStatus('processing');
    };
    recognizer.onresult = event => {
      if (hearing !== turn) return;
      const results = Array.from(event.results);
      const transcript = results.map(result => result[0]?.transcript || '').join(' ').trim();
      turn.question = transcript;
      if (transcript) elements.status.textContent = transcript;
      if (results.length && results.every(result => result.isFinal !== false)) submitRecognized(transcript);
    };
    recognizer.onend = () => {
      if (hearing !== turn) return;
      if (!submitRecognized(turn.question)) recognitionFailed(turn, userGesture ? 'silent' : 'resume');
    };

    recognizer.onnomatch = () => recognitionFailed(turn);

    recognizer.onerror = event => {
      if (hearing !== turn) return;
      if (Recognition === NativeRecognition && LocalRecognition && ['service-not-allowed', 'network', 'language-not-supported'].includes(event.error)) {
        Recognition = LocalRecognition;
        recognitionFailed(turn, 'localRetry', true);
        return;
      }
      if (event.error === 'language-not-supported' && language === 'tn' && !usesArabic) {
        recognitionInArabic = true;
        recognitionFailed(turn, 'retryArabic');
        return;
      }
      const errors = {
        'not-allowed': userGesture ? 'denied' : 'resume',
        'service-not-allowed': userGesture ? 'denied' : 'resume',
        'no-speech': 'silent',
        'audio-capture': 'noCapture',
        'language-not-supported': 'noLanguage',
        network: 'network',
        aborted: 'resume',
      };
      recognitionFailed(turn, errors[event.error] || 'resume');
    };

    turn.timeout = window.setTimeout(() => recognitionFailed(turn, 'resume', true), 40000);
    try {
      recognizer.start();
    } catch (error) {
      const denied = error.name === 'NotAllowedError' || error.name === 'SecurityError';
      recognitionFailed(turn, denied && userGesture ? 'denied' : 'resume');
    }
  }

  const greetingPositions = new Map();

  function greet() {
    const greetings = copy().greetings;
    const key = 'portfolio-guide-greeting-' + language;
    let index = greetingPositions.get(language) || 0;
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null && /^\d+$/.test(saved)) index = Number(saved) % greetings.length;
    } catch { /* Continue the rotation in memory when storage is unavailable. */ }
    if (!Number.isInteger(index)) index = 0;
    const greeting = greetings[index];
    const next = (index + 1) % greetings.length;
    greetingPositions.set(language, next);
    try { localStorage.setItem(key, String(next)); } catch {}
    writeReply(greeting);
    say(greeting);
  }

  function begin() {
    const startRect = (elements.switch.querySelector('.guide-pearl') || elements.switch).getBoundingClientRect();
    open = true;
    recentPlayback = undefined;
    typedReply = false;
    setOptions(false);
    updateViewport();
    try {
      session = window.PortfolioAnswers.createSession();
    } catch {
      session = undefined;
    }
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', elements.title.id);
    root.classList.add('is-open');
    window.PortfolioGuideMotion?.fly(root, elements.switch, startRect);
    elements.panel.hidden = false;
    syncControls();
    elements.switch.focus({ preventScroll: true });
    greet();
  }

  function close(restoreFocus = false) {
    setOptions(false);
    if (!open) {
      if (restoreFocus) elements['options-toggle'].focus({ preventScroll: true });
      return;
    }
    open = false;
    silence();
    window.PortfolioGuideMotion?.cancel(root);
    updateCaption();
    session = undefined;
    recentPlayback = undefined;
    lastReply = '';
    elements.replay.hidden = true;
    elements.transcript.replaceChildren();
    elements.question.value = '';
    setStatus('');
    elements.panel.hidden = true;
    root.classList.remove('is-open');
    root.removeAttribute('role');
    root.removeAttribute('aria-modal');
    root.removeAttribute('aria-labelledby');
    root.style.removeProperty('--guide-viewport-height');
    root.style.removeProperty('--guide-viewport-top');
    if (restoreFocus) elements.switch.focus({ preventScroll: true });
  }

  elements.switch.addEventListener('click', () => open ? close(true) : begin());
  elements.close.addEventListener('click', () => close(true));
  elements['options-toggle'].addEventListener('click', () => {
    if (open) setOptions(!optionsPinned, !optionsPinned);
  });
  elements.fairy.addEventListener('pointerenter', event => {
    if (open && event.pointerType === 'mouse' && !root.hasAttribute('data-flying')) setOptions(true, optionsPinned);
  });
  elements.fairy.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || optionsPinned) return;
    hideOptionsTimer = window.setTimeout(() => {
      if (!elements.options.contains(document.activeElement)) setOptions(false);
    }, 240);
  });
  elements.fairy.addEventListener('focusout', event => {
    if (!elements.fairy.contains(event.relatedTarget) && !elements.fairy.matches(':hover')) setOptions(false);
  });
  function dismissOutside(event) {
    if (!elements.fairy.contains(event.target) && !elements.panel.contains(event.target)) {
      if (open || !elements.options.hidden) close();
    } else if (!elements.fairy.contains(event.target)) {
      setOptions(false);
    }
  }
  document.addEventListener('pointerdown', dismissOutside);
  document.addEventListener('click', dismissOutside);
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented) return;
    if (event.key === 'Escape' && (open || !elements.options.hidden)) {
      event.preventDefault();
      if (open) close(true);
      else {
        setOptions(false);
        elements['options-toggle'].focus({ preventScroll: true });
      }
      return;
    }
    if (!open || event.key !== 'Tab') return;
    const controls = Array.from(root.querySelectorAll('button, input, select, a[href], [tabindex]'))
      .filter(el => !el.disabled && el.tabIndex >= 0 && !el.closest('[hidden], [inert]'));
    const first = controls[0], last = controls[controls.length - 1];
    const active = document.activeElement;
    if (!controls.includes(active) || (event.shiftKey ? active === first : active === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus({ preventScroll: true });
    }
  });
  window.addEventListener('pagehide', () => close());
  viewport?.addEventListener('resize', updateViewport);
  viewport?.addEventListener('scroll', updateViewport);

  elements.language.addEventListener('change', () => {
    const selected = elements.language.value;
    if (!Object.hasOwn(text, selected) || selected === language) return;
    const resumeMicrophone = microphoneArmed;
    silence();
    applyLanguage(selected);
    if (!open) return;
    typedReply = false;
    microphoneArmed = resumeMicrophone && !muted;
    syncControls();
    greet();
  });
  elements.replay.addEventListener('click', () => {
    if (!open || muted || !lastReply) return;
    silence();
    say(lastReply);
  });
  elements.sound.addEventListener('click', () => {
    muted = !muted;
    updateCaption();
    silence();
    elements.replay.hidden = true;
    if (open && !muted && lastReply) say(lastReply);
    else if (open) setStatus(defaultStatus());
  });
  elements.talk.addEventListener('click', () => {
    if (!open || muted || !Recognition) return;
    if (microphoneArmed) {
      if (hearing && !hearing.recognizer.processing && root.dataset.state === 'listening' && typeof hearing.recognizer.stop === 'function') {
        microphoneArmed = false;
        hearing.recognizer.stop();
        syncControls();
        return;
      }
      stopMicrophone();
      if (!speaking) setState('idle');
      setStatus(speaking ? 'speaking' : defaultStatus());
      syncControls();
      return;
    }
    stopSpeech();
    elements.replay.hidden = true;
    setState('idle');
    microphoneArmed = true;
    startListening(true);
  });
  elements.form.addEventListener('submit', event => {
    event.preventDefault();
    const question = elements.question.value.trim();
    if (!open || !question) return;
    elements.question.value = '';
    silence();
    receiveQuestion(question, true);
  });

  setOptions(false);
  syncControls();
  setState('idle');
  root.hidden = false;
})();
