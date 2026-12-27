(() => {
  const translations = {
    en: {
      nav: { work: 'WORK', portfolio: 'PORTFOLIO', photo: 'PHOTOGRAPHY', video: 'VIDEO', prices: 'PRICING', about: 'ABOUT' },
      languageLabel: 'Choose language',
      pageTitles: { home: 'MARIE — Photography', video: 'MARIE — Video', about: 'MARIE — About', pricing: 'MARIE — Photoshoots', 'video-pricing': 'MARIE — Video Pricing' },
      video: {"title":"VIDEO","showreel":"SHOWREEL","selected":"SELECTED WORK","featured":"Featured film","coming":"Showreel coming soon","social":"SOCIAL MEDIA","cinematic":"CINEMATIC FILMS","lifestyle":"YOUTUBE & LIFESTYLE","empty":"More films coming soon.","cta":"LET’S CREATE?","tagline":"From concept to final cut.","contact":"get in touch →","close":"Close video","watch":"Watch on Vimeo","watchYouTube":"Watch on YouTube","play":"Play"},
      videoPricing: {"lead":"Cinematic storytelling for brands, people and events.","tags":"Concept · Production · Editing","label":"VIDEO PRICING","brandTitle":"BRAND FILMS","brandPrice":"from €850","brandDesc":"Narrative-led films for fashion, lifestyle, hospitality and independent brands.","brand1":"Creative concept, shot planning and direction","brand2":"Up to 4 hours of filming in one location","brand3":"One 45–90 second film with color grading and sound design","socialTitle":"CAMPAIGN REELS","socialPrice":"from €300","socialDesc":"Cinematic short-form videos for launches, products and personal brands.","social1":"Creative concept and planning","social2":"Up to 2 hours of filming","social3":"One 15–45 second vertical video","social4":"Editing, color grading and sound design","social5":"One round of revisions","social6":"Content packages: 3 reels from €650 (one shared shoot)","eventTitle":"EVENT HIGHLIGHTS","eventPrice":"from €500","eventDesc":"Atmospheric films for launches, exhibitions, pop-ups and creative events.","event1":"Up to 3 hours of event coverage","event2":"One edited 30–60 second highlight film","event3":"Longer coverage and interviews quoted separately","editTitle":"VIDEO EDITING","editPrice":"from €120","editDesc":"Post-production for creators, brands and production teams.","edit1":"Short-form edit from supplied footage","edit2":"Long-form editing from €250, depending on footage and complexity","edit3":"Editing, color grading and sound design tailored to the project","terms":"These are starting prices for the listed scope and include one revision round. Final quotes confirm deliverables, usage rights, applicable taxes and any additional costs (studio, talent, travel or licensing).","contact":"get in touch →","howTitle":"HOW IT WORKS","step1":"Tell me about your project","step2":"We agree on the concept, scope and quote","step3":"We shoot and edit","step4":"You receive the final film"},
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
      nav: { work: 'TRABAJO', portfolio: 'PORTFOLIO', photo: 'FOTOGRAFÍA', video: 'VÍDEO', prices: 'PRECIOS', about: 'SOBRE MÍ' },
      languageLabel: 'Elegir idioma',
      pageTitles: { home: 'MARIE — Fotografía', video: 'MARIE — Vídeo', about: 'MARIE — Sobre mí', pricing: 'MARIE — Sesiones', 'video-pricing': 'MARIE — Tarifas de vídeo' },
      video: {"title":"VÍDEO","showreel":"SHOWREEL","selected":"TRABAJOS SELECCIONADOS","featured":"Película destacada","coming":"Showreel próximamente","social":"REDES SOCIALES","cinematic":"CINE","lifestyle":"YOUTUBE Y ESTILO DE VIDA","empty":"Próximamente, más vídeos.","cta":"¿CREAMOS ALGO?","tagline":"Del concepto al montaje final.","contact":"escríbeme →","close":"Cerrar vídeo","watch":"Ver en Vimeo","watchYouTube":"Ver en YouTube","play":"Reproducir"},
      videoPricing: {"lead":"Historias cinematográficas para marcas, personas y eventos.","tags":"Concepto · Producción · Montaje","label":"TARIFAS DE VÍDEO","brandTitle":"VÍDEOS DE MARCA","brandPrice":"desde 850 €","brandDesc":"Piezas narrativas para moda, estilo de vida, hostelería y marcas independientes.","brand1":"Concepto creativo, planificación de planos y dirección","brand2":"Hasta 4 horas de rodaje en una localización","brand3":"Un vídeo de 45–90 segundos con corrección de color y diseño sonoro","socialTitle":"REELS DE CAMPAÑA","socialPrice":"desde 300 €","socialDesc":"Vídeos cortos de estética cinematográfica para lanzamientos, productos y marcas personales.","social1":"Concepto creativo y planificación","social2":"Hasta 2 horas de rodaje","social3":"Un vídeo vertical de 15–45 segundos","social4":"Montaje, corrección de color y diseño sonoro","social5":"Una ronda de cambios","social6":"Packs de contenido: 3 reels desde 650 € (una misma sesión)","eventTitle":"VÍDEOS RESUMEN DE EVENTOS","eventPrice":"desde 500 €","eventDesc":"Vídeos con carácter para lanzamientos, exposiciones, pop-ups y eventos creativos.","event1":"Hasta 3 horas de cobertura del evento","event2":"Un vídeo resumen editado de 30–60 segundos","event3":"Coberturas más largas y entrevistas bajo presupuesto","editTitle":"EDICIÓN DE VÍDEO","editPrice":"desde 120 €","editDesc":"Postproducción para creadores, marcas y equipos de producción.","edit1":"Montaje de un vídeo corto con material facilitado","edit2":"Montaje de formato largo desde 250 €, según el material y la complejidad","edit3":"Montaje, corrección de color y diseño sonoro según el proyecto","terms":"Tarifas orientativas para el alcance indicado, con una ronda de cambios incluida. El presupuesto final confirma las entregas, los derechos de uso, los impuestos aplicables y los gastos adicionales (estudio, talento, desplazamientos o licencias).","contact":"escríbeme →","howTitle":"CÓMO FUNCIONA","step1":"Cuéntame tu proyecto","step2":"Acordamos el concepto, el alcance y el presupuesto","step3":"Grabamos y editamos","step4":"Recibes el vídeo final"},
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
