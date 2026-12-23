// Post-build generator for /blog/archive, /blog/YYYY/, /blog/topics/, sidebar years/topics, post prev/next, and numbered pagination.
const fs = require('fs');
const path = require('path');

const BLOG_SRC = path.join(__dirname, '..', 'blog');
const BUILD_ROOT = path.join(__dirname, '..', 'build', 'strict-lang.org');
const BLOG_OUT = path.join(BUILD_ROOT, 'blog');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const TOPIC_DEFS = [
  { name: 'Game Development', slug: 'game-development' },
  { name: 'Reviews', slug: 'reviews' },
  { name: 'Delta Engine', slug: 'delta-engine' },
  { name: 'Fun', slug: 'fun' },
  { name: 'Conferences', slug: 'conferences' },
  { name: 'iPhone', slug: 'iphone' },
  { name: 'Strict', slug: 'strict' },
  { name: 'SoulCraft', slug: 'soulcraft' },
  { name: 'Creepy Towers', slug: 'creepy-towers' },
  { name: 'XNA', slug: 'xna' },
  { name: 'Arena Wars', slug: 'arena-wars' },
  { name: 'Tools', slug: 'tools' },
  { name: 'Platforms', slug: 'platforms' },
  { name: 'Game Jam', slug: 'game-jam' },
];
const TOPIC_BY_SLUG = new Map(TOPIC_DEFS.map(t => [t.slug, t]));

