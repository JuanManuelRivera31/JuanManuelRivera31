<!--
  Profile README of github.com/JuanManuelRivera31
  - assets/header.svg and assets/console.svg: edit the text in scripts/build-static.mjs,
    run `node scripts/build-static.mjs` and commit the two SVGs.
  - cards/ (stats, streak, languages, snake) is rebuilt every 6 hours by .github/workflows/profile.yml.
    To refresh it now: Actions > Update profile cards > Run workflow.
  - Every path is relative, so this works under any repository name. GitHub shows it on the
    profile page only when the repository is named exactly like the account: JuanManuelRivera31.
-->

<div align="center">

<img src="assets/header.svg" width="100%" alt="Juan Manuel Rivera: full-stack developer, TypeScript, LLM apps, Colombia">

<a href="https://www.linkedin.com/in/juan-manuel-rivera-917a14289"><img alt="LinkedIn: Juan Manuel Rivera" src="https://img.shields.io/badge/LinkedIn-Juan%20Manuel%20Rivera-238636?style=flat-square&labelColor=07100b&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM4IDM4IDE4MCAxODAiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODQuNyAyMTcuN0gyMTRDMjE2LjIgMjE3LjcgMjE4IDIxNS45IDIxOCAyMTMuN0wyMTggMTUxLjhDMjE4IDExOS41IDIxMSA5NC43IDE3My4zIDk0LjdDMTU4LjkgOTQuMSAxNDUuNCAxMDEuNSAxMzguMSAxMTMuOUMxMzggMTE0IDEzNy45IDExNC4xIDEzNy44IDExNC4xQzEzNy42IDExNC4xIDEzNy41IDExMy45IDEzNy41IDExMy43VjEwMS43QzEzNy41IDk5LjUgMTM1LjcgOTcuNyAxMzMuNSA5Ny43SDEwNS43QzEwMy41IDk3LjcgMTAxLjcgOTkuNSAxMDEuNyAxMDEuN1YyMTMuN0MxMDEuNyAyMTUuOSAxMDMuNSAyMTcuNyAxMDUuNyAyMTcuN0gxMzVDMTM3LjIgMjE3LjcgMTM5IDIxNS45IDEzOSAyMTMuN1YxNTguM0MxMzkgMTQyLjcgMTQxLjkgMTI3LjUgMTYxLjMgMTI3LjVDMTgwLjUgMTI3LjUgMTgwLjcgMTQ1LjQgMTgwLjcgMTU5LjNWMjEzLjdDMTgwLjcgMjE1LjkgMTgyLjUgMjE3LjcgMTg0LjcgMjE3LjdaIi8%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTM4IDU5LjZDMzggNzEuNSA0Ny44IDgxLjMgNTkuNiA4MS4zQzcxLjUgODEuMyA4MS4zIDcxLjUgODEuMyA1OS42QzgxLjMgNDcuOCA3MS41IDM4IDU5LjYgMzhDNDcuOCAzOCAzOCA0Ny44IDM4IDU5LjZaIi8%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTQ1IDIxNy43SDc0LjNDNzYuNSAyMTcuNyA3OC4zIDIxNS45IDc4LjMgMjEzLjdWMTAxLjdDNzguMyA5OS41IDc2LjUgOTcuNyA3NC4zIDk3LjdINDVDNDIuNyA5Ny43IDQxIDk5LjUgNDEgMTAxLjdWMjEzLjdDNDEgMjE1LjkgNDIuNyAyMTcuNyA0NSAyMTcuN1oiLz48L3N2Zz4%3D"></a>
<img alt="Status: open to remote roles" src="https://img.shields.io/badge/status-open%20to%20remote%20roles-238636?style=flat-square&labelColor=07100b">
<img alt="Based in Colombia, UTC−5" src="https://img.shields.io/badge/based%20in-Colombia%20%C2%B7%20UTC%E2%88%925-238636?style=flat-square&labelColor=07100b">

<img src="assets/console.svg" width="100%" alt="Terminal listing my stack: TypeScript, JavaScript, Python, SQL, Java, React, Next.js, Node.js, Express, NestJS, Redis, PostgreSQL with pgvector and row-level security, MongoDB, MySQL, Prisma, RAG, LLM evaluation, Docker, GitHub Actions, Vitest, Jest">

</div>

### Hi, I'm Juan Manuel 👋

