#!/usr/bin/env node
// Builds the live cards of the profile README from GitHub's GraphQL API:
//   <out>/stats.svg      activity numbers + contributions per month (last 12 months)
//   <out>/streak.svg     total contributions, current and longest streak
//   <out>/languages.svg  languages across your public, non-fork repositories
//
// It runs in GitHub Actions (.github/workflows/profile.yml) with the workflow's own
// token, so no personal token is needed. Private work is counted when "Include private
// contributions on my profile" is on in your GitHub profile settings.
//
// Preview locally with made-up numbers (the cards say SAMPLE DATA):
//   MOCK=1 node scripts/generate-stats.mjs dist

import { mkdirSync, writeFileSync } from 'node:fs';
import { SANS, THEME as C, esc, mulberry32, r1 } from './theme.mjs';

const USER = process.env.PROFILE_USER || 'JuanManuelRivera31';
const OUT = process.argv[2] || 'dist';
const TOKEN = process.env.GH_TOKEN;
const MOCK = process.env.MOCK === '1';

// Language card settings.
const EXCLUDE_REPOS = new Set([]); // repository names to leave out, e.g. 'old-template'
const EXCLUDE_LANGS = new Set([]); // e.g. 'HTML' if generated pages skew the bar
const MAX_LANGS = 8;

// ---------------------------------------------------------------- data

const BASE_QUERY = `
query ($login: String!) {
  user(login: $login) {
    name
    login
    pullRequests { totalCount }
    issues { totalCount }
    lastYear: contributionsCollection {
      contributionYears
      totalRepositoriesWithContributedCommits
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, orderBy: {field: PUSHED_AT, direction: DESC}) {
      totalCount
      nodes {
        name
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name color } }
        }
      }
    }
  }
}`;

