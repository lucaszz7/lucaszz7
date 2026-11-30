<picture>
  <source media="(max-width: 600px)" srcset="assets/hero-mobile.svg">
  <img src="assets/hero.svg" width="100%" alt="Lucas Gabriel, Software Development. Computer Programming Student, 12th year. Welcome to my GitHub! Open to internships and junior roles. Aveiro, Portugal.">
</picture>

<p align="center">
  <a href="#about-me">ABOUT</a> &nbsp; / &nbsp;
  <a href="#selected-projects">PROJECTS</a> &nbsp; / &nbsp;
  <a href="#technical-skills">SKILLS</a> &nbsp; / &nbsp;
  <a href="#github-activity">ACTIVITY</a> &nbsp; / &nbsp;
  <a href="#contact">CONTACT</a>
</p>

<img src="assets/glance.svg" width="100%" alt="At a glance. Name: Lucas Gabriel Ferreira da Silva. Role: Software Development (student). Course: Computer Programming, Level 4, 12th year. Experience: Software Development Intern at Sysdev, June to July 2026. Project: SkillPath, my Apps for Good project. Stack: Python, SQL, TypeScript, Next.js, React. Databases: SQL Server, PostgreSQL (Supabase), SQLite. Languages: Portuguese (native), English B1, Spanish B1. Honors: Excellence Board in 10th and 11th year. Status: open to internships and junior roles.">

## About me

I'm Lucas Gabriel, in the 12th year of the vocational Computer Programming course (level 4 of the Portuguese Qualifications Framework) at Agrupamento de Escolas da Gafanha da Nazaré, near Aveiro. I made the school's Excellence Board in both 10th and 11th year as the top student in my class.

In June and July 2026 I did my work placement (FCT) at **Sysdev**. I built a Python and SQL Server desktop tool that checks whether MyTeam, BackOffice MSS and the Sage 50 ERP hold the same orders and sales, and I'm now extending it as my final-year project (PAP). On the web side I build with Next.js, TypeScript and Supabase; **SkillPath**, my Apps for Good project, is the largest of those.

I'm looking for an **internship or junior role** in software development, databases or systems.

What I work with day to day:

- Desktop tools in Python and PySide6 (Qt), packaged as Windows executables with PyInstaller
- Web applications in Next.js, React and TypeScript
- SQL on SQL Server, PostgreSQL and SQLite, from cross-source reconciliation queries to Row Level Security policies and server-side functions
- Windows services, ODBC and business software such as Sage 50, MyTeam and BackOffice MSS
- Git, Docker, automated tests with Playwright and Vitest, and AI-assisted development with Claude Code

## Selected projects

<p>
<a href="mailto:lucas.gb318@gmail.com?subject=MyTeam%20x%20ERP%20Validation%20Kit"><img src="assets/project-kit.svg" width="49%" alt="MyTeam × ERP Validation Kit. Python and PySide6 desktop app built during the Sysdev work placement. Reconciles orders and sales across four data sources in SQL Server, validates the salesperson mapping between MSS and Sage 50, runs environment checks and exports to Excel. Private repository."></a>
<a href="mailto:lucas.gb318@gmail.com?subject=SkillPath"><img src="assets/project-skillpath.svg" width="49%" alt="SkillPath, career guidance platform and Apps for Good project, in development with Claude Code. Next.js, React, TypeScript and Supabase. Vocational test, career challenges, portfolio and XP. Private repository."></a>
</p>

### MyTeam × ERP Validation Kit

*Work placement at Sysdev, June to July 2026. Continued as my final-year project (PAP).*

A desktop application in Python and PySide6 (Qt) that validates the integration between MyTeam, BackOffice MSS and the Sage 50 ERP.

- Reconciles order and sales documents across four data sources with SQL Server queries (pyodbc) and reports every discrepancy by month, salesperson and document.
- Validates the salesperson mapping between MSS and Sage 50.
- Checks the environment before each run: Windows services, the WebAPI, the SQL Server connection and the MSS settings.
- Exports results to Excel, stores credentials in Windows Credential Manager and ships as a single .exe built with PyInstaller.

I also installed and configured the test environment (SQL Server, MyTeam, MSS and Sage 50), then tested the tool against real data and fixed the defects it turned up.

### SkillPath: career guidance platform

*My Apps for Good project. In development since 2026.*

A web platform that helps young people explore careers and plan their education. Users take a vocational test, try hands-on career challenges, build a skills portfolio and progress through an XP system.

