const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const text = (tag, value, className) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = value;
  return node;
};

function setupCursorAnimation() {
  const cursor = $('#cursor-follow');
  const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!cursor || !media.matches) return;
  let targetX = -100;
  let targetY = -100;
  let glowX = targetX;
  let glowY = targetY;
  let frame = 0;
  const glow = $('.cursor-glow', cursor);

  const animateGlow = () => {
    glowX += (targetX - glowX) * 0.16;
    glowY += (targetY - glowY) * 0.16;
    glow.style.setProperty('--glow-x', `${glowX}px`);
    glow.style.setProperty('--glow-y', `${glowY}px`);
    if (Math.abs(targetX - glowX) > 0.2 || Math.abs(targetY - glowY) > 0.2) {
      frame = window.requestAnimationFrame(animateGlow);
    } else {
      frame = 0;
    }
  };

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    targetX = event.clientX;
    targetY = event.clientY;
    cursor.style.setProperty('--cursor-x', `${targetX}px`);
    cursor.style.setProperty('--cursor-y', `${targetY}px`);
    cursor.classList.add('is-visible');
    const interactive = event.target instanceof Element && event.target.closest('a, button, input, textarea, [role="tab"]');
    cursor.classList.toggle('is-over-control', Boolean(interactive));
    if (!frame) frame = window.requestAnimationFrame(animateGlow);
  }, { passive: true });

  document.addEventListener('pointerdown', () => cursor.classList.add('is-pressed'), { passive: true });
  document.addEventListener('pointerup', () => cursor.classList.remove('is-pressed'), { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible', 'is-over-control', 'is-pressed'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cursor.classList.remove('is-visible', 'is-over-control', 'is-pressed');
  });
}

function renderHeroIntro(copy) {
  const root = $('[data-content="intro"]');
  if (!root || !copy) return;
  const firstSentenceEnd = copy.indexOf('. ');
  if (firstSentenceEnd < 0) {
    root.textContent = copy;
    return;
  }
  root.replaceChildren(
    text('span', copy.slice(0, firstSentenceEnd + 1), 'hero-intro-lead'),
    text('span', copy.slice(firstSentenceEnd + 2), 'hero-intro-rest')
  );
}

async function loadPortfolio() {
  const response = await fetch('/content.json');
  if (!response.ok) throw new Error('Portfolio content could not be loaded.');
  const content = await response.json();
  document.title = `${content.name} — Problem Solver`;
  $$('[data-copy]').forEach((node) => {
    const value = content.ui[node.dataset.copy];
    if (value) node.textContent = value;
  });
  $$('[data-content]').forEach((node) => {
    const value = content[node.dataset.content];
    if (value) node.textContent = value;
  });
  renderHeroIntro(content.intro);
  $$('[data-content-href]').forEach((node) => {
    const value = content[node.dataset.contentHref];
    if (value) {
      if (node.dataset.contentHref === 'email') node.href = `mailto:${value}`;
      else if (node.dataset.contentHref === 'phone') node.href = `tel:${value.replace(/[^+\d]/g, '')}`;
      else node.href = value;
    }
  });
  content.ui.nav.forEach((label, index) => {
    const link = $(`[data-nav="${index}"]`);
    if (link) link.textContent = label;
  });
  renderProjects(content.projects, content.ui);
  renderExperience(content.experience);
  renderRecommendation(content.recommendation);
  renderSkills(content.skills);
  renderAbout(content);
  renderSocial(content);
  updateSchema(content);
  $('#year').textContent = String(new Date().getFullYear());
  observeSections();
  setupScrollProgress();
  setupMapMotion();
}

function renderProjects(projects, labels) {
  const root = $('#project-list');
  root.replaceChildren();
  if (!projects.length) return;
  projects.forEach((project) => {
    const article = text('article', '', 'project-card');
    const meta = text('div', '', 'project-meta');
    const name = text('h3', project.name, 'project-name');
    meta.append(name, text('p', project.type, 'project-type'), text('p', project.period, 'project-period'));

    const details = text('div', '', 'project-details');
    [
      ['Why I made it', project.problem],
      ['What I built', project.approach],
      ['Result', project.outcome]
    ].forEach(([label, copy]) => {
      const item = text('div', '', 'project-detail');
      item.append(text('h4', label), text('p', copy));
      details.append(item);
    });

    article.append(meta, details);
    if (project.stack.length) {
      const tags = text('div', '', 'project-tags');
      project.stack.forEach((item) => tags.append(text('span', item)));
      article.append(tags);
    }
    if (project.link) {
      const link = text('a', 'View project ↗', 'project-link');
      link.href = project.link;
      link.target = '_blank';
      link.rel = 'noreferrer';
      article.append(link);
    }
    root.append(article);
  });
}