const YEAR_QUERY = `
query ($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      totalCommitContributions
      totalPullRequestReviewContributions
      restrictedContributionsCount
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function gql(query, variables) {
  let last;
  for (const wait of [0, 3000, 8000]) {
    if (wait) await sleep(wait);
    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `bearer ${TOKEN}`,
          'Content-Type': 'application/json',
          'User-Agent': 'profile-readme-cards',
        },
        body: JSON.stringify({ query, variables }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && !json.errors && json.data?.user) return json.data.user;
      last = new Error(`GraphQL ${res.status}: ${JSON.stringify(json.errors || json).slice(0, 500)}`);
      if (res.status < 500 && res.status !== 403) break; // only retry server errors and rate limits
    } catch (err) {
      last = err;
    }
  }
  throw last;
}

const flatDays = (calendar) => calendar.weeks.flatMap((w) => w.contributionDays);

async function collect() {
  if (MOCK) return mockData();
  if (!TOKEN) throw new Error('GH_TOKEN is not set (the workflow passes the default GITHUB_TOKEN).');

  const base = await gql(BASE_QUERY, { login: USER });
  const now = new Date();
  const years = [...base.lastYear.contributionYears].sort((a, b) => a - b);
  if (!years.length) years.push(now.getUTCFullYear());

  const perYear = [];
  for (const y of years) {
    const from = new Date(Date.UTC(y, 0, 1));
    const endOfYear = new Date(Date.UTC(y, 11, 31, 23, 59, 59));
    const to = endOfYear < now ? endOfYear : now;
    const user = await gql(YEAR_QUERY, { login: USER, from: from.toISOString(), to: to.toISOString() });
    perYear.push(user.contributionsCollection);
  }

  const sum = (key) => perYear.reduce((n, c) => n + c[key], 0);
  return {
    login: base.login,
    name: base.name || base.login,
    days: perYear.flatMap((c) => flatDays(c.contributionCalendar)),
    lastYearTotal: base.lastYear.contributionCalendar.totalContributions,
    reposLastYear: base.lastYear.totalRepositoriesWithContributedCommits,
    commits: sum('totalCommitContributions'),
    reviews: sum('totalPullRequestReviewContributions'),
    restricted: sum('restrictedContributionsCount'),
    prs: base.pullRequests.totalCount,
    issues: base.issues.totalCount,
    repos: base.repositories.nodes,
    repoCount: base.repositories.totalCount,
  };
}

function mockData() {
  const rnd = mulberry32(7);
  const days = [];
  const today = new Date();
  const start = new Date(Date.UTC(2023, 1, 14));
  for (let d = new Date(start); d <= today; d.setUTCDate(d.getUTCDate() + 1)) {
    const age = (today - d) / 86400000; // days ago
    const p = age < 75 ? 0.85 : age < 220 ? 0.45 : 0.18;
    days.push({ date: d.toISOString().slice(0, 10), contributionCount: rnd() < p ? 1 + Math.floor(rnd() * (age < 75 ? 14 : 5)) : 0 });
  }
  const lastYear = days.slice(-366);
  const total = days.reduce((n, d) => n + d.contributionCount, 0);
  const lang = (name, color, size) => ({ size, node: { name, color } });
  return {
    mock: true,
    login: USER,
    name: 'Juan Manuel Rivera',
    days,
    lastYearTotal: lastYear.reduce((n, d) => n + d.contributionCount, 0),
    reposLastYear: 9,
    commits: Math.round(total * 0.8),
    reviews: 37,
    restricted: 0,
    prs: 86,
    issues: 21,
    repoCount: 34,
    repos: [
      { name: 'a', languages: { edges: [lang('TypeScript', '#3178c6', 900000), lang('CSS', '#663399', 40000), lang('HTML', '#e34c26', 30000), lang('PLpgSQL', '#336790', 9000)] } },
      { name: 'b', languages: { edges: [lang('TypeScript', '#3178c6', 700000), lang('JavaScript', '#f1e05a', 60000), lang('Shell', '#89e051', 4000)] } },
      { name: 'c', languages: { edges: [lang('JavaScript', '#f1e05a', 120000), lang('CSS', '#663399', 30000), lang('HTML', '#e34c26', 25000)] } },
      { name: 'd', languages: { edges: [lang('Java', '#b07219', 80000)] } },
      { name: 'e', languages: { edges: [lang('TypeScript', '#3178c6', 50000), lang('CSS', '#663399', 9000)] } },
      { name: 'f', languages: { edges: [lang('Dockerfile', '#384d54', 1200), lang('JavaScript', '#f1e05a', 30000)] } },
    ],
  };
}

// ---------------------------------------------------------------- numbers

const todayIso = () => new Date().toISOString().slice(0, 10);

function cleanDays(days) {
  const byDate = new Map();
  const today = todayIso();
  for (const d of days) if (d.date <= today) byDate.set(d.date, d.contributionCount);
  return [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, count]) => ({ date, count }));
}

function streaks(days) {
  let longest = { len: 0, start: null, end: null };
  let run = { len: 0, start: null, end: null };
  for (const d of days) {
    if (d.count > 0) {
      run = run.len ? { ...run, len: run.len + 1, end: d.date } : { len: 1, start: d.date, end: d.date };
      if (run.len > longest.len) longest = { ...run };
    } else {
      run = { len: 0, start: null, end: null };
    }
  }
  // Today still counts as open: the current streak may end yesterday.
  let current = { len: 0, start: null, end: null };
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i -= 1;
  if (i >= 0 && days[i].count > 0) {
    const end = days[i].date;
    let start = end;
    let n = 0;
    while (i >= 0 && days[i].count > 0) {
      start = days[i].date;
      n += 1;
      i -= 1;
    }
    current = { len: n, start, end };
  }
  const lastActive = [...days].reverse().find((d) => d.count > 0)?.date ?? null;
  return { current, longest, lastActive };
}

function monthly(days) {
  const now = new Date();
  const months = [];
  for (let k = 11; k >= 0; k--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - k, 1));
    months.push({ key: d.toISOString().slice(0, 7), label: d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }), count: 0 });
  }
  const index = new Map(months.map((m) => [m.key, m]));
  for (const d of days) {
    const m = index.get(d.date.slice(0, 7));
    if (m) m.count += d.count;
  }
  return months;
}

function languages(repos) {
  // Each repo adds the square root of its bytes per language, so one very large
  // repository does not drown out the rest.
  const scores = new Map();
  for (const repo of repos) {
    if (EXCLUDE_REPOS.has(repo.name)) continue;
    for (const { size, node } of repo.languages.edges) {
      if (EXCLUDE_LANGS.has(node.name) || size <= 0) continue;
      const cur = scores.get(node.name) || { name: node.name, color: node.color || C.dim, score: 0 };
      cur.score += Math.sqrt(size);
      scores.set(node.name, cur);
    }
  }
  const list = [...scores.values()].sort((a, b) => b.score - a.score);
  const total = list.reduce((n, l) => n + l.score, 0);
  if (!total) return [];
  let top = list;
  if (list.length > MAX_LANGS) {
    const rest = list.slice(MAX_LANGS - 1).reduce((n, l) => n + l.score, 0);
    top = [...list.slice(0, MAX_LANGS - 1), { name: 'Other', color: C.dim, score: rest }];
  }
  return top.map((l) => ({ ...l, pct: (l.score / total) * 100 }));
}

// ---------------------------------------------------------------- drawing

const fmtN = (n) => Number(n).toLocaleString('en-US');
const thisYear = new Date().getUTCFullYear();
function fmtDay(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  const opts = { month: 'short', day: 'numeric', timeZone: 'UTC' };
  if (d.getUTCFullYear() !== thisYear) opts.year = 'numeric';
  return d.toLocaleDateString('en-US', opts);
}
const fmtMonth = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// Animated value that starts at `from` and settles on `to`; the base value is the
// final one, so the card is complete even where SVG animation does not run.
const grow = (attr, from, to, delay, dur = 0.7) => {
  const total = Number((delay + dur).toFixed(3));
  const k = Number((delay / total).toFixed(4));
  return `<animate attributeName="${attr}" values="${from};${from};${to}" keyTimes="0;${k};1" dur="${total}s" fill="freeze"/>`;
};

function card(W, H, inner, mock) {
  const sample = mock
    ? `<g><rect x="${W / 2 - 46}" y="9" width="92" height="16" rx="8" fill="#e3b341" fill-opacity="0.15" stroke="#e3b341" stroke-opacity="0.6"/><text x="${W / 2}" y="20.5" text-anchor="middle" font-size="9" font-weight="700" fill="#e3b341" letter-spacing="1">SAMPLE DATA</text></g>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${SANS}">
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>
${inner}
${sample}
</svg>
`;
}

function statsCard(d) {
  const W = 495;
  const H = 195;
  const rows = [
    ['Contributions · last 12 months', d.lastYearTotal],
    ['Commits · all time', d.commits],
    ['Pull requests · all time', d.prs],
    ['Code reviews · all time', d.reviews],
    ['Repos with commits · 12 months', d.reposLastYear],
    d.restricted > 0 ? ['Private contributions · all time', d.restricted] : ['Issues · all time', d.issues],
  ];
  const rowSvg = rows
    .map(([label, value], i) => {
      const y = 68 + i * 21;
      return `<text x="25" y="${y}" font-size="13.5" fill="${C.text}">${esc(label)}</text><text x="292" y="${y}" text-anchor="end" font-size="13.5" font-weight="700" fill="${C.text}">${fmtN(value)}</text>`;
    })
    .join('\n');

  const months = monthly(d.days);
  const max = Math.max(1, ...months.map((m) => m.count));
  const BASE = 156;
  const MAXH = 82;
  const X0 = 322;
  const BW = 9;
  const GAP = 4;
  const bars = months
    .map((m, i) => {
      const x = X0 + i * (BW + GAP);
      const h = m.count ? Math.max(3, r1((m.count / max) * MAXH)) : 2;
      const fill = m.count ? (i === 11 ? C.bright : C.green) : C.border;
      const delay = 0.15 + i * 0.05;
      return `<rect x="${x}" y="${r1(BASE - h)}" width="${BW}" height="${h}" rx="2" fill="${fill}"><title>${esc(m.label)}: ${fmtN(m.count)}</title>${grow('height', 0, h, delay)}${grow('y', BASE, r1(BASE - h), delay)}</rect>