I work across the whole stack, and I'm drawn to the parts nobody notices until they fail: the row-level security that keeps one school's data away from another's, the test that breaks the build when an endpoint ships without role checks, the evaluation that keeps a model out of production until it hits its target. Along the way I've trained a neural network to drive an Arduino color sorter, written a genetic algorithm in Unity, computed transit routes with PostGIS and pgRouting, and built a bring-your-own-key LLM layer into a multi-tenant SaaS for schools.

- 🔭 **Open to remote roles:** full-stack, backend, frontend or AI/LLM engineer · UTC−5, overlapping US business hours
- 💼 **Full-Stack Developer Intern**, Proyectando Líderes Consultores (Apr–Oct 2026) · CapacitaPlus: NestJS, TypeORM, PostgreSQL, Redis, React
- 🎓 **Systems Engineering**, Universidad de la Amazonia (2022–2027) · Spanish (native), English (B2)

## Featured projects

<table>
<tr>
<td width="50%" valign="top">
<h3><a href="https://github.com/JuanManuelRivera31/remotefit">RemoteFit</a></h3>
<p>Remote jobs at US and global companies that a Latin American developer can actually apply to, each with the sentence from the posting that proves it.</p>
<ul>
<li>Reads Greenhouse, Lever and Ashby job boards every day. An LLM finds where each job really hires, and deterministic rules check its answer.</li>
<li><b>97.8% precision, 95.7% recall</b> on a frozen test set, against targets of 95% and 80% fixed before the run.</li>
<li>Daily pipeline on GitHub Actions and Neon, static site on GitHub Pages: <b>$0 to run</b>.</li>
</ul>
<p><code>TypeScript</code> <code>React</code> <code>Express</code> <code>PostgreSQL</code> <code>Drizzle</code> <code>Zod</code> <code>Gemini&nbsp;API</code> <code>GitHub&nbsp;Actions</code></p>
<p><a href="https://juanmanuelrivera31.github.io/remotefit/"><b>Live site</b></a> · <a href="https://github.com/JuanManuelRivera31/remotefit">Code</a> · <a href="https://github.com/JuanManuelRivera31/remotefit/blob/main/docs/adr/0004-taxonomia-y-metrica.md">Evaluation</a></p>
</td>
<td width="50%" valign="top">
<h3><a href="https://github.com/JuanManuelRivera31/Groundline">Groundline</a></h3>
<p>An AI support agent that answers only from a company's documentation, cites every claim, and says "I don't know" (and offers a human) when the docs don't cover the question.</p>
<ul>
<li>RAG with Gemini embeddings and pgvector, citation checks, PII redaction, prompt-injection handling and rate limits.</li>
<li><b>1.2% fabricated answers, 100% correct "I don't know", 88% correct answers</b> on a frozen 120-question test set. p95 latency: 4.8 s.</li>
<li>API, an 8 KB embeddable widget and an admin panel on the Cloudflare Workers and Neon free tiers.</li>
</ul>
<p><code>TypeScript</code> <code>Hono</code> <code>Cloudflare&nbsp;Workers</code> <code>PostgreSQL</code> <code>pgvector</code> <code>Gemini&nbsp;API</code> <code>Web&nbsp;Components</code></p>
<p><a href="https://groundline.thegroundline.workers.dev"><b>Live demo</b></a> · <a href="https://github.com/JuanManuelRivera31/Groundline">Code</a> · <a href="https://github.com/JuanManuelRivera31/Groundline/blob/main/evals/plausible/REPORT.md">Accuracy report</a> (misses included)</p>
</td>
</tr>
</table>

## Tech stack