function renderExperience(items) {
  const root = $('#experience-list');
  items.forEach((item) => {
    const article = text('article', '', 'experience-item reveal');
    article.append(text('div', item.period, 'experience-period'));
    const detail = document.createElement('div');
    const companyHeading = text('h3', '', 'experience-company');
    if (item.linkedin) {
      const companyLink = text('a', item.company, 'experience-company-link');
      companyLink.href = item.linkedin;
      companyLink.target = '_blank';
      companyLink.rel = 'noreferrer';
      companyLink.setAttribute('aria-label', `${item.company} on LinkedIn`);
      companyHeading.append(companyLink, text('span', ' ↗', 'experience-link-mark'));
    } else {
      companyHeading.textContent = item.company;
    }
    detail.append(companyHeading);
    detail.append(text('p', item.title, 'experience-title'));
    const list = document.createElement('ul');
    list.className = 'experience-details';
    item.details.forEach((line) => list.append(text('li', line)));
    detail.append(list);
    article.append(detail);
    root.append(article);
  });
}

function renderRecommendation(recommendation) {
  const root = $('#recommendation-content');
  if (!root || !recommendation) return;
  const header = text('header', '', 'recommendation-header');
  header.append(text('p', 'LinkedIn recommendation', 'recommendation-label'));
  const attribution = text('div', '', 'recommendation-attribution');
  attribution.append(
    text('h2', recommendation.name, 'recommendation-name'),
    text('p', recommendation.role, 'recommendation-role'),
    text('p', recommendation.context, 'recommendation-context')
  );
  header.append(attribution);
  const quote = text('blockquote', '', 'recommendation-quote');
  recommendation.paragraphs.forEach((paragraph) => quote.append(text('p', paragraph)));
  root.append(header, quote);
}

function renderSkills(groups) {
  const root = $('#skills-list');
  Object.entries(groups).forEach(([label, values]) => {
    const group = text('div', '', 'skill-group');
    group.append(text('h4', label));
    const items = text('div', '', 'skill-items');
    values.forEach((value) => items.append(text('span', value, 'skill-chip')));
    group.append(items);
    root.append(group);
  });
}

function renderAbout(content) {
  const education = $('#education-list');
  content.education.forEach((item) => {
    const entry = text('article', '', 'education-entry');
    entry.append(text('span', item.period, 'education-period'));
    entry.append(text('h4', item.school, 'education-school'));
    entry.append(text('p', item.qualification, 'education-qualification'));
    education.append(entry);
  });
  content.achievements.forEach((item) => $('#achievement-list').append(text('li', item)));
  content.certifications.forEach((item) => $('#certification-list').append(text('li', item)));
  content.languages.forEach((item) => $('#language-list').append(text('li', item)));
}

function renderSocial(content) {
  const root = $('#social-links');
  [['LinkedIn', content.linkedin], ['GitHub', content.github]].forEach(([label, href]) => {
    if (!href) return;
    const link = text('a', `${label} ↗`);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noreferrer';
    root.append(link);
  });
}

function updateSchema(content) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: content.name,
    jobTitle: content.role,
    email: `mailto:${content.email}`,
    telephone: content.phone
  };
  if (content.linkedin || content.github) schema.sameAs = [content.linkedin, content.github].filter(Boolean);
  $('#person-schema').textContent = JSON.stringify(schema);
  $$('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => { meta.content = `${content.name} — Problem Solver`; });
}

function observeSections() {
  const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = $$('.reveal, .motion-in');
  if (motionReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach((node) => node.classList.add('is-visible'));
    return;
  }
  document.body.classList.add('motion-enabled');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((node) => revealObserver.observe(node));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const link = $(`.main-nav a[href="#${entry.target.id}"]`);
      $$('.main-nav a').forEach((item) => item.removeAttribute('aria-current'));
      if (link) link.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  ['approach', 'projects', 'experience', 'about'].forEach((id) => navObserver.observe(document.getElementById(id)));

  const map = $('.gap-map');
  if (map) {
    const mapObserver = new IntersectionObserver(([entry]) => {
      map.classList.toggle('is-connected', entry.isIntersecting);
    }, { threshold: 0.35 });
    mapObserver.observe(map);
  }
}

function setupScrollProgress() {
  const progress = $('#page-progress');
  if (!progress || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    frame = 0;
  };
  const requestUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  requestUpdate();
}

function setupMapMotion() {
  const map = $('.gap-map');
  if (!map || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;
  const animate = () => {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    map.style.setProperty('--map-rx', `${currentX.toFixed(2)}deg`);
    map.style.setProperty('--map-ry', `${currentY.toFixed(2)}deg`);
    if (Math.abs(targetX - currentX) > 0.015 || Math.abs(targetY - currentY) > 0.015) {
      frame = window.requestAnimationFrame(animate);
    } else {
      frame = 0;
    }
  };
  map.addEventListener('pointermove', (event) => {
    const bounds = map.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    targetX = y * -3;
    targetY = x * 4;
    if (!frame) frame = window.requestAnimationFrame(animate);
  }, { passive: true });
  map.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    if (!frame) frame = window.requestAnimationFrame(animate);
  });
}

setupCursorAnimation();
loadPortfolio().catch((error) => {
  console.error(error);
});
