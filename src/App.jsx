import './App.css'

const projects = [
  {
    index: '01',
    name: 'MDT-DMR',
    type: 'CURRENT PROJECT',
    description:
      'A digital twin for modular programmable matter, built to make distributed systems easier to observe and understand.',
    tech: ['VisibleSim', 'Programmable matter', 'Debug tracing'],
    featured: true,
    x: 2,
    y: 10,
    nLine: 4,
    nRow: 4,
  },
  {
    index: '02',
    name: 'Pluto',
    type: 'KEYBOARD DESIGN',
    description: 'A compact custom keyboard, from ergonomic layout to firmware and finished build.',
    tech: ['Ergogen', 'ZMK', 'KiCad', '3D printing'],
    x: 6,
    y: 10,
    nLine: 4,
    nRow: 4,
  },
  {
    index: '03',
    name: 'Sagittarius',
    type: 'AI TOOLING',
    description:
      'A local-first assistant experiment exploring practical interfaces for open language models.',
    tech: ['Ollama', 'Vue 3'],
    x: 2,
    y: 14,
    nLine: 4,
    nRow: 4,
  },
  {
    index: '04',
    name: 'SpotCLI',
    type: 'COMMAND LINE',
    description: 'A small command-line client connecting a terminal workflow to the Spotify API.',
    tech: ['C', 'libcurl', 'Spotify API'],
    x: 6,
    y: 14,
    nLine: 4,
    nRow: 4,
  },
]

const experience = [
  {
    date: 'INTERNSHIP',
    name: 'Euphron',
    detail: 'Web application development',
    tech: 'Quasar · Vue 3 · MySQL',
    x: 5,
    y: 22,
  },
  {
    date: 'INTERNSHIP',
    name: 'ANI & Low-Tech',
    detail: 'Exploring AI, VR, 3D and support',
    tech: 'AI · VR · 3D · Help desk',
    x: 5,
    y: 23,
  },
  {
    date: '2023 — 2026',
    name: 'University',
    detail: 'Computer science studies',
    tech: 'FRANCE',
    x: 5,
    y: 24,
  },
]

const skills = [
  {
    label: 'SOFTWARE',
    items: [
      {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      },
      {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'Node.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      },
      {
        name: 'PHP',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      },
    ],
    x: 5,
    y: 27,
  },
  {
    label: 'SYSTEMS',
    items: [
      {
        name: 'Linux',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      },
      {
        name: 'Bash',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg',
      },
      {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      },
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'Kubernetes',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
      },
    ],
    x: 8,
    y: 27,
  },
  {
    label: 'IOT & EMBEDDED',
    items: [
      {
        name: 'C++',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
      },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      },
      { name: 'Qt', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/qt/qt-original.svg' },
    ],
    x: 5,
    y: 29,
  },
  {
    label: 'MOBILE & WEB',
    items: [
      {
        name: 'Kotlin',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',
      },
      {
        name: 'Swift',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg',
      },
      {
        name: 'React Native',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      },
      {
        name: 'Quasar',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/quasar/quasar-original.svg',
      },
    ],
    x: 8,
    y: 29,
  },
]

/** A page module placed on the shared grid. x/y are 1-based grid lines. */
function GridModule({ x, y, nRow, nLine, as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={`grid-module ${className}`}
      style={{ '--x': x, '--y': y, '--w': nLine, '--h': nRow }}
      {...props}
    >
      {children}
    </Tag>
  )
}

function Arrow({ diagonal = false }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? '↗' : '→'}
    </span>
  )
}