<text x="${x + BW / 2}" y="${BASE + 14}" text-anchor="middle" font-size="8.5" fill="${C.dim}">${esc(m.label[0])}</text>`;
    })
    .join('\n');

  const updated = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const inner = `<text x="25" y="36" font-size="18" font-weight="600" fill="${C.green}">Activity</text>
<text x="470" y="36" text-anchor="end" font-size="10.5" fill="${C.dim}">updated ${esc(updated)}</text>
${rowSvg}
<text x="${X0 + (12 * (BW + GAP) - GAP) / 2}" y="64" text-anchor="middle" font-size="10" fill="${C.dim}">contributions per month</text>
<line x1="${X0 - 2}" y1="${BASE + 0.5}" x2="${X0 + 12 * (BW + GAP) - GAP + 2}" y2="${BASE + 0.5}" stroke="${C.border}"/>
${bars}`;
  return card(W, H, inner, d.mock);
}

function streakCard(d, days) {
  const W = 495;
  const H = 195;
  const { current, longest, lastActive } = streaks(days);
  const total = days.reduce((n, x) => n + x.count, 0);
  const first = days.find((x) => x.count > 0)?.date;
  const range = (s) => (s.len ? (s.start === s.end ? fmtDay(s.start) : `${fmtDay(s.start)} – ${fmtDay(s.end)}`) : '');
  const R = 40;
  const circ = r1(2 * Math.PI * R);
  const currentSub = current.len ? range(current) : lastActive ? `last active ${fmtDay(lastActive)}` : 'no contributions yet';

  const inner = `<line x1="165" y1="28" x2="165" y2="167" stroke="${C.border}"/>
