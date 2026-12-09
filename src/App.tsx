'use client';

import { useEffect, useRef, useState } from 'react';

type Mode = { label: string; title: string; body: string; tools: string[] };

const engineeringModes: Mode[] = [
  {
    label: 'Architecture',
    title: 'Design dependable systems.',
    body: 'I design application architecture, data models, APIs, identity and authorization, and cloud infrastructure. I make the decisions that keep a product dependable as it grows.',
    tools: ['Node.js', 'PostgreSQL', 'Prisma', 'OAuth 2.0', 'Auth0', 'AWS', 'GCP'],
  },
  {
    label: 'Product development',
    title: 'Build useful products.',
    body: 'I build responsive interfaces and backend services, improve performance, add analytics, and take products from early concepts to production.',
    tools: ['TypeScript', 'React', 'Angular', 'TanStack', 'Ionic', 'Vite', 'Storybook'],
  },
  {
    label: 'Team enablement',
    title: 'Help teams work effectively.',
    body: 'I write clear documentation, give thoughtful code reviews, translate technical decisions for clients, mentor teammates, and shape roadmaps. I’ve also built a structured AI-assisted workflow into my process — using Claude models through the Cursor IDE, working in scoped Ask/Plan sessions with custom rules files, and shipping in small, test-covered increments rather than large speculative changes.',
    tools: ['System thinking', 'Mentoring', 'Documentation', 'AI workflows', 'Product sense'],
  },
];

// Placeholder copy: replace every [bracketed] string before publishing.
const dataModes: Mode[] = [
  {
    label: 'Ask',
    title: 'Start with the business question.',
    body: 'I work directly with founders, clients, product managers, and researchers to pin down what they need to know and which decision it feeds. At Cloudburst, I set baseline KPIs for a telehealth and home healthcare client and closed the gaps in their data collection so those numbers could be trusted.',
    tools: ['Requirements', 'Stakeholder interviews', 'Healthcare'],
  },
  {
    label: 'Query',
    title: 'Get the data right',
    body: ' I write and optimize SQL across PostgreSQL, SQL Server, MySQL, and BigQuery. At ITM TwentyFirst, my T-SQL queries and stored procedures over high-volume life insurance data powered analysis pages that internal teams used to find the highest-value products for clients. At Joyuus, I designed event tracking for an NIH-funded clinical study and corrected a session defect without deleting the original records, so every change stayed auditable.',
    tools: ['SQL', 'BigQuery', 'PostgreSQL', 'Amplitude', 'Pendo', 'Data cleaning'],
  },
  {
    label: 'Show',
    title: 'Make the answer clear.',
    body: ' I build dashboards and reports that put the important number first, use honest charts, and explain what changed in plain language. At Cloudburst, I was the in-house database expert responsible for data reporting on a long-term healthcare client, and built funnel analytics that showed where users dropped out of signup and health-history intake',
    tools: ['Dashboards', 'Looker Studio', 'Highcharts', 'Funnel analysis', 'Data storytelling'],
  },
];

