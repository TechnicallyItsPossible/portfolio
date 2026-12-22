import { useEffect, useState } from 'react';
import { Activity, ArrowDown, ArrowUpRight, Asterisk, ChevronRight } from 'lucide-react';

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'toolbox', label: 'Skills' },
];

const experience = [
  {
    date: 'FEB 2026 — NOW',
    role: 'Software Engineer',
    company: 'Infosys',
    location: 'Noida, India',
    clients: ['HSBC'],
    summary: 'Working on a global talent mobility and relocation platform: employee journeys, business workflows, and decisions that span borders.',
    code: '01',
  },
  {
    date: 'OCT 2021 — JAN 2026',
    role: 'Software Engineer · UI Lead',
    company: 'Accenture',
    location: 'Gurugram, India',
    clients: ['IHG Hotels & Resorts', 'Signet Jewelers'],
    summary: 'Led interface work across hospitality and e-commerce products, including an accessibility-focused rebuild that cut page load time by about 60%.',
    code: '02',
  },
];

const projects = [
  {
    number: '01',
    client: 'THE INDEX',
    title: 'A knowledge index and public archive',
    category: 'PERSONAL PROJECT · CONCEPT',
    description: 'A decentralised knowledge-publishing and archival platform: a place to publish useful work and keep it available without one company owning the shelf.',
    detail: 'The Index is the publishing and archival idea. BlindVault is envisioned as one possible storage layer for it, keeping the two projects distinct while letting them work together.',
    stack: [],
    art: 'index',
    outcome: 'Knowledge publishing · Archival · User-controlled access',
    featured: true,
  },
  {
    number: '02',
    client: 'BLINDVAULT',
    title: 'Your data. Your keys. Your control.',
    category: 'STORAGE LAYER · PROPOSED ARCHITECTURE',
    description: 'A privacy-first storage concept that encrypts files on the user’s device, splits them into shards, then distributes those shards across independent nodes.',
    detail: 'The design keeps encryption keys with the user and uses a distributed network for storage. Blockchain is proposed for coordination and permissions; files themselves stay off-chain. BlindVault could provide storage for The Index.',
    stack: ['React', 'TypeScript', 'Node.js / Rust', 'AES-256', 'Shamir Secret Sharing', 'Reed-Solomon', 'IPFS', 'libp2p', 'Filecoin', 'Arweave', 'Solidity', 'Ethereum / Polygon'],
    stackLabel: 'PROPOSED STACK',
    art: 'vault',
    outcome: 'Local encryption · Distributed shards · Keys stay with the user',
  },
  {
    number: '03',
    client: 'THE SYSTEM',
    title: 'A progression app for real life',
    category: 'PERSONAL PROJECT · IN PROGRESS',
    description: 'I’m building a personal progression app that turns everyday effort into a trackable game: log an activity, earn XP, and see where you’re growing.',
    detail: 'Seven attributes, a separate player level, daily and weekly quests, achievements, and a progression history. Built because I wanted a better way to keep score on the stuff that matters to me.',
    stack: ['React', 'TypeScript', 'Vite', 'SCSS', 'Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Docker'],
    art: 'system',
    outcome: 'Seven attributes · One player level · Progress you can see',
  },
  {
    number: '04',
    client: 'HSBC',
    title: 'Global Talent Mobility & Relocation',
    category: 'INFOSYS · ENTERPRISE PLATFORM',
    description: 'A global platform for employee moves across countries, from relocation workflows to the decisions that help people find their next place.',
    detail: 'Built reusable UI, backend services, and end-to-end workflows. Integrated an AI-assisted chatbot for business queries and cross-country migration recommendations, alongside single sign-on and access controls.',
    stack: ['React.js', 'Java', 'Spring Boot', 'Hibernate', 'JPA', 'SQL', 'Node.js', 'REST APIs', 'AI / LLM'],
    art: 'mobility',
    outcome: 'Employee mobility · Relocation · Decision support',
  },
  {
    number: '05',
    client: 'IHG HOTELS & RESORTS',
    title: 'Booking Management System',
    category: 'ACCENTURE · HOSPITALITY',
    description: 'Booking software for a global hotel group, with guest-facing flows backed by the business logic and services behind each reservation.',
    detail: 'Worked across the interface, backend functionality, and integrations for a modular enterprise booking application.',
    stack: ['Angular', 'TypeScript', 'JavaScript', 'Java', 'Spring Boot', 'Hibernate', 'JPA', 'Node.js', 'Express.js'],
    art: 'booking',
    outcome: 'Hospitality · Reservations · Enterprise workflows',
  },
  {
    number: '06',
    client: 'SIGNET JEWELERS',
    title: 'Enterprise E-commerce',
    category: 'ACCENTURE · COMMERCE',
    description: 'A large retail platform brought forward from a legacy storefront, with a faster and more accessible shopping experience.',
    detail: 'Modernized legacy applications, reducing code duplication by about 30%. Responsive interface and performance work reduced page load time by about 60%; accessibility work followed ADA and WCAG practices.',
    stack: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'LESS', 'Bootstrap', 'jQuery', 'JSP', 'SAP Hybris', 'REST APIs'],
    art: 'commerce',
    outcome: '≈30% less code duplication · ≈60% faster page loads',
  },
];