- Frontend: Next.js (App Router) and React in TypeScript, styled with CSS Modules on a design-token system.
- Backend and data: PostgreSQL on Supabase with authentication, Row Level Security policies and versioned SQL migrations. XP is granted only by server-side SQL functions, so the client cannot alter scores.
- Testing and delivery: end-to-end tests with Playwright, including runs against a local Supabase stack in Docker, unit tests with Vitest, and a demo build deployed on Vercel.
- Workflow: developed with Claude Code (Anthropic) as an AI pair programmer. I set the requirements and the architecture, review the generated code and validate each change with the automated test suite.

<sub>🔒 Both repositories are private. <a href="mailto:lucas.gb318@gmail.com?subject=Project%20details">Email me for a code walkthrough or a live demo ↗</a></sub>

## Technical skills

<img src="assets/skills.svg" width="100%" alt="Languages: Python, SQL, TypeScript, JavaScript, C, C++, C#, HTML, CSS. Frameworks: PySide6 (Qt), Tkinter, Next.js, React, Tailwind CSS. Databases: SQL Server, PostgreSQL (Supabase), SQLite. Tools: Git, GitHub, Docker, VS Code, PyInstaller, Playwright, Vitest, Vercel, Netlify. Systems: Windows services, ODBC, Sage 50, MyTeam, BackOffice MSS. AI: Claude Code, AI-assisted development, prompt engineering, LLM APIs, JSON Schema, MCP.">

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,cpp,c,cs,ts,js,html,css,react,nextjs,tailwind,qt&amp;theme=dark" height="40" alt="Python, C++, C, C#, TypeScript, JavaScript, HTML, CSS, React, Next.js, Tailwind CSS and Qt"><br>
  <img src="https://skillicons.dev/icons?i=postgres,supabase,sqlite,git,github,docker,vscode,vercel,netlify&amp;theme=dark" height="40" alt="PostgreSQL, Supabase, SQLite, Git, GitHub, Docker, VS Code, Vercel and Netlify">
</p>

## GitHub activity

Public repositories, contribution history and language breakdown.

<details>
<summary><strong>View GitHub statistics and contribution activity</strong></summary>

<br>

<a href="https://github.com/lucaszz7?tab=repositories">
  <img src="assets/generated/stats.svg" width="410" alt="GitHub stats: public repository, star, commit, pull request and issue counts, with the update date on the card.">
</a>
<a href="https://github.com/lucaszz7?tab=overview">
  <img src="assets/generated/streak.svg" width="410" alt="Current and longest contribution streak within the displayed GitHub calendar window.">
</a>

### Languages & activity

<img src="assets/generated/languages.svg" width="440" alt="Language distribution by code bytes in owned public non-fork repositories.">

<picture>
  <source media="(max-width: 600px)" srcset="assets/generated/activity-mobile.svg">
  <img src="assets/generated/activity.svg" width="100%" alt="Daily contributions for the latest 90 days available in the public GitHub calendar.">
</picture>

### Repository milestones

<img src="assets/generated/trophies.svg" width="440" alt="Automatically checked repository milestones, not professional awards or developer rankings.">

### Contribution calendar

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/generated/activity.svg">
  <img src="assets/generated/snake.svg" width="100%" alt="Animated snake tracing the real GitHub contribution calendar for lucaszz7.">
</picture>

<sub>Most of my work is in private repositories, so these public numbers show only part of it. Cards are regenerated daily from GitHub's public APIs and carry their own date. Commits count owned public non-fork repositories over the last 365 days. Language share measures code volume, not proficiency, and milestones are automated checks rather than awards.</sub>

</details>

## Contact

I'm open to internships and junior roles. Email is the quickest way to reach me, and I'm glad to walk you through either project.

<p>
  <a href="mailto:lucas.gb318@gmail.com"><img src="https://img.shields.io/badge/EMAIL-030703?style=for-the-badge&amp;logo=gmail&amp;logoColor=00FF66" alt="Email Lucas Gabriel"></a>
  <a href="https://github.com/lucaszz7"><img src="https://img.shields.io/badge/GITHUB-030703?style=for-the-badge&amp;logo=github&amp;logoColor=00FF66" alt="GitHub: lucaszz7"></a>
  <a href="https://www.instagram.com/lucaszz7/"><img src="https://img.shields.io/badge/INSTAGRAM-030703?style=for-the-badge&amp;logo=instagram&amp;logoColor=00FF66" alt="Instagram: lucaszz7"></a>
</p>

**Email:** [lucas.gb318@gmail.com](mailto:lucas.gb318@gmail.com)<br>
**Discord:** `vulgoelice`<br>
**Location:** Aveiro, Portugal<br>
**Languages:** Portuguese (native), English (B1), Spanish (B1)

<img src="assets/footer.svg" width="100%" alt="lucas@github: echo Thanks for stopping by. Reach me at lucas.gb318@gmail.com">