<table>
<tr>
<td><b>Languages</b></td>
<td>
<a href="https://www.typescriptlang.org/" title="TypeScript"><img src="https://skillicons.dev/icons?i=ts" width="40" alt="TypeScript"></a>
<a href="https://developer.mozilla.org/docs/Web/JavaScript" title="JavaScript"><img src="https://skillicons.dev/icons?i=js" width="40" alt="JavaScript"></a>
<a href="https://www.python.org/" title="Python"><img src="https://skillicons.dev/icons?i=py" width="40" alt="Python"></a>
<a href="https://dev.java/" title="Java"><img src="https://skillicons.dev/icons?i=java" width="40" alt="Java"></a>
</td>
</tr>
<tr>
<td><b>Frontend</b></td>
<td>
<a href="https://react.dev/" title="React"><img src="https://skillicons.dev/icons?i=react" width="40" alt="React"></a>
<a href="https://nextjs.org/" title="Next.js"><img src="https://skillicons.dev/icons?i=nextjs" width="40" alt="Next.js"></a>
<a href="https://tailwindcss.com/" title="Tailwind CSS"><img src="https://skillicons.dev/icons?i=tailwind" width="40" alt="Tailwind CSS"></a>
</td>
</tr>
<tr>
<td><b>Backend</b></td>
<td>
<a href="https://nodejs.org/" title="Node.js"><img src="https://skillicons.dev/icons?i=nodejs" width="40" alt="Node.js"></a>
<a href="https://expressjs.com/" title="Express"><img src="https://skillicons.dev/icons?i=express" width="40" alt="Express"></a>
<a href="https://nestjs.com/" title="NestJS"><img src="https://skillicons.dev/icons?i=nestjs" width="40" alt="NestJS"></a>
<a href="https://redis.io/" title="Redis"><img src="https://skillicons.dev/icons?i=redis" width="40" alt="Redis"></a>
</td>
</tr>
<tr>
<td><b>Data</b></td>
<td>
<a href="https://www.postgresql.org/" title="PostgreSQL"><img src="https://skillicons.dev/icons?i=postgres" width="40" alt="PostgreSQL"></a>
<a href="https://www.mongodb.com/" title="MongoDB"><img src="https://skillicons.dev/icons?i=mongodb" width="40" alt="MongoDB"></a>
<a href="https://www.mysql.com/" title="MySQL"><img src="https://skillicons.dev/icons?i=mysql" width="40" alt="MySQL"></a>
<a href="https://www.prisma.io/" title="Prisma"><img src="https://skillicons.dev/icons?i=prisma" width="40" alt="Prisma"></a>
</td>
</tr>
<tr>
<td><b>AI &amp; LLMs</b></td>
<td>
<img src="https://img.shields.io/badge/Gemini%20API-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" height="28" alt="Gemini API">
<img src="https://img.shields.io/badge/Claude%20Code-D97757?style=for-the-badge&logo=claude&logoColor=white" height="28" alt="Claude Code">
</td>
</tr>
<tr>
<td><b>Beyond the web</b></td>
<td>
<a href="https://scikit-learn.org/" title="scikit-learn"><img src="https://skillicons.dev/icons?i=sklearn" width="40" alt="scikit-learn"></a>
<a href="https://www.arduino.cc/" title="Arduino"><img src="https://skillicons.dev/icons?i=arduino" width="40" alt="Arduino"></a>
<a href="https://unity.com/" title="Unity"><img src="https://skillicons.dev/icons?i=unity" width="40" alt="Unity"></a>
</td>
</tr>
<tr>
<td><b>DevOps &amp; testing</b></td>
<td>
<a href="https://www.docker.com/" title="Docker"><img src="https://skillicons.dev/icons?i=docker" width="40" alt="Docker"></a>
<a href="https://github.com/features/actions" title="GitHub Actions"><img src="https://skillicons.dev/icons?i=githubactions" width="40" alt="GitHub Actions"></a>
<a href="https://workers.cloudflare.com/" title="Cloudflare Workers"><img src="https://skillicons.dev/icons?i=workers" width="40" alt="Cloudflare Workers"></a>
<a href="https://git-scm.com/" title="Git"><img src="https://skillicons.dev/icons?i=git" width="40" alt="Git"></a>
<a href="https://vitest.dev/" title="Vitest"><img src="https://skillicons.dev/icons?i=vitest" width="40" alt="Vitest"></a>
<a href="https://jestjs.io/" title="Jest"><img src="https://skillicons.dev/icons?i=jest" width="40" alt="Jest"></a>
</td>
</tr>
</table>

## Live GitHub stats

<div align="center">
<img src="cards/stats.svg" width="49%" alt="GitHub activity: contributions, commits, pull requests and contributions per month">
<img src="cards/streak.svg" width="49%" alt="Total contributions, current streak and longest streak">
<img src="cards/languages.svg" width="98.5%" alt="Languages across my public repositories">
<br><br>
<img src="cards/snake.svg" width="100%" alt="A snake eating my contribution graph">
</div>

<br>

<div align="center">

**Hiring for a remote TypeScript or LLM role?** Let's talk on [LinkedIn](https://www.linkedin.com/in/juan-manuel-rivera-917a14289).

</div>