const skillGroups = [
  { title: 'FRONT END', items: ['Angular', 'React.js', 'TypeScript', 'JavaScript', 'Next.js', 'Redux', 'Kendo UI', 'Tailwind CSS', 'Sass', 'Bootstrap', 'HTML5', 'CSS3'] },
  { title: 'BACK END & DATA', items: ['Java', 'Node.js', 'Express.js', 'Spring Boot', 'Spring MVC', 'Hibernate', 'JPA', 'REST APIs', 'SQL', 'MongoDB', 'PostgreSQL'] },
  { title: 'DELIVERY & PRACTICE', items: ['Git', 'Bitbucket', 'Jenkins', 'CI/CD', 'Linux', 'SonarQube', 'WCAG', 'SSO', 'Authentication', 'Authorization', 'AI / LLM integration'] },
];

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function ProjectArt({ type }) {
  if (type === 'index') {
    return (
      <div className="project-art art-index" aria-hidden="true">
        <span className="index-art-label">PUBLIC KNOWLEDGE / ARCHIVE</span>
        <div className="index-art-pages"><span>01</span><span>02</span><span>03</span></div>
        <div className="index-art-title">THE<br />INDEX</div>
        <span className="index-art-mark">↗</span>
        <span className="index-art-foot">PUBLISH / PRESERVE / PASS IT ON</span>
      </div>
    );
  }
  if (type === 'vault') {
    return (
      <div className="project-art art-vault" aria-hidden="true">
        <span className="vault-art-label">NO SINGLE NODE HOLDS IT ALL</span>
        <div className="vault-hub"><span>KEYS<br />STAY<br />HERE</span></div>
        <div className="vault-shard shard-one">01</div><div className="vault-shard shard-two">02</div><div className="vault-shard shard-three">03</div><div className="vault-shard shard-four">04</div>
        <div className="vault-lines" />
        <span className="vault-art-foot">ENCRYPT / SPLIT / DISTRIBUTE</span>
      </div>
    );
  }
  if (type === 'system') {
    return (
      <div className="project-art art-system" aria-hidden="true">
        <div className="art-window">
          <div className="art-window-head"><span>PLAYER STATUS</span><span>LEVEL 01</span></div>
          {['STRENGTH', 'VITALITY', 'CAREER', 'DISCIPLINE'].map((label, i) => <div className={`art-meter meter-${i}`} key={label}><span>{label}</span><i><b /></i></div>)}
          <div className="art-window-foot"><span>ACTIVITY LOGGED</span><span>+ XP</span></div>
        </div>
        <Asterisk className="art-orbit" strokeWidth={1} />
      </div>
    );
  }
  if (type === 'mobility') {
    return (
      <div className="project-art art-mobility" aria-hidden="true">
        <span className="art-coordinate">EMPLOYEE JOURNEY / 02</span>
        <div className="route-map"><span className="route-origin">A</span><i /><i /><i /><span className="route-destination">B</span></div>
        <div className="route-caption"><span>HOME</span><span>NEW CITY</span></div>
        <div className="route-orbit">MOVE<br />FORWARD</div>
      </div>
    );
  }
  if (type === 'booking') {
    return (
      <div className="project-art art-booking" aria-hidden="true">
        <div className="booking-sheet"><div className="booking-sheet-top"><span>RESERVATION</span><Activity size={15} /></div><div className="booking-dates"><span>ARRIVE<strong>12</strong><small>MON</small></span><ChevronRight size={17} /><span>LEAVE<strong>15</strong><small>THU</small></span></div><div className="booking-room">ROOM 01 <span>CONFIRMED</span></div></div>
        <span className="booking-ring" />
      </div>
    );
  }
  return (
    <div className="project-art art-commerce" aria-hidden="true">
      <span className="commerce-label">SIGNET / DIGITAL</span>
      <div className="commerce-gem"><span /></div>
      <div className="commerce-layout"><i /><i /><i /></div>
      <span className="commerce-caption">a better way to browse</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.featured ? ' project-featured' : ''}`}>
      <div className="project-index">{project.number}</div>
      <ProjectArt type={project.art} />
      <div className="project-copy">
        <div className="project-category">{project.category}</div>
        <h3>{project.client}</h3>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <details className="project-details"><summary>More on the work <ArrowUpRight size={13} /></summary><p>{project.detail}</p></details>
        <div className="project-outcome">{project.outcome}</div>
        {project.stack.length > 0 && <><div className="project-stack-label">{project.stackLabel || 'BUILT WITH'}</div><div className="project-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div></>}
      </div>
    </article>
  );
}

function App() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Raaj Chaudhary, top"><span>Raaj Chaudhary</span></a>
        <div className="masthead-note"><span className="live-dot" /> NOIDA, INDIA <span className="masthead-divider">/</span> SOFTWARE ENGINEER</div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span>001</span> INTRODUCTION <i /></div>
            <h1 id="hero-title">Software<br /><span>Engineer <em>&</em></span><br />Developer<span className="hero-period">.</span></h1>
            <p className="hero-intro">Hey, I’m Raaj. I build products for work; on my own time, I’m exploring personal progress, public knowledge, and who gets to control their data.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">See what I’ve built <ArrowDown size={16} /></a><a className="text-link" href="mailto:raajanandchaudhary@protonmail.com">Email me <ArrowUpRight size={15} /></a></div>
            <div className="hero-proof"><span>NOW</span> Infosys <i /> <span>BEFORE</span> Accenture</div>
          </div>
          <div className="hero-side">
            <div className="hero-console">
              <div className="console-head"><span><i /> PERSONAL PROJECT / 001</span><span>CONCEPT</span></div>
              <div className="console-main"><span className="console-label">A PLACE FOR KNOWLEDGE</span><strong>THE<br />INDEX</strong><span className="console-subtitle">Publish it. Keep it. Pass it on.</span></div>
              <div className="console-grid"><span><b>01</b> PUBLISH</span><span><b>02</b> ARCHIVE</span><span><b>03</b> SHARE</span></div>
              <a href="#projects" className="console-link">SEE PROJECT FILES <ArrowUpRight size={14} /></a>
              <Asterisk className="console-sigil" strokeWidth={.75} />
            </div>
            <div className="hero-side-caption"><span>BLINDVAULT / PROPOSED STORAGE LAYER</span><span>01 / 06</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <div className="content-layout">
          <aside className="side-index" aria-label="Portfolio sections">
            <span className="index-heading">INDEX / 04</span>
            <nav>{navigation.map((item, index) => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined}><span>{String(index + 1).padStart(2, '0')}</span>{item.label}<i /></a>)}</nav>
            <div className="side-note"><span>STATUS</span><p>At work: building for other people.<br />After work: testing my own systems.</p></div>
          </aside>

          <div className="sections-column">
            <section className="content-section about-section" id="about">
              <SectionLabel number="01">ABOUT</SectionLabel>
              <div className="about-grid">
                <div className="about-headline"><span className="about-index">A BIT ABOUT ME / 2026</span><h2>Most days,<br />I build for<br /><em>someone else.</em></h2><span className="about-stamp">Raaj<br />IN / OUT</span></div>
                <div className="about-body">
                  <p className="lead">A global relocation. A hotel booking. A jewelry order. I’ve worked on the software behind all three.</p>
                  <p>I’m a Software Engineer at Infosys, currently working on a global mobility platform for HSBC. Before that, I spent four years at Accenture on products for IHG Hotels & Resorts and Signet Jewelers.</p>
                  <p>My own projects are different: <strong>THE SYSTEM</strong> tracks personal progress; <strong>THE INDEX</strong> is a knowledge-publishing and archive concept; <strong>BlindVault</strong> is a proposed privacy-first storage layer for it.</p>
                  <div className="about-signoff"><span>RAAJ ANAND CHAUDHARY</span><i /> <span>NOIDA, IN</span></div>
                </div>
              </div>
              <div className="about-facts"><div><strong>05<span>+</span></strong><span>YEARS IN THE WORK</span></div><div><strong>03</strong><span>CLIENT PRODUCTS</span></div><div className="about-fact-line">THREE PERSONAL PROJECTS / TWO CONNECTED <span>↗</span></div></div>
            </section>

            <section className="content-section experience-section" id="experience">
              <SectionLabel number="02">EXPERIENCE / CLIENTS</SectionLabel>
              <div className="section-heading-row"><h2>Where I’ve been.<br /><em>Who I built for.</em></h2><span className="heading-aside">2 TEAMS<br />3 CLIENTS</span></div>
              <div className="experience-list">{experience.map((item) => <article className="experience-card" key={item.company}>
                <div className="experience-card-top"><span className="experience-num">{item.code}</span><span>{item.date}</span><span className="experience-location">{item.location}</span></div>
                <div className="experience-company-row"><h3>{item.company}</h3><span>{item.role}</span></div>
                <p>{item.summary}</p>
                <div className="experience-clients"><span>CLIENTS /</span>{item.clients.map((client) => <strong key={client}>{client}</strong>)}</div>
              </article>)}</div>
            </section>

            <section className="content-section projects-section" id="projects">
              <SectionLabel number="03">PROJECT FILES</SectionLabel>
              <div className="section-heading-row"><h2>Things I’ve<br /><em>put into the world.</em></h2><span className="heading-aside">03 PERSONAL<br />03 CLIENT PROJECTS</span></div>
              <p className="section-intro">One personal app, two connected ideas about owning your progress and data, and three client products.</p>
              <div className="project-list">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
            </section>

            <section className="content-section toolbox-section" id="toolbox">
              <SectionLabel number="04">SKILLS / TOOLBOX</SectionLabel>
              <div className="section-heading-row"><h2>The stuff<br /><em>I reach for.</em></h2><span className="heading-aside">LEARNED ON<br />REAL PROJECTS</span></div>
              <div className="skills-layout">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-group-num">0{index + 1} / {group.title}</span><div className="skill-cloud">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
              <div className="credentials-grid"><div><span>EDUCATION</span><strong>B.Tech · Computer Science & Engineering</strong><small>Invertis University, 2017–2021</small></div><div><span>CERTIFICATIONS</span><strong>MongoDB SI Associate</strong><strong>MongoDB SI Architecture</strong></div></div>
            </section>

            <section className="contact-card" id="contact"><div className="contact-mark">LAST FILE / 04</div><h2>That’s me.<br /><em>Get in touch.</em></h2><p>For a role, a project, or just to compare notes.</p><a className="button button-primary" href="mailto:raajanandchaudhary@protonmail.com">raajanandchaudhary@protonmail.com <ArrowUpRight size={16} /></a><a className="contact-link" href="https://linkedin.com/in/technicalityispossible" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></section>
          </div>
        </div>
      </main>

      <footer className="footer"><span>Raaj / 2026</span><span>BUILT BY RAAJ ANAND CHAUDHARY</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
