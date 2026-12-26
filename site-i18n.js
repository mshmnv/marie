(() => {
  const translations = {
    en: {
      nav: { work: 'WORK', photo: 'PHOTOGRAPHY', video: 'VIDEO', prices: 'PRICES', about: 'ABOUT' },
      languageLabel: 'Choose language',
      pageTitles: { home: 'MARIE — Photography', video: 'MARIE — Video', about: 'MARIE — About', pricing: 'MARIE — Photoshoots' },
      video: {"title":"VIDEO","showreel":"SHOWREEL","selected":"SELECTED WORK","featured":"Featured film","coming":"Showreel coming soon","social":"SOCIAL MEDIA","cinematic":"CINEMATIC FILMS","lifestyle":"YOUTUBE & LIFESTYLE","empty":"More films coming soon.","cta":"LET’S CREATE?","tagline":"From concept to final cut.","contact":"get in touch →","close":"Close video","watch":"Watch on Vimeo","watchYouTube":"Watch on YouTube","play":"Play"},
      home: {
        quote: 'I shoot what disappears in a second. Not staged, but alive, accidental, real. To me, beauty has always been a little unplanned.',
        cta: 'LET’S SHOOT?',
        tagline: 'real moments, no posing,\njust life as it happens',
        contact: 'get in touch →'
      },
      pricing: {
        lead: 'I photograph people as they are —\nunposed and at ease.\nJust real, alive moments.',
        tags: 'women’s portraits · model tests · brand content',
        photo: 'PHOTOGRAPHY', faqTitle: 'QUESTIONS', howTitle: 'HOW IT WORKS',
        step1: 'Get in touch', step2: 'We plan the idea and location', step3: 'We shoot', step4: 'Your finished photos are delivered',
        cta: 'get in touch'
      }
    },
    es: {
      nav: { work: 'TRABAJO', photo: 'FOTOGRAFÍA', video: 'VÍDEO', prices: 'PRECIOS', about: 'SOBRE MÍ' },
      languageLabel: 'Elegir idioma',
      pageTitles: { home: 'MARIE — Fotografía', video: 'MARIE — Vídeo', about: 'MARIE — Sobre mí', pricing: 'MARIE — Sesiones' },
      video: {"title":"VÍDEO","showreel":"SHOWREEL","selected":"TRABAJOS SELECCIONADOS","featured":"Película destacada","coming":"Showreel próximamente","social":"REDES SOCIALES","cinematic":"CINE","lifestyle":"YOUTUBE Y ESTILO DE VIDA","empty":"Próximamente, más vídeos.","cta":"¿CREAMOS ALGO?","tagline":"Del concepto al montaje final.","contact":"escríbeme →","close":"Cerrar vídeo","watch":"Ver en Vimeo","watchYouTube":"Ver en YouTube","play":"Reproducir"},
      home: {
        quote: 'Fotografío lo que desaparece en un segundo. Nada posado: vivo, espontáneo, real. Para mí, la belleza siempre ha sido un poco imprevisible.',
        cta: '¿HACEMOS FOTOS?',
        tagline: 'momentos reales, sin poses,\ntal como suceden',
        contact: 'escríbeme →'
      },
      pricing: {
        lead: 'Fotografío a las personas tal como son —\nsin poses forzadas ni tensión.\nSolo momentos reales y vivos.',
        tags: 'retrato femenino · tests de modelo · contenido para marcas',
        photo: 'FOTOGRAFÍA', faqTitle: 'PREGUNTAS', howTitle: 'CÓMO FUNCIONA',
        step1: 'Me escribes', step2: 'Hablamos de la idea y la ubicación', step3: 'Hacemos la sesión', step4: 'Recibes las fotos terminadas',
        cta: 'escríbeme'
      }
    }
  };

  const supported = Object.keys(translations);
  const storageKey = 'marie-site-language';
  const locationCacheKey = 'marie-site-location-language';
  const page = document.body.dataset.page || '';
  const listeners = new Set();

  function readSavedLanguage() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (supported.includes(saved)) return saved;
    } catch (_) { /* Storage may be disabled. */ }
    return null;
  }

  function languageForCountry(code) {
    return code === 'ES' ? 'es' : 'en';
  }

  function detectLanguageByCountry() {
    if (readSavedLanguage()) return;
    try {
      const cached = JSON.parse(sessionStorage.getItem(locationCacheKey) || 'null');
      if (cached && supported.includes(cached.language) && Date.now() - cached.at < 24 * 60 * 60 * 1000) {
        language = cached.language;
        applyStaticTranslations();
        listeners.forEach(listener => listener(language));
        return;
      }
    } catch (_) { /* Location cache is optional. */ }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);
    fetch('https://ipwho.is/', { signal: controller.signal, cache: 'force-cache' })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (readSavedLanguage() || !data?.success) return;
        language = languageForCountry(data.country_code);
        try { sessionStorage.setItem(locationCacheKey, JSON.stringify({ language, at: Date.now() })); } catch (_) { /* Keep the selection for this page. */ }
        applyStaticTranslations();
        listeners.forEach(listener => listener(language));
      })
      .catch(() => {})
      .finally(() => clearTimeout(timeout));
  }

  let language = readSavedLanguage() || 'en';

  function applyStaticTranslations() {
    const pack = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = element.getAttribute('data-i18n').split('.').reduce((current, key) => current?.[key], pack);
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('.language-switcher button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    document.querySelectorAll('.language-switcher').forEach(switcher => switcher.setAttribute('aria-label', pack.languageLabel));
    if (pack.pageTitles[page]) document.title = pack.pageTitles[page];
  }

  function setLanguage(nextLanguage) {
    if (!supported.includes(nextLanguage)) return;
    try { localStorage.setItem(storageKey, nextLanguage); } catch (_) { /* Keep the selection for this page. */ }
    if (nextLanguage === language) return;
    language = nextLanguage;
    applyStaticTranslations();
    listeners.forEach(listener => listener(language));
  }

  function mountSwitcher() {
    const switcher = document.querySelector('.language-switcher');
    if (!switcher) return;
    switcher.setAttribute('role', 'group');
    for (const button of switcher.querySelectorAll('button[data-lang]')) {
      button.addEventListener('click', () => setLanguage(button.dataset.lang));
    }
  }

  function onChange(listener) {
    listeners.add(listener);
    listener(language);
    return () => listeners.delete(listener);
  }

  detectLanguageByCountry();
  mountSwitcher();
  applyStaticTranslations();

  window.SiteI18n = {
    getLanguage: () => language,
    getPack: () => translations[language],
    onChange,
    setLanguage
  };
})();