const TAG_MAP = {
  'game development': 'game-development',
  'developement': 'game-development',
  'game': 'game-development',
  'reviews': 'reviews',
  'delta engine': 'delta-engine',
  'wiki': 'delta-engine',
  'fun': 'fun',
  'conferences': 'conferences',
  'iphone': 'iphone',
  'iphone screen capture video': 'iphone',
  'strict': 'strict',
  'soulcraft': 'soulcraft',
  'creepy towers': 'creepy-towers',
  'xna': 'xna',
  'arena wars': 'arena-wars',
  'tools': 'tools',
  'clean codes': 'tools',
  'windows 8': 'platforms',
  'windows': 'platforms',
  'android': 'platforms',
  'linux': 'platforms',
  'xbox': 'platforms',
  'opentk': 'platforms',
  'opengl es 2.0': 'platforms',
  'game jam': 'game-jam',
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function parsePost(file) {
  const raw = fs.readFileSync(path.join(BLOG_SRC, file), 'utf8');
  const fmM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  const meta = {};
  let body = raw;
  if (fmM) {
    body = fmM[2];
    for (const line of fmM[1].split(/\r?\n/)) {
      const p = /^(\w+):\s*(.*)$/.exec(line);
      if (p) meta[p[1]] = p[2].trim();
    }
  }
  const m = /^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$/.exec(file);
  if (!m) return null;
  const [, year, month, day, slug] = m;
  let title = meta.title || slug;
  if ((title.startsWith('"') && title.endsWith('"')) || (title.startsWith("'") && title.endsWith("'"))) {
    title = title.slice(1, -1).replace(/\\"/g, '"');
  }
  const rawTags = [];
  if (meta.tags && meta.tags.startsWith('[')) {
    for (const part of meta.tags.slice(1, -1).split(',')) {
      const t = part.trim().replace(/^["']|["']$/g, '');
      if (t) rawTags.push(t);
    }
  }
  const topicSlugs = new Set();
  for (const rt of rawTags) {
    const mapped = TAG_MAP[rt.toLowerCase()];
    if (mapped) topicSlugs.add(mapped);
  }
  // Certain topic proposals for untagged posts and specific series/technologies in title
  const titleLower = title.toLowerCase();
  const hay = (title + ' ' + body.slice(0, 600)).toLowerCase();
  if (/\bstrict\b|bnf grammar|shunting yard|scrunch/.test(titleLower)) topicSlugs.add('strict');
  if (/\bsoulcraft\b/.test(titleLower)) topicSlugs.add('soulcraft');
  if (/\bcreepy towers\b/.test(titleLower)) topicSlugs.add('creepy-towers');
  if (/\barena wars\b/.test(titleLower)) topicSlugs.add('arena-wars');
  if (/\bxna\b/.test(titleLower)) topicSlugs.add('xna');
  if (topicSlugs.size === 0) {
    if (/\bstrict\b/.test(hay)) topicSlugs.add('strict');
    if (/\bsoulcraft\b/.test(hay)) topicSlugs.add('soulcraft');
    if (/\bcreepy towers\b/.test(hay)) topicSlugs.add('creepy-towers');
    if (/\barena wars\b/.test(hay)) topicSlugs.add('arena-wars');
    if (/\bxna\b/.test(hay)) topicSlugs.add('xna');
    if (/\bdelta engine\b|\bdeltaengine\b/.test(hay)) topicSlugs.add('delta-engine');
    if (/\b(gamescom|cebit|gdc|mvp summit|launch event)\b/.test(hay)) topicSlugs.add('conferences');
    if (/\b(iphone|ipad|ios|appstore)\b/.test(hay)) topicSlugs.add('iphone');
    if (/\b(visual studio|coderush|resharper|svn|git|tfs|cruisecontrol|editor)\b/.test(hay)) topicSlugs.add('tools');
  }
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*`>_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const excerpt = plain.length > 155 ? plain.slice(0, 152).replace(/\s+\S*$/, '') + '…' : plain;
  return {
    file,
    date: `${year}-${month}-${day}`,
    year,
    month,
    day,
    slug,
    title,
    url: `/blog/${year}/${month}/${day}/${encodeURI(slug)}`,
    topics: [...topicSlugs].map(s => TOPIC_BY_SLUG.get(s)).filter(Boolean),
    excerpt,
  };
}

const posts = fs.readdirSync(BLOG_SRC)
  .filter(f => f.endsWith('.md'))
  .map(parsePost)
  .filter(Boolean)
  .sort((a, b) => b.date.localeCompare(a.date));

// Group by year -> month
const byYear = new Map();
for (const p of posts) {
  if (!byYear.has(p.year)) byYear.set(p.year, new Map());
  const ym = byYear.get(p.year);
  if (!ym.has(p.month)) ym.set(p.month, []);
  ym.get(p.month).push(p);
}
const years = [...byYear.keys()].sort((a, b) => b.localeCompare(a));

// Group by topic
const byTopic = new Map(TOPIC_DEFS.map(t => [t.slug, []]));
for (const p of posts) {
  for (const t of p.topics) byTopic.get(t.slug).push(p);
}

function buildSidebarExtra(activeYear) {
  const openYear = activeYear || years[0];
  let html = '<div class="blogSidebarGroup"><h4><a href="/blog/archive/">Archive by Year</a></h4>';
  for (const y of years) {
    const ym = byYear.get(y);
    let yCount = 0;
    for (const list of ym.values()) yCount += list.length;
    const isOpen = y === openYear ? ' open' : '';
    html += `<details class="blogSidebarYear"${isOpen}><summary><a href="/blog/${y}/">${y}</a> (${yCount})</summary><ul class="blogSidebarMonths">`;
    for (const m of [...ym.keys()].sort((a, b) => b.localeCompare(a))) {
      const mName = MONTHS[Number(m) - 1];
      html += `<li><a href="/blog/${y}/#m${m}">${mName}</a> (${ym.get(m).length})</li>`;
    }
    html += '</ul></details>';
  }
  html += '</div><div class="blogSidebarGroup"><h4><a href="/blog/topics/">Topics</a></h4><ul class="blogSidebarTopics">';
  for (const t of TOPIC_DEFS) {
    const count = byTopic.get(t.slug).length;
    if (count > 0) html += `<li><a href="/blog/topics/${t.slug}/">${esc(t.name)}</a> (${count})</li>`;
  }
  html += '</ul></div>';
  return html;
}

const templateHtml = fs.readFileSync(path.join(BLOG_OUT, 'index.html'), 'utf8')
  .replace('</head>', '<link rel="stylesheet" href="/css/blog-nav.css"/></head>');

function renderShellPage(pageTitle, mainHtml, activeYear) {
  let out = templateHtml.replace(/<title>[^<]*<\/title>/, `<title>${esc(pageTitle)} · Strict Programming Language</title>`);
  const mainStart = out.indexOf('<div class="container mainContainer postContainer blogContainer">');
  const footerStart = out.indexOf('<footer class="nav-footer"');
  if (mainStart < 0 || footerStart < 0) return out;
  const recentHtml = posts.slice(0, 5).map(p => `<li class="navListItem"><a class="navItem" href="${p.url}">${esc(p.title)}</a></li>`).join('');
  const sidebarHtml = `<div class="docsNavContainer" id="docsNav"><nav class="toc"><div class="toggleNav"><section class="navWrapper wrapper"><div class="navBreadcrumb wrapper"><div class="navToggle" id="navToggler"><div class="hamburger-menu"><div class="line1"></div><div class="line2"></div><div class="line3"></div></div></div><h2><i>›</i><span>Blog Navigation</span></h2></div><div class="navGroups"><div class="navGroup"><h3 class="navGroupCategoryTitle">Recent Posts</h3><ul class="">${recentHtml}</ul>${buildSidebarExtra(activeYear)}</div></div></section></div></nav></div>`;
  const scrollScript = '<script>(function(){var toc=document.querySelector(".toc");var el=document.querySelector(".blogSidebarYear[open]");if(toc&&el&&toc.scrollHeight>toc.clientHeight){toc.scrollTop=Math.max(0,el.offsetTop-toc.clientHeight/3);}})();</script>';
  const bodyHtml = `<div class="docMainWrapper wrapper">${sidebarHtml}<div class="container mainContainer postContainer blogContainer"><div class="wrapper"><div class="posts"><div class="post">${mainHtml}</div></div></div></div></div></div>`;
  return (out.slice(0, out.indexOf('<div class="docMainWrapper wrapper">')) + bodyHtml + out.slice(footerStart)).replace('</body>', `${scrollScript}</body>`);
}

// 1. /blog/archive/index.html
{
  let h = `<header class="postHeader"><h1>Blog Archive (${posts.length} posts)</h1></header>`;
  h += `<p>Browse all ${posts.length} posts by year and month, or explore <a href="/blog/topics/">topics</a>.</p>`;
  for (const y of years) {
    const ym = byYear.get(y);
    let yCount = 0;
    for (const list of ym.values()) yCount += list.length;
    const isOpen = y === years[0] ? ' open' : '';
    h += `<details class="blogArchiveYear"${isOpen}><summary><a href="/blog/${y}/">${y}</a> (${yCount})</summary>`;
    for (const m of [...ym.keys()].sort((a, b) => b.localeCompare(a))) {
      const mList = ym.get(m);
      h += `<details class="blogArchiveMonth"${isOpen}><summary>${MONTHS[Number(m) - 1]} ${y} (${mList.length})</summary><ul class="blogArchiveList">`;
      for (const p of mList) {
        h += `<li><span class="blogArchiveDate">${p.date}</span> <a href="${p.url}">${esc(p.title)}</a></li>`;
      }
      h += '</ul></details>';
    }
    h += '</details>';
  }
  const dir = path.join(BLOG_OUT, 'archive');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderShellPage('Blog Archive', h, years[0]), 'utf8');
}

// 2. /blog/YYYY/index.html
for (let i = 0; i < years.length; i++) {
  const y = years[i];
  const ym = byYear.get(y);
  let yCount = 0;
  for (const list of ym.values()) yCount += list.length;
  const newerY = i > 0 ? years[i - 1] : null;
  const olderY = i + 1 < years.length ? years[i + 1] : null;
  const navBar = `<div class="blogPostNav">` +
    (newerY ? `<a href="/blog/${newerY}/"><span class="blogPostNavLabel">Newer year</span>&larr; ${newerY}</a>` : '<span></span>') +
    (olderY ? `<a href="/blog/${olderY}/"><span class="blogPostNavLabel">Older year</span>${olderY} &rarr;</a>` : '<span></span>') +
    `</div>`;
  let h = `<header class="postHeader"><h1>Blog Posts from ${y} (${yCount})</h1></header>${navBar}`;
  for (const m of [...ym.keys()].sort((a, b) => b.localeCompare(a))) {
    const mList = ym.get(m);
    h += `<h2 id="m${m}">${MONTHS[Number(m) - 1]} ${y} (${mList.length})</h2>`;
    for (const p of mList) {
      const pills = p.topics.map(t => `<a class="blogTopicPill" href="/blog/topics/${t.slug}/">${esc(t.name)}</a>`).join(' ');
      h += `<div class="blogYearItem"><div><span class="blogArchiveDate">${p.date}</span> <a href="${p.url}"><strong>${esc(p.title)}</strong></a></div>`;
      if (pills) h += `<div class="blogTopicPills">${pills}</div>`;
      if (p.excerpt) h += `<p class="blogYearExcerpt">${esc(p.excerpt)}</p>`;
      h += '</div>';
    }
  }
  h += navBar;
  const dir = path.join(BLOG_OUT, y);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderShellPage(`Posts from ${y}`, h, y), 'utf8');
}

// 3. /blog/topics/index.html & /blog/topics/<slug>/index.html
{
  let h = `<header class="postHeader"><h1>Blog Topics</h1></header><p>Browse posts by topic or view the <a href="/blog/archive/">full archive by year</a>.</p><ul class="blogArchiveList">`;
  for (const t of TOPIC_DEFS) {
    const list = byTopic.get(t.slug);
    if (list.length > 0) h += `<li><a href="/blog/topics/${t.slug}/"><strong>${esc(t.name)}</strong></a> (${list.length} posts)</li>`;
  }
  h += '</ul>';
  const dir = path.join(BLOG_OUT, 'topics');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderShellPage('Blog Topics', h, years[0]), 'utf8');
}

for (const t of TOPIC_DEFS) {
  const list = byTopic.get(t.slug);
  if (list.length === 0) continue;
  let h = `<header class="postHeader"><h1>Topic: ${esc(t.name)} (${list.length})</h1></header><p><a href="/blog/topics/">&larr; All topics</a></p>`;
  const tByYear = new Map();
  for (const p of list) {
    if (!tByYear.has(p.year)) tByYear.set(p.year, []);
    tByYear.get(p.year).push(p);
  }
  for (const y of [...tByYear.keys()].sort((a, b) => b.localeCompare(a))) {
    h += `<h2><a href="/blog/${y}/">${y}</a> (${tByYear.get(y).length})</h2><ul class="blogArchiveList">`;
    for (const p of tByYear.get(y)) {
      h += `<li><span class="blogArchiveDate">${p.date}</span> <a href="${p.url}">${esc(p.title)}</a></li>`;
    }
    h += '</ul>';
  }
  const dir = path.join(BLOG_OUT, 'topics', t.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderShellPage(`Topic: ${t.name}`, h, years[0]), 'utf8');
}

// 4. Inject sidebar Years/Topics + post topic pills + prev/next links into all built post HTMLs
const postIndexByUrl = new Map(posts.map((p, idx) => [p.url, idx]));
const sidebarExtraDefault = buildSidebarExtra(years[0]);

function injectSidebar(html, activeYear) {
  const extra = activeYear === years[0] ? sidebarExtraDefault : buildSidebarExtra(activeYear);
  const scrollScript = '<script>(function(){var toc=document.querySelector(".toc");var el=document.querySelector(".blogSidebarYear[open]");if(toc&&el&&toc.scrollHeight>toc.clientHeight){toc.scrollTop=Math.max(0,el.offsetTop-toc.clientHeight/3);}})();</script>';
  return html
    .replace('</head>', '<link rel="stylesheet" href="/css/blog-nav.css"/></head>')
    .replace(/(<h3 class="navGroupCategoryTitle">Recent Posts<\/h3><ul class="">[\s\S]*?<\/ul>)/, `$1${extra}`)
    .replace('</body>', `${scrollScript}</body>`);
}

for (let i = 0; i < posts.length; i++) {
  const p = posts[i];
  const candidates = [
    path.join(BLOG_OUT, p.year, p.month, p.day, `${p.slug}.html`),
    path.join(BLOG_OUT, p.year, p.month, p.day, p.slug, 'index.html'),
  ];
  for (const htmlPath of candidates) {
    if (!fs.existsSync(htmlPath)) continue;
    let html = fs.readFileSync(htmlPath, 'utf8');
    html = injectSidebar(html, p.year);

    if (p.topics.length > 0) {
      const pills = `<div class="blogTopicPills">${p.topics.map(t => `<a class="blogTopicPill" href="/blog/topics/${t.slug}/">${esc(t.name)}</a>`).join('')}</div>`;
      html = html.replace(/(<header class="postHeader">[\s\S]*?<\/header>)/, `$1${pills}`);
    }

    const newer = i > 0 ? posts[i - 1] : null;
    const older = i + 1 < posts.length ? posts[i + 1] : null;
    const nav = `<div class="blogPostNav">` +
      (newer ? `<a href="${newer.url}"><span class="blogPostNavLabel">Newer post (${newer.date})</span>&larr; ${esc(newer.title)}</a>` : '<span></span>') +
      (older ? `<a href="${older.url}"><span class="blogPostNavLabel">Older post (${older.date})</span>${esc(older.title)} &rarr;</a>` : '<span></span>') +
      `</div>`;
    html = html.replace('</div><div class="blog-recent">', `${nav}</div><div class="blog-recent">`);
    fs.writeFileSync(htmlPath, html, 'utf8');
  }
}

// 5. Enhance blog list pages (/blog/ and /blog/pageN/) with sidebar + numbered pagination with year ranges
const perPage = 10;
const totalPages = Math.ceil(posts.length / perPage);
function buildPaginationHtml(currentPage) {
  let out = '<div class="blogPagination">';
  for (let pg = 1; pg <= totalPages; pg++) {
    const slice = posts.slice((pg - 1) * perPage, pg * perPage);
    const yMax = slice[0].year;
    const yMin = slice[slice.length - 1].year;
    const range = yMax === yMin ? yMax : `${yMin}–${yMax}`;
    const href = pg === 1 ? '/blog/' : `/blog/page${pg}/`;
    const cls = pg === currentPage ? 'blogPageLink active' : 'blogPageLink';
    out += `<a class="${cls}" href="${href}">${pg} (${range})</a>`;
  }
  out += '</div>';
  return out;
}

for (let pg = 1; pg <= totalPages; pg++) {
  const filePath = pg === 1 ? path.join(BLOG_OUT, 'index.html') : path.join(BLOG_OUT, `page${pg}`, 'index.html');
  if (!fs.existsSync(filePath)) continue;
  let html = fs.readFileSync(filePath, 'utf8');
  html = injectSidebar(html, years[0]);
  html = html.replace(/<div class="pagination">[\s\S]*?<\/div>/, buildPaginationHtml(pg));
  fs.writeFileSync(filePath, html, 'utf8');
}

console.log(`build-blog-nav: ${posts.length} posts, ${years.length} year pages, ${TOPIC_DEFS.length} topic pages, ${totalPages} list pages`);