function App() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <GridModule x={1} y={1} nRow={1} nLine={2} as="a" id="top" className="wordmark" href="#top">
          <span className="signal" />
          GR
        </GridModule>
        <nav aria-label="Main navigation">
          <GridModule x={6} y={1} nRow={1} nLine={1} as="a" href="#work">
            WORK
          </GridModule>
          <GridModule x={7} y={1} nRow={1} nLine={1} as="a" href="#about">
            ABOUT
          </GridModule>
          <GridModule x={8} y={1} nRow={1} nLine={1} as="a" href="#skills">
            SKILLS
          </GridModule>
          <GridModule x={9} y={1} nRow={1} nLine={1} as="a" href="#contact">
            CONTACT
          </GridModule>
        </nav>
        <GridModule x={10} y={1} nRow={1} nLine={1} as="a" className="nav-cta" href="#contact">
          LET’S TALK <Arrow />
        </GridModule>
      </header>

      <section className="hero">
        <GridModule x={2} y={2} nRow={4} nLine={6} className="hero-title">
          <p className="eyebrow">PORTFOLIO / DEVELOPER / FRANCE</p>
          <h1>
            Gaël
            <br />
            Röthlin<span className="period">.</span>
          </h1>
          <p className="hero-note">
            I build thoughtful software
            <br />
            for the physical and digital world.
          </p>
        </GridModule>
        <GridModule x={8} y={2} nRow={4} nLine={3} className="hero-side">
          <span className="eyebrow">CURRENTLY EXPLORING</span>
          <div className="hero-project-title">MDT—DMR</div>
          <p>Digital twins and modular programmable matter.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work">
            <Arrow />
          </a>
        </GridModule>
        <GridModule x={2} y={6} nRow={1} nLine={8} className="hero-bottom">
          <span>BASED IN MONTBÉLIARD, FRANCE</span>
          <span>
            SCROLL TO EXPLORE <b>↓</b>
          </span>
        </GridModule>
      </section>

      <section className="section-block">
        <GridModule x={2} y={8} nRow={2} nLine={8} id="work" className="section-heading">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2>
            Things I’ve
            <br />
            made<span className="period">.</span>
          </h2>
          <p className="section-intro">
            A mix of experiments, tools and projects shaped by curiosity.
          </p>
        </GridModule>
        {projects.map((project) => (
          <GridModule
            key={project.name}
            x={project.x}
            y={project.y}
            nRow={project.nRow}
            nLine={project.nLine}
            as="article"
            className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
          >
            <div className="project-meta">
              <span>{project.index} / 04</span>
              <span>{project.type}</span>
            </div>
            <div className="project-mark" aria-hidden="true">
              {project.name === 'MDT-DMR' ? '◫' : project.name.slice(0, 1)}
            </div>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="tag-list">
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="text-link" href="#contact">
              PROJECT DETAILS <Arrow diagonal />
            </a>
          </GridModule>
        ))}
      </section>

      <section className="about-section">
        <GridModule x={2} y={19} nRow={3} nLine={5} id="about" className="about-title">
          <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
          <h2>
            Curious by
            <br />
            default.
          </h2>
        </GridModule>
        <GridModule x={7} y={19} nRow={3} nLine={3} className="about-copy">
          <p className="large-copy">
            I’m a developer and student who likes understanding how things work, then making them
            work better.
          </p>
          <p>
            From web interfaces to low-level tools, I enjoy moving between disciplines and making
            useful things with people.
          </p>
        </GridModule>
        <GridModule x={2} y={22} nRow={3} nLine={3} className="experience-title">
          <p className="eyebrow">FIELD NOTES</p>
          <h3>
            Experience
            <br />& education
          </h3>
        </GridModule>
        {experience.map((item) => (
          <GridModule
            key={item.name}
            x={item.x}
            y={item.y}
            nRow={1}
            nLine={5}
            as="article"
            className="experience-item"
          >
            <span className="eyebrow">{item.date}</span>
            <div>
              <h4>{item.name}</h4>
              <p>{item.detail}</p>
            </div>
            <span className="experience-tech">{item.tech}</span>
          </GridModule>
        ))}
      </section>

      <section className="skills-section">
        <GridModule x={2} y={27} nRow={4} nLine={3} id="skills" className="skills-heading">
          <p className="eyebrow">03 / TOOLBOX</p>
          <h2>
            Useful
            <br />
            curiosity.
          </h2>
          <p>Tools I reach for, and keep learning.</p>
        </GridModule>
        {skills.map((group, i) => (
          <GridModule
            key={group.label}
            x={group.x}
            y={group.y}
            nRow={2}
            nLine={3}
            as="article"
            className="skill-card"
          >
            <span className="skill-number">0{i + 1}</span>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>
                  <img
                    src={item.icon}
                    alt={item.name}
                    width="18"
                    height="18"
                    className="skill-item__icon"
                  />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </GridModule>
        ))}
      </section>

      <section className="contact-section">
        <GridModule x={2} y={33} nRow={3} nLine={5} id="contact" className="contact-main">
          <p className="eyebrow">04 / YOUR TURN</p>
          <h2>
            Have a good
            <br />
            one in mind?
          </h2>
          <a
            className="contact-link"
            href="https://github.com/moonlight58"
            target="_blank"
            rel="noreferrer"
          >
            LET’S CONNECT <Arrow diagonal />
          </a>
        </GridModule>
        <GridModule x={7} y={33} nRow={3} nLine={3} className="contact-side">
          <p>Open to interesting projects, collaborations and conversations.</p>
          <a href="https://github.com/moonlight58" target="_blank" rel="noreferrer">
            GITHUB <Arrow diagonal />
          </a>
          <a href="https://www.instagram.com/osiris._25" target="_blank" rel="noreferrer">
            INSTAGRAM <Arrow diagonal />
          </a>
        </GridModule>
      </section>

      <footer className="footer">
        <GridModule x={1} y={37} nRow={1} nLine={2} as="a" className="wordmark" href="#top">
          <span className="signal" />
          GR
        </GridModule>
        <GridModule x={3} y={37} nRow={1} nLine={3} as="span">
          DESIGNED ON A GRID. BUILT WITH CURIOSITY.
        </GridModule>
        <GridModule x={6} y={37} nRow={1} nLine={2} as="a" href="#top">
          BACK TO TOP ↑
        </GridModule>
        <GridModule x={8} y={37} nRow={1} nLine={3} as="span">
          © 2026 GAËL RÖTHLIN
        </GridModule>
      </footer>
    </main>
  )
}

export default App
