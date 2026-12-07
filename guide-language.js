(() => {
  // A project or employer can contain words in another language. Listen for the
  // visitor's phrasing around the name, so "Telecom for Future" can be a French follow-up.
  const neutralNames = /\b(?:centre national de l informatique|telecom for future|bh conge|legal rag chatbot|chatbot juridique rag|smart parking|data science|machine learning)\b/g;
  const arabicNames = /(^| )(?:نورشان دريدي|نورشان|نورشين|دريدي|بولينا|اوازيس|المركز الوطني للاعلامية|تيليكوم|بي اش)(?= |$)/gu;
  const words = list => new Set(list.split(/\s+/));
  const signals = {
    en: words([
      'who what whats where when which why how whose she her hers he you your yours did does can could would should',
      'tell show explain describe give about more please thank internship internships intern interned skills skill degree graduated',
      'studies studied speak speaks language languages projects project built worked work works tools training education',
      'reach hiring available yes nope and next again qualifications achievements further talking',
    ].join(' ')),
    fr: words([
      'qui quoi quel quelle quels quelles quand pourquoi comment combien elle elles ses son sa vous votre vos toi tu dis dites',
      'parle parlez raconte racontez montre montrez explique expliquez donne donnez fait travaille travail travaillait etudie',
      'etudes formation formations diplome diplomes projets projet stage stages competences competence outils experiences langues',
      'contacter joindre embauche disponible encore oui non aussi suite depuis avec pour et plus parcours recruter dernier derniere',
      'dernieres utilise utilisee realise realisee trouve trouver telephone courriel etudier presente presentez presenter',
    ].join(' ')),
  };
  const grammar = {
    en: words('the is are in at on to from of has have was were will about that this me'),
    fr: words('le la les des du une un que est cette cet ce aux au sur dans ses en de moi a'),
  };
  const derja = words([
    'ach chneya chnya chnia chniya chnowa chnouwa chnoua chnou chno chnoma chnouma chnouwe chnouaya chmen',
    'shnowa shnouwa shnoua shnouma shniya chekoun chkoun shkoun skoun wa9tech wa9tach waktach',
    'kifeh kifah kifech kifach kifeesh kifesh a7kili ahkili 7kili hkili ahki a7ki 9olli goulli fasserli',
    'zidni zeda akther akthar chwaya tounsi derja darja billehi bilehi belehi y3aychek 3aychek ya3tik',
    'fikra fekra brouji broji proji labes lebes 3aslema aslema 3asslema asslema salem marhba mar7ba bislema',
    '3amlet 3amla 3amlit amlet 9rat qrat ta9ra te9ra taaref t3ref ta3ref ta3mel taamel ta3mal',
    'te5dem ta5dem t5dem tekhdem takhdem khdemt 5edma khedma tnajem tnajjem ynajem ynajjem najjem',
    'nheb n7eb n7ebbek nhebha n7ebha nchouf nkalemha nkallemha nwasel famma fama barcha tawwa tawa taw',
  ].join(' '));
  const derjaEndings = /^(?:mte?3|mta3|mtaa)(?:ha|ou|ek|hom|i|na)?$/;
  const greetings = {
    en: /^(?:hello+|hey+|hi+|hiya|thanks?)$/,
    fr: /^(?:bonjour|bonsoir|salut|coucou|merci|bjr|slt)$/,
  };

  function detect(text, current = 'en') {
    const fallback = ['en', 'fr', 'tn'].includes(current) ? current : 'en';
    if (typeof text !== 'string' || !text.trim()) return fallback;

    const lower = text.toLowerCase();
    const folded = lower.normalize('NFKD').replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(neutralNames, ' ').replace(arabicNames, '$1').trim();
    if (/^(?:en )?francais$/.test(folded)) return 'fr';
    if (/^(?:in )?english$/.test(folded)) return 'en';
    const tokens = new Set(folded.match(/[\p{L}\p{N}]+/gu) || []);
    const score = { en: 0, fr: 0, tn: 0 };
    let arabic = 0;
    for (const word of tokens) {
      if (/^\p{N}+$/u.test(word)) continue;
      if (/\p{Script=Arabic}/u.test(word)) {
        arabic++;
      } else if (derja.has(word) || derjaEndings.test(word) || /^s[a]+l[a]+m$/.test(word)) {
        score.tn += 5;
      } else {
        for (const lang of ['en', 'fr']) {
          if (greetings[lang].test(word)) score[lang] += 1.5;
          else if (signals[lang].has(word)) score[lang] += 2;
          else if (grammar[lang].has(word)) score[lang] += .6;
        }
      }
    }
    // Preserve the question's language when an Arabic proper name is embedded
    // in a Latin question. A question written in Arabic defaults to Derja here.
    score.tn += Math.min(arabic * 1.6, 12);
    if (/^win(?:\s|$)/.test(folded)) score.tn += 2;
    if (/\bexpériences?\b/u.test(lower) || /(?:^|\s)où(?=\s|$|[?!,])/u.test(lower)) score.fr += 1.5;
    const best = Math.max(...Object.values(score));
    if (best < 1) return fallback;
    const likely = Object.keys(score).filter(lang => Math.abs(score[lang] - best) < .001);
    return likely.includes(fallback) ? fallback : likely[0];
  }

  window.PortfolioGuideLanguage = { detect };
})();
