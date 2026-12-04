const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('../preview');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');
const server = createServer();
let origin;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test('static build has portfolio content, project links, and the downloadable résumé', async () => {
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /id="about-contact"/);
  assert.match(html, /A GAP I SAW IN COLLEGE/);
  assert.match(html, /STUDENTS LEARN/);
  assert.match(html, /EMPLOYERS NEED/);
  assert.match(html, /NextRole<\/strong> helps students see how their skills connect to real IT career paths/);
  assert.match(fs.readFileSync(path.join(publicDir, 'styles.css'), 'utf8'), /radial-gradient\(ellipse at 18% 25%/);
  assert.match(html, /class="resume-download"[^>]+download/);
  assert.match(html, /data-content="name"/);
  assert.match(html, /data-content-href="email"/);
  assert.match(html, /data-content-href="phone"/);
  assert.doesNotMatch(html, /<form\b|Your name|Your email|What would you like to discuss\?/i);
  assert.doesNotMatch(html, /Back to top/i);
  assert.doesNotMatch(html, /styles\.min\.css|script\.min\.js|href="#contact"/);

  const response = await fetch(`${origin}/content.json`);
  const content = await response.json();
  assert.equal(content.name, 'Shravan Gowda');
  assert.doesNotMatch(`${content.ui.availability} ${content.role}`, /entry.level/i);
  assert.equal(content.linkedin, 'https://linkedin.com/in/shravanrgowda');
  assert.equal(content.github, 'https://github.com/Shravan735');
  assert.deepEqual(content.projects.map((project) => project.link), [
    'https://github.com/Shravan735/NextRole',
    'https://github.com/Shravan735/retail-sales-forecasting-and-optimization'
  ]);
  assert.deepEqual(content.projects[0].stack, ['HTML', 'CSS', 'JavaScript', 'Python']);
  assert.equal(content.ui.skillsTitle, 'Tools & technologies I’ve worked with');
  assert.deepEqual(content.experience.map((item) => item.linkedin), [
    'https://www.linkedin.com/company/instawork/posts/',
    'https://www.linkedin.com/company/eatclub-brands/home/',
    'https://www.linkedin.com/company/garden-city-games/posts/'
  ]);
  assert.equal(fs.statSync(path.join(publicDir, 'static', 'resume.pdf')).isFile(), true);
});

test('preview serves safe headers and blocks paths outside the public directory', async () => {
  const home = await fetch(origin);
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(home.headers.get('x-frame-options'), 'DENY');

  for (const route of ['/.env', '/server.js', '/%2e%2e/server.js']) {
    const response = await fetch(`${origin}${route}`);
    assert.equal(response.status, 404, `${route} should not be served`);
  }

  const rejectedMethod = await fetch(origin, { method: 'POST' });
  assert.equal(rejectedMethod.status, 405);
});

test('Vercel serves the static build and applies security headers', () => {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  assert.equal(config.outputDirectory, 'public');
  const headers = config.headers.flatMap((rule) => rule.headers);
  for (const name of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(headers.some((header) => header.key === name), `Missing ${name}`);
  }
  const csp = headers.find((header) => header.key === 'Content-Security-Policy').value;
  assert.match(csp, /script-src 'self'/);
  assert.doesNotMatch(csp.match(/script-src[^;]*/)[0], /unsafe-inline/);
  assert.match(csp, /frame-ancestors 'none'/);
});