function TabbedSection({ id, eyebrow, heading, intro, modes, tabsLabel }: {
  id: string;
  eyebrow: string;
  heading: React.ReactNode;
  intro: string;
  modes: Mode[];
  tabsLabel: string;
}) {
  const [mode, setMode] = useState(0);

  const handleModeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextMode = index;

    if (event.key === 'ArrowRight') nextMode = (index + 1) % modes.length;
    else if (event.key === 'ArrowLeft') nextMode = (index - 1 + modes.length) % modes.length;
    else if (event.key === 'Home') nextMode = 0;
    else if (event.key === 'End') nextMode = modes.length - 1;
    else return;

    event.preventDefault();
    setMode(nextMode);
    document.getElementById(`${id}-tab-${nextMode}`)?.focus();
  };

  return (
    <section className="approach section-pad" id={id}>
      <div className="approach-intro">
        <p className="eyebrow light">{eyebrow}</p>
        <h2>{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="mode-panel">
        <div className="mode-tabs" role="tablist" aria-label={tabsLabel}>
          {modes.map((item, index) => (
            <button
              id={`${id}-tab-${index}`}
              key={index}
              className={index === mode ? 'active' : ''}
              type="button"
              role="tab"
              aria-selected={index === mode}
              aria-controls={`${id}-tabpanel`}
              tabIndex={index === mode ? 0 : -1}
              onClick={() => setMode(index)}
              onKeyDown={(event) => handleModeKeyDown(event, index)}
            >
              <span>0{index + 1}</span>{item.label}
            </button>
          ))}
        </div>
        <div id={`${id}-tabpanel`} className="mode-content" role="tabpanel" aria-labelledby={`${id}-tab-${mode}`} tabIndex={0} key={mode}>
          <h3>{modes[mode].title}</h3><p>{modes[mode].body}</p>
          <div className="tool-cloud">{modes[mode].tools.map((tool, index) => <span key={index}>{tool}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

const recommendations = [
  {
    quote: 'She was the in-house database expert and responsible for data reporting on a long-term healthcare client. Her technical expertise and dedication to delivering high-quality work made her a valuable asset to our team.',
    name: 'Sonja Q. Leaf',
    role: 'Direct manager · Cloudburst',
  },
  {
    quote: 'Lisa’s code is performant, well-thought out and solves issues before they come up. From SQL to React, Lisa is a true full-stack engineer, able to dive deeply into any part of an application stack and make a meaningful contribution.',
    name: 'Finn Manning',
    role: 'Engineering colleague · Cloudburst',
  },
  {
    quote: 'Lisa consistently brought curiosity and valuable insights to her work, demonstrating her creativity and commitment to the project’s success. Her contributions supported our transition from proof of concept to a test-ready MVP.',
    name: 'Lisa Marceau',
    role: 'Founder & CEO · Joyuus',
  },
  {
    quote: 'True crossover is rare. Lisa is a bona fide dual-citizen of the design and technical worlds. Coupled to a solutions-oriented spirit and emotional intelligence that’s off-the-charts, she’s a formidable ally.',
    name: 'Chad Calease',
    role: 'Creative-technical collaborator',
  },
];

const toolbox = [
  {
    category: 'Languages',
    tools: ['TypeScript', 'JavaScript', 'SQL', 'T-SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    tools: ['React', 'Angular', 'AngularJS', 'Next.js', 'TanStack Query', 'Zustand', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Kendo UI', 'shadcn/ui'],
  },
  {
    category: 'Backend & APIs',
    tools: ['Node.js', 'Express.js', 'NestJS'],
  },
  {
    category: 'Databases & ORMs',
    tools: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'SQLite', 'Cloud Firestore', 'BigQuery', 'Prisma', 'TypeORM'],
  },
  {
    category: 'Cloud & Hosting',
    tools: ['AWS', 'GCP', 'Google App Engine', 'Firebase', 'Supabase', 'Heroku'],
  },
  {
    category: 'Mobile',
    tools: ['Ionic', 'Capacitor', 'Cordova', 'Xcode'],
  },
  {
    category: 'Identity & Auth',
    tools: ['OAuth 2.0', 'OIDC', 'Auth0', 'Passport.js', 'SSO'],
  },
  {
    category: 'Testing & Monitoring',
    tools: ['Playwright', 'Jest', 'Mocha', 'Jasmine', 'Sentry'],
  },
  {
    category: 'Analytics & Reporting',
    tools: ['Amplitude', 'Pendo', 'PostHog', 'BigQuery', 'Looker Studio (Google Data Studio)', 'Highcharts'],
  },
  {
    category: 'Integrations & Content',
    tools: ['SendGrid', 'Contentful', 'Google Maps API', 'AWS Polly'],
  },
  {
    category: 'Developer Tools',
    tools: ['Git', 'GitHub', 'Bitbucket', 'Postman', 'Docker', 'GitHub Actions', 'npm', 'Yarn', 'Vite', 'Storybook'],
  },
  {
    category: 'AI Tools',
    tools: ['Cursor', 'Claude', 'ChatGPT', 'Codex'],
  },
];

export default function Home() {
  const [quote, setQuote] = useState(0);
  const [openExperience, setOpenExperience] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  // Collapsed experience panels are only hidden once JavaScript is running, so the
  // pre-rendered page (and visitors without JavaScript) keeps every panel readable.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const closeMenuOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };

    desktop.addEventListener('change', closeMenuOnDesktop);
    return () => desktop.removeEventListener('change', closeMenuOnDesktop);
  }, []);

  const toggleExperience = (index: number) => {
    setOpenExperience((current) => current === index ? null : index);
  };

  return (
    <>
      <a className="skip-link" href="#intro">Skip to content</a>
      <header className="hero" id="top">
        <nav
          className="site-nav"
          aria-label="Primary navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && mobileMenuOpen) {
              setMobileMenuOpen(false);
              mobileMenuButtonRef.current?.focus();
            }
          }}
        >
          <a className="wordmark" href="#top" aria-label="LM. Lisa Mabley, back to top">LM<span>.</span></a>
          <div className="nav-links"><a href="#work">Experience</a><a href="#approach">Engineering</a><a href="#data">Data</a><a href="#background">Background</a><a href="#values">Values</a><a href="#voices">Recommendations</a><a href="#mentoring">Mentoring</a></div>
          <button
            ref={mobileMenuButtonRef}
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            Menu <span aria-hidden="true">{mobileMenuOpen ? '−' : '+'}</span>
          </button>
          <div id="mobile-navigation" className={`mobile-nav-panel ${mobileMenuOpen ? 'is-open' : ''}`} hidden={!mobileMenuOpen}>
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>Experience</a>
            <a href="#approach" onClick={() => setMobileMenuOpen(false)}>Engineering</a>
            <a href="#data" onClick={() => setMobileMenuOpen(false)}>Data</a>
            <a href="#background" onClick={() => setMobileMenuOpen(false)}>Background</a>
            <a href="#values" onClick={() => setMobileMenuOpen(false)}>Values</a>
            <a href="#voices" onClick={() => setMobileMenuOpen(false)}>Recommendations</a>
            <a href="#mentoring" onClick={() => setMobileMenuOpen(false)}>Mentoring</a>
          </div>
          <a className="nav-cta" href="mailto:lisamabley@pm.me">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <p className="hero-stack"><span className="sr-only">Primary stack: </span>TypeScript <span aria-hidden="true">·</span> React <span aria-hidden="true">·</span> Node.js <span aria-hidden="true">·</span> SQL <span aria-hidden="true">·</span> BigQuery</p>

        <div className="hero-grid" id="intro" tabIndex={-1}>
          <div className="hero-kicker"><span className="status-dot" aria-hidden="true" />Minneapolis · Open to meaningful work</div>
          <h1 className="hero-title">The engineer <em>small teams</em> bet on early.</h1>
          <div className="hero-bottom">
            <p className="hero-intro">I&apos;m <strong>Lisa Mabley</strong>, a full-stack software engineer and data analyst with a decade of experience—twice the first engineering hire at an early-stage team. I build dependable products for work that matters, and I turn the data they generate into answers people can act on.</p>
          </div>
        </div>
      </header>

      <main id="main">
      <section className="proof" id="proof" aria-label="Career highlights">
        <article><strong>10</strong><span>years building software</span></article>
        <article><strong>44K+</strong><span>users supported at scale</span></article>
        <article><strong>4 mo.</strong><span>from prototype to clinical MVP</span></article>
        <article className="proof-statement"><p>From first line of code to the systems that help teams thrive.</p></article>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-heading">
          <p className="eyebrow">Experience / 01</p>
          <h2>Experience across <em>complex industries.</em></h2>
          <p>Healthcare, hospitality, financial services, and regulatory compliance — each with real constraints and people counting on the outcome.</p>
        </div>

        <div className="timeline">
          <article className={`job ${openExperience === 0 ? 'is-open' : ''}`}>
            <h3 className="job-heading"><button className="job-summary" id="experience-trigger-0" type="button" aria-expanded={openExperience === 0} aria-controls="experience-panel-0" onClick={() => toggleExperience(0)}><span className="job-year">2025—26</span><span className="job-title">Senior Software Engineer II</span><span className="job-company">Kipsu</span><span className="expand" aria-hidden="true">+</span></button></h3>
            <div className="job-body" id="experience-panel-0" role="region" aria-labelledby="experience-trigger-0" hidden={hydrated && openExperience !== 0}><div className="job-body-inner"><p>Advanced a flagship SaaS rebuild with front-end architecture and React/TypeScript implementation. Co-developed a custom OAuth 2.0/OIDC service for tenant-specific claims and legacy integration, while helping raise engineering-wide code review standards.</p><ul><li>TypeScript</li><li>React</li><li>Node.js</li><li>MySQL</li><li>OAuth / OIDC</li><li>AWS</li></ul></div></div>
          </article>
          <article className={`job ${openExperience === 1 ? 'is-open' : ''}`}>
            <h3 className="job-heading"><button className="job-summary" id="experience-trigger-1" type="button" aria-expanded={openExperience === 1} aria-controls="experience-panel-1" onClick={() => toggleExperience(1)}><span className="job-year">2023—25</span><span className="job-title">Founding Engineer</span><span className="job-company">Joyuus</span><span className="expand" aria-hidden="true">+</span></button></h3>
            <div className="job-body" id="experience-panel-1" role="region" aria-labelledby="experience-trigger-1" hidden={hydrated && openExperience !== 1}><div className="job-body-inner"><p>As the sole engineering employee at an NIH-funded digital-health startup addressing postpartum health disparities, turned a no-code prototype into a test-ready MVP in four months. Led architecture, cloud deployments, security, product priorities, analytics, and contractor onboarding for the clinical study.</p><ul><li>TypeScript</li><li>React</li><li>PostgreSQL</li><li>Prisma</li><li>Auth0 / CASL</li><li>AWS</li></ul></div></div>
          </article>
          <article className={`job ${openExperience === 2 ? 'is-open' : ''}`}>
            <h3 className="job-heading"><button className="job-summary" id="experience-trigger-2" type="button" aria-expanded={openExperience === 2} aria-controls="experience-panel-2" onClick={() => toggleExperience(2)}><span className="job-year">2018—23</span><span className="job-title">Senior Full-Stack Developer</span><span className="job-company">Cloudburst</span><span className="expand" aria-hidden="true">+</span></button></h3>
            <div className="job-body" id="experience-panel-2" role="region" aria-labelledby="experience-trigger-2" hidden={hydrated && openExperience !== 2}><div className="job-body-inner"><p>Built products across a wide client portfolio at Cloudburst, a public benefit corporation focused on underestimated communities. Scaled a compliance platform from 2,000 to 44,000+ users, created HIPAA-conscious analytics and scheduling tools, and shipped mobile experiences used across senior-living properties nationwide.</p><ul><li>TypeScript</li><li>Angular / React</li><li>Node.js</li><li>PostgreSQL</li><li>Ionic</li><li>GCP / AWS</li></ul></div></div>
          </article>
          <article className={`job ${openExperience === 3 ? 'is-open' : ''}`}>
            <h3 className="job-heading"><button className="job-summary" id="experience-trigger-3" type="button" aria-expanded={openExperience === 3} aria-controls="experience-panel-3" onClick={() => toggleExperience(3)}><span className="job-year">2016—18</span><span className="job-title">Full-Stack Software Engineer</span><span className="job-company">ITM TwentyFirst</span><span className="expand" aria-hidden="true">+</span></button></h3>
            <div className="job-body" id="experience-panel-3" role="region" aria-labelledby="experience-trigger-3" hidden={hydrated && openExperience !== 3}><div className="job-body-inner"><p>Built an Angular self-service application and REST API, optimized high-volume financial queries, and created a Node.js tool that produced realistic development data without exposing HIPAA-protected information.</p><ul><li>Angular</li><li>Node.js</li><li>SQL Server</li><li>T-SQL</li><li>JavaScript</li><li>REST APIs</li></ul></div></div>
          </article>
        </div>
      </section>

      <TabbedSection
        id="approach"
        eyebrow="Engineering / 02"
        heading={<>How I <em>build.</em></>}
        intro="I work across architecture, product development, and team enablement so technical decisions, product priorities, and day-to-day delivery stay connected."
        modes={engineeringModes}
        tabsLabel="How Lisa builds software"
      />

      <TabbedSection
        id="data"
        eyebrow="Data / 03"
        heading={<>Clear answers from <em>complicated data.</em></>}
        intro="I've written SQL for ten years inside the products that generate the data, from financial reporting to clinical study analytics and KPI dashboards for healthcare clients. I turn business questions into queries, and query results into dashboards and plain-language answers that people can act on."
        modes={dataModes}
        tabsLabel="How Lisa works with data"
      />

      <section className="throughline section-pad" id="background">
        <div className="portrait-frame">
          <img src="./headshot.png" alt="Lisa Mabley portrait" />
          <p>Engineer<br />Analyst<br />Designer</p>
        </div>
        <div className="throughline-copy">
          <p className="eyebrow">Background / 04</p>
          <h2>How my <em>design background</em> shapes my work.</h2>
          <p className="lede">My earlier career in design and production taught me to make complex information clear, understand users, and collaborate across disciplines.</p>
          <p>I bring those same skills to software and data work—whether I'm designing an interface, building a dashboard that makes the answer obvious, documenting a system, or helping a team work through a hard problem.</p>
          <div className="principles"><span>Ask good questions early</span><span>Stay calm under pressure</span><span>Treat documentation as part of the product</span><span>Build mentoring into team practice</span></div>
        </div>
      </section>

      <section className="values section-pad" id="values" aria-labelledby="values-heading">
        <div className="values-heading">
          <p className="eyebrow">Values / 05</p>
          <h2 id="values-heading">What I <em>care about.</em></h2>
        </div>
        <div className="values-grid">
          <div className="values-statement">
            <p>Every decision starts with <em>why a product should exist</em> and who it serves.</p>
          </div>
          <ol className="values-principles" role="list">
            <li>
              <span className="values-number" aria-hidden="true">01</span>
              <div>
                <h3>Build useful products for real people</h3>
                <p>I&apos;m drawn to work with a clear purpose: addressing postpartum health disparities at Joyuus and expanding opportunities for underestimated communities at Cloudburst.</p>
              </div>
            </li>
            <li>
              <span className="values-number" aria-hidden="true">02</span>
              <div>
                <h3>Treat technical rigor as a form of respect</h3>
                <p>I treat security, privacy, accessibility, and reliability as responsibilities to users — from HIPAA-safe development data to WCAG-compliant interfaces.</p>
              </div>
            </li>
            <li>
              <span className="values-number" aria-hidden="true">03</span>
              <div>
                <h3>Leave products and teams stronger</h3>
                <p>I value teams where people can ask questions and admit uncertainty. Through documentation, thoughtful reviews, and mentoring, I help others solve problems independently and leave systems easier to maintain.</p>
              </div>
            </li>
          </ol>
          <aside className="values-civic" aria-labelledby="values-civic-heading">
            <h3 id="values-civic-heading">Community and civic work</h3>
            <p>I helped build Civic Voice, a hackathon-winning app for finding and contacting elected representatives, and served on a statewide coordinating committee for a progressive political organization.</p>
          </aside>
        </div>
      </section>

      <section className="voices section-pad" id="voices">
        <div className="voices-head"><div><p className="eyebrow light">Recommendations / 06</p><h2><em>Trusted by</em> colleagues and managers.</h2></div><div className="quote-controls"><button type="button" aria-controls="recommendation-content" onClick={() => setQuote((quote - 1 + recommendations.length) % recommendations.length)} aria-label="Previous recommendation">←</button><span>{String(quote + 1).padStart(2, '0')} / {String(recommendations.length).padStart(2, '0')}</span><button type="button" aria-controls="recommendation-content" onClick={() => setQuote((quote + 1) % recommendations.length)} aria-label="Next recommendation">→</button></div></div>
        <figure id="recommendation-content" className="quote-card" aria-live="polite" aria-atomic="true"><blockquote>“{recommendations[quote].quote}”</blockquote><figcaption><strong>{recommendations[quote].name}</strong><span>{recommendations[quote].role}</span></figcaption></figure>
      </section>

      <section className="community section-pad" id="mentoring">
        <p className="eyebrow">Mentoring / 07</p>
        <div className="community-grid"><h2>Teaching and <em>mentorship.</em></h2><div><p>More than 25 years of mentoring across classrooms, hackathons, community programs, and engineering teams.</p><ul><li><span aria-hidden="true">01</span>Prime Digital Academy teaching assistant</li><li><span aria-hidden="true">02</span>Hack the Gap competitor → winner → mentor</li><li><span aria-hidden="true">03</span>Technical mentoring and support for children, teens, and women</li><li><span aria-hidden="true">04</span>Documentation and onboarding wherever needed</li></ul></div></div>
      </section>

      <div className="closing-chapter">
        <section className="toolbox" id="toolbox" aria-labelledby="toolbox-heading">
          <div className="toolbox-heading">
            <h2 id="toolbox-heading">Toolbox</h2>
            <p>Languages, frameworks, platforms, and tools I&apos;ve worked with across full-stack product development and data analysis.</p>
          </div>
          <div className="toolbox-grid">
            {toolbox.map((group) => (
              <div className="toolbox-group" key={group.category}>
                <h3>{group.category}</h3>
                <ul className="toolbox-list">
                  {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
      </main>

      <footer className="site-footer" id="contact" aria-labelledby="contact-heading">
        <div className="site-footer-inner">
          <div className="contact-heading">
            <div>
              <h2 id="contact-heading">Let&apos;s make something <em>useful.</em></h2>
              <p className="contact-subhead">Looking for a senior software engineer who joins early, builds what lasts, and can explain the numbers?</p>
            </div>
          </div>
          <a className="big-contact" href="mailto:lisamabley@pm.me">Start a conversation <span aria-hidden="true">↗</span></a>
          <div className="footer-links"><span>Lisa Mabley · Minneapolis, MN</span><div><a href="https://github.com/LisaMabley" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a><a href="https://linkedin.com/in/lisamabley" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a><a href="mailto:lisamabley@pm.me">Email <span aria-hidden="true">↗</span></a></div></div>
        </div>
      </footer>
    </>
  );
}

