(() => {
  const dialog = document.querySelector('#motion-dialog');
  const iframe = dialog.querySelector('iframe');
  const localVideo = dialog.querySelector('#motion-local-video');
  const close = dialog.querySelector('.motion-close');
  const external = dialog.querySelector('.motion-external');
  let lastTrigger;
  let projects = [];
  const pack = () => window.SiteI18n?.getPack()?.video || {};
  function play(project, trigger) {
    lastTrigger = trigger;
    dialog.classList.toggle('vertical', project.aspect === '9:16');
    const isLocal = project.source === 'local';
    localVideo.hidden = !isLocal;
    iframe.hidden = isLocal;
    external.hidden = isLocal;
    if (isLocal) {
      localVideo.src = project.src;
      localVideo.setAttribute('aria-label', project.title);
    } else {
      iframe.title = project.title;
      const isYouTube = project.source === 'youtube';
      if (isYouTube) {
        iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(project.id) + '?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=en';
        external.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(project.id);
      } else {
        iframe.src = 'https://player.vimeo.com/video/' + encodeURIComponent(project.id) + '?autoplay=1&title=0&byline=0&portrait=0';
        external.href = 'https://vimeo.com/' + encodeURIComponent(project.id);
      }
      external.dataset.i18n = isYouTube ? 'video.watchYouTube' : 'video.watch';
      external.textContent = isYouTube ? (pack().watchYouTube || 'Watch on YouTube') : (pack().watch || 'Watch on Vimeo');
    }
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    close.focus();
    if (isLocal) localVideo.play().catch(() => {});
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    iframe.removeAttribute('src');
    localVideo.pause();
    localVideo.removeAttribute('src');
    localVideo.load();
    document.body.style.overflow = '';
    lastTrigger?.focus();
  });
  function card(project, hero=false) {
    const figure = document.createElement('figure');
    figure.className = 'motion-card' + (hero ? ' motion-hero' : '');
    const isInlineVimeo = !hero && project.category === 'cinematic-films' && project.source !== 'youtube' && project.source !== 'local';
    if (isInlineVimeo) {
      const frame = document.createElement('div');
      frame.className = 'motion-thumb motion-vimeo-frame';
      const player = document.createElement('iframe');
      player.src = 'https://player.vimeo.com/video/' + encodeURIComponent(project.id) + '?title=0&byline=0&portrait=0&dnt=1';
      player.title = project.title;
      player.loading = 'lazy';
      player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.append(player);
      figure.append(frame);
    } else {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'motion-thumb';
      button.dataset.title = project.title;
      button.setAttribute('aria-label', (pack().play || 'Play') + ': ' + project.title);
      const img = document.createElement('img');
      img.src = project.poster; img.alt = ''; img.loading = hero ? 'eager' : 'lazy'; img.decoding = 'async';
      const icon = document.createElement('span'); icon.className = 'motion-play'; icon.setAttribute('aria-hidden','true');
      button.append(img, icon);
      button.addEventListener('click', () => {
        if (hero && project.source !== 'youtube' && project.source !== 'local') {
          const frame = document.createElement('div');
          frame.className = 'motion-thumb motion-vimeo-frame motion-hero-player';
          const player = document.createElement('iframe');
          player.src = 'https://player.vimeo.com/video/' + encodeURIComponent(project.id) + '?autoplay=1&title=0&byline=0&portrait=0&dnt=1';
          player.title = project.title;
          player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
          player.allowFullscreen = true;
          player.referrerPolicy = 'strict-origin-when-cross-origin';
          frame.append(player);
          button.replaceWith(frame);
          player.focus();
        } else {
          play(project, button);
        }
      });
      figure.append(button);
    }
    if (!hero) {
      const caption = document.createElement('figcaption');
      caption.className = 'motion-caption';
      caption.append(document.createTextNode(project.title));
      if (project.duration) {
        const duration = document.createElement('span');
        duration.textContent = Math.floor(project.duration/60) + ':' + String(project.duration%60).padStart(2,'0');
        caption.append(duration);
      }
      figure.append(caption);
    }
    return figure;
  }
  function setupGallery(grid) {
    const controls = document.createElement('div');
    controls.className = 'motion-scroll-controls';
    controls.hidden = true;
    const prev = document.createElement('button');
    const next = document.createElement('button');
    prev.type = next.type = 'button';
    prev.textContent = '←';
    next.textContent = '→';
    const labels = () => {
      const es = window.SiteI18n?.getLanguage() === 'es';
      prev.setAttribute('aria-label', es ? 'Vídeos anteriores' : 'Previous videos');
      next.setAttribute('aria-label', es ? 'Más vídeos' : 'More videos');
    };
    labels();
    controls.append(prev, next);
    grid.before(controls);
    function update() {
      const max = grid.scrollWidth - grid.clientWidth;
      controls.hidden = max <= 2;
      prev.disabled = grid.scrollLeft <= 2;
      next.disabled = grid.scrollLeft >= max - 2;
    }
    function scroll(direction) {
      const width = grid.firstElementChild?.getBoundingClientRect().width || grid.clientWidth;
      grid.scrollBy({left: direction * width, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    }
    prev.addEventListener('click', () => scroll(-1));
    next.addEventListener('click', () => scroll(1));
    grid.addEventListener('scroll', update, {passive:true});
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    window.SiteI18n?.onChange(labels);
    update();
  }
  fetch('/data/videos.json').then(response => {if(!response.ok) throw new Error('Video data unavailable'); return response.json();}).then(data => {
    projects = data.projects || [];
    const featured = data.showreel || projects.find(project => project.id === data.featured);
    if (featured) {
      const hero = document.querySelector('#motion-hero');
      hero.replaceChildren(card(featured,true));
      document.querySelector('#feature-title').textContent = featured.title;
      if (data.showreel) document.querySelector('#showreel-status').hidden = true;
    }
    document.querySelectorAll('[data-category]').forEach(grid => {
      const items = projects.filter(project => project.category === grid.dataset.category);
      grid.replaceChildren(...items.map(project => card(project)));
      setupGallery(grid);
      const empty = grid.parentElement.querySelector('.motion-empty');
      if (empty) empty.hidden = items.length > 0;
    });
  }).catch(error => {console.error(error); document.querySelector('#motion-hero').textContent = 'Videos unavailable. Please try again later.';});
  window.SiteI18n?.onChange(() => {
    close.setAttribute('aria-label',pack().close || 'Close video');
    document.querySelectorAll('button.motion-thumb').forEach(button => button.setAttribute('aria-label',(pack().play || 'Play') + ': ' + button.dataset.title));
  });
  document.addEventListener('scroll', () => document.querySelector('#main-nav').classList.toggle('scrolled',window.scrollY > 30),{passive:true});
})();