<line x1="330" y1="28" x2="330" y2="167" stroke="${C.border}"/>
<text x="82" y="88" text-anchor="middle" font-size="28" font-weight="700" fill="${C.text}">${fmtN(total)}</text>
<text x="82" y="122" text-anchor="middle" font-size="13.5" font-weight="600" fill="${C.green}">Total contributions</text>
<text x="82" y="143" text-anchor="middle" font-size="11" fill="${C.dim}">${first ? `${esc(fmtMonth(first))} – present` : ''}</text>
<circle cx="247" cy="78" r="${R}" fill="none" stroke="${C.panel}" stroke-width="6"/>
<circle cx="247" cy="78" r="${R}" fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="0" transform="rotate(-90 247 78)">${grow('stroke-dashoffset', circ, 0, 0.1, 1.1)}</circle>
<circle cx="247" cy="${78 - R}" r="5" fill="${C.bright}" stroke="${C.bg}" stroke-width="2"/>
<text x="247" y="88" text-anchor="middle" font-size="28" font-weight="700" fill="${C.text}">${fmtN(current.len)}</text>
<text x="247" y="143" text-anchor="middle" font-size="13.5" font-weight="600" fill="${C.bright}">Current streak</text>
<text x="247" y="162" text-anchor="middle" font-size="11" fill="${C.dim}">${esc(currentSub)}</text>
<text x="412" y="88" text-anchor="middle" font-size="28" font-weight="700" fill="${C.text}">${fmtN(longest.len)}</text>
<text x="412" y="122" text-anchor="middle" font-size="13.5" font-weight="600" fill="${C.green}">Longest streak</text>
<text x="412" y="143" text-anchor="middle" font-size="11" fill="${C.dim}">${esc(range(longest))}</text>`;
  return card(W, H, inner, d.mock);
}

function languagesCard(d) {
  const W = 990;
  const H = 150;
  const langs = languages(d.repos);
  const BX = 25;
  const BW = W - 50;
  let x = BX;
  const segs = langs
    .map((l) => {
      const w = (l.pct / 100) * BW;
      const s = `<rect x="${r1(x)}" y="56" width="${r1(w + 0.5)}" height="12" fill="${esc(l.color)}"><title>${esc(l.name)} ${l.pct.toFixed(1)}%</title></rect>`;
      x += w;
      return s;
    })
    .join('');
  const legend = langs
    .map((l, i) => {
      const lx = BX + (i % 4) * 237;
      const ly = 100 + Math.floor(i / 4) * 28;
      return `<circle cx="${lx + 6}" cy="${ly - 4.5}" r="6" fill="${esc(l.color)}"/><text x="${lx + 20}" y="${ly}" font-size="14" fill="${C.text}">${esc(l.name)} <tspan fill="${C.dim}">${l.pct.toFixed(1)}%</tspan></text>`;
    })
    .join('\n');
  const used = d.repos.filter((r) => !EXCLUDE_REPOS.has(r.name) && r.languages.edges.length).length;
  const inner = `<defs><clipPath id="bar"><rect x="${BX}" y="56" width="${BW}" height="12" rx="6">${grow('width', 0, BW, 0.1, 1)}</rect></clipPath></defs>
<text x="25" y="36" font-size="18" font-weight="600" fill="${C.green}">Languages</text>
<text x="${W - 25}" y="36" text-anchor="end" font-size="10.5" fill="${C.dim}">across ${used} public repositories (forks excluded)</text>
${langs.length ? `<rect x="${BX}" y="56" width="${BW}" height="12" rx="6" fill="${C.panel}"/><g clip-path="url(#bar)">${segs}</g>\n${legend}` : `<text x="25" y="96" font-size="14" fill="${C.dim}">No public code yet.</text>`}`;
  return card(W, H, inner, d.mock);
}

// ---------------------------------------------------------------- main

const data = await collect();
const days = cleanDays(data.days);
data.days = days;
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/stats.svg`, statsCard(data));
writeFileSync(`${OUT}/streak.svg`, streakCard(data, days));
writeFileSync(`${OUT}/languages.svg`, languagesCard(data));
console.log(`wrote stats.svg, streak.svg and languages.svg to ${OUT}/`, {
  user: data.login,
  contributionsLast12Months: data.lastYearTotal,
  totalContributions: days.reduce((n, x) => n + x.count, 0),
  commits: data.commits,
  privateContributions: data.restricted,
  repositories: data.repoCount,
});
