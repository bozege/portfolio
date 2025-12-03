import React, { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={`app app-${theme}`}>
      <header className="hero">
        <div className="hero-left">
          <h1 className="hero-title">Ege Boz</h1>
          <p className="hero-subtitle">
            AI-Native Software Engineer · Full-Stack &amp; Solutions Engineering
          </p>

          <div className="hero-contact">
            <a href="tel:+905433884476">+90 543 388 44 76</a>
            <a href="mailto:bozege16@gmail.com">bozege16@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/ege-boz-943104141"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <p className="hero-location">Istanbul, Turkey</p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="/EgeBoz_CV.pdf"
              download="EgeBoz_CV.pdf"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light mode" : "🌙 Dark mode"}
        </button>
      </header>

      <main className="content">
        {/* SUMMARY */}
        <section className="card">
          <h2>Summary</h2>
          <p>
            AI-native software engineer with a strong full-stack and solutions
            engineering background, focused on turning real-world requirements
            into robust systems, integrations, and automation workflows. I’m
            comfortable working across the stack – from React and Angular
            frontends to Node.js and Python backends, APIs, and databases –
            while using LLMs and AI tools (GitHub Copilot, Cursor, Claude Code,
            ChatGPT, v0, Vapi, Retell, OpenAI) as a core part of my daily
            development process to explore ideas faster, debug more efficiently,
            and keep code maintainable.
          </p>
          <p>
            My experience includes building and orchestrating AI-driven
            conversational and automation platforms at PanGen AI, designing and
            maintaining custom integrations and PoCs for a large-scale HR SaaS
            product at Kolay IK, providing high-level technical support and
            vendor coordination for a crypto exchange, and earlier full-stack
            work on Angular/Node-based admin panels. In these roles I’ve worked
            closely with product, sales, operations, and external stakeholders
            to understand their needs, shape technical solutions, and support
            them after launch.
          </p>
          <p>
            I care about clean architecture, clear communication, and learning
            quickly from feedback – both from users and from production
            systems. I’m especially motivated by roles where I can combine
            hands-on engineering, AI-powered development, and integrations work
            with cross-functional collaboration, and where I can take ownership
            from problem definition through delivery and iteration.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="card">
          <h2>Experience</h2>

          <ExperienceItem
            company="PanGen AI"
            location="Istanbul, Turkey"
            role="Lead AI Systems Engineer"
            dates="September 2025 – Present"
            bullets={[
              "Lead the design, development, and deployment of AI-driven conversational and automation platforms, from agent orchestration to backend integrations and observability.",
              "Prompt, evaluate, and optimize AI voice and chat agents to ensure natural, contextually accurate, and business-aligned responses.",
              "Architect and integrate scalable backend services and APIs, connecting internal tools and external systems for seamless automation workflows.",
              "Define engineering and prompting standards, implement CI/CD pipelines, and establish monitoring frameworks for reliability, latency, and cost.",
              "Collaborate with leadership, product, and operations to align technical strategy with product goals and user experience.",
            ]}
          />

          <ExperienceItem
            company="CoinTR"
            location="Istanbul, Turkey"
            role="Technical Support Engineer"
            dates="March 2025 – July 2025"
            bullets={[
              "Provided high-level technical support on account, transaction, and platform issues, working closely with internal teams and external partners.",
              "Investigated and resolved API-related problems, coordinating with backend and product teams when deeper changes were required.",
              "Evaluated third-party tools and services for compatibility with internal systems and security standards.",
              "Acted as a technical liaison between the company and external vendors, helping to coordinate integrations and platform improvements.",
            ]}
          />

          <ExperienceItem
            company="Kolay IK"
            location="Istanbul, Turkey"
            role="Software Solutions Engineer"
            dates="October 2022 – September 2024"
            bullets={[
              "Designed, implemented, and maintained custom integrations and PoCs on top of Kolay IK’s HR SaaS platform.",
              "Collaborated with Sales and Customer Success teams to gather requirements and translate them into technical designs and implementation plans.",
              "Handled API modification requests and debugging tasks, working with backend teams to deliver reliable solutions.",
              "Provided technical guidance and support to clients integrating with Kolay IK APIs, contributing to customer satisfaction and retention.",
            ]}
          />

          <ExperienceItem
            company="Kolay IK"
            location="Istanbul, Turkey"
            role="Solutions Engineer Intern"
            dates="July 2022 – September 2022"
            bullets={[
              "Supported clients in using Kolay IK APIs for integrations and reporting.",
              "Assisted with importing and structuring financial and business data for internal and external stakeholders.",
            ]}
          />

          <ExperienceItem
            company="Webcrix"
            location="Adana, Turkey"
            role="Full-Stack Developer Intern"
            dates="February 2022 – April 2022"
            bullets={[
              "Developed an admin panel using Angular for the frontend and Node.js (with Next.js) on the backend.",
              "Implemented user authentication and used Firebase for storing and managing user data.",
            ]}
          />
        </section>

        {/* PROJECTS */}
        <section className="card">
          <h2>Projects</h2>

          <ProjectItem
            name="QR Menu App (Ongoing)"
            description="Contactless restaurant menu platform built with Flask, React, and Firebase."
            details={[
              "Uses AI-assisted workflows including tool-assisted debugging, LLM-driven scaffolding, and rapid prototyping.",
              "Focuses on scalable architecture decisions suitable for multi-restaurant use and real-world deployment.",
            ]}
          />

          <ProjectItem
            name="2D Action Shooter Game (Ongoing)"
            description="Brotato-inspired 2D top-down shooter in Unity, focusing on dynamic enemy waves and gameplay upgrades."
            details={[
              "Applies AI-native coding tools (Copilot, ChatGPT, Claude Code) for gameplay logic, refactoring, and iteration.",
              "Experiments with enemy behavior, wave design, and player progression to improve moment-to-moment gameplay.",
            ]}
          />
        </section>

        {/* SKILLS */}
        <section className="card">
          <h2>Technical Skills</h2>

          <div className="skills-grid">
            <SkillCategory
              title="AI Tools & LLMs"
              items={[
                "ChatGPT",
                "Claude Code",
                "GitHub Copilot",
                "Cursor IDE",
                "v0",
                "Vapi",
                "Retell",
                "OpenAI",
              ]}
            />
            <SkillCategory
              title="Languages"
              items={["Python", "JavaScript", "Java"]}
            />
            <SkillCategory
              title="Frameworks & Libraries"
              items={[
                "React.js",
                "Angular",
                "Node.js",
                "Flask",
                "Django",
                "Knex.js",
                "Pandas",
                "BeautifulSoup",
              ]}
            />
            <SkillCategory
              title="Databases"
              items={["PostgreSQL", "MongoDB", "Firebase"]}
            />
            <SkillCategory
              title="Auth & Security"
              items={["OAuth2", "JWT"]}
            />
            <SkillCategory
              title="DevOps & Deployment"
              items={["GitHub Actions", "Heroku", "Vercel", "Docker"]}
            />
            <SkillCategory
              title="Tools & Platforms"
              items={[
                "Git",
                "VSCode",
                "Jira",
                "Google Apps Script",
                "Make (Integromat)",
                "npm",
                "yarn",
              ]}
            />
            <SkillCategory
              title="API & Debugging"
              items={["REST APIs", "Postman", "Insomnia", "Sentry"]}
            />
            <SkillCategory
              title="Methodologies"
              items={["SDLC", "Agile", "Scrum", "BPMN"]}
            />
          </div>
        </section>

        {/* EDUCATION */}
        <section className="card">
          <h2>Education</h2>
          <EducationItem
            school="Cukurova University"
            location="Adana, Turkey"
            degree="Bachelor of Computer Engineering"
            dates="August 2020 – January 2023 (Graduated)"
          />
          <EducationItem
            school="Canakkale On Sekiz Mart University"
            location="Canakkale, Turkey"
            degree="Computer Engineering"
            dates="September 2019 – August 2020"
          />
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>Open to remote roles and relocation opportunities.</p>
        </footer>
      </main>
    </div>
  );
}

function ExperienceItem({ company, location, role, dates, bullets }) {
  return (
    <article className="experience-item">
      <div className="experience-header">
        <div>
          <h3>{role}</h3>
          <p className="muted">
            {company} • {location}
          </p>
        </div>
        <span className="muted experience-dates">{dates}</span>
      </div>
      <ul>
        {bullets.map((b, idx) => (
          <li key={idx}>{b}</li>
        ))}
      </ul>
    </article>
  );
}

function ProjectItem({ name, description, details, demoLink, repoLink }) {
  return (
    <article className="project-item">
      <h3>{name}</h3>
      <p className="muted">{description}</p>
      <ul>
        {details.map((d, idx) => (
          <li key={idx}>{d}</li>
        ))}
      </ul>
      <div className="project-links">
        {demoLink && (
          <a href={demoLink} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        )}
        {repoLink && (
          <a href={repoLink} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}

function SkillCategory({ title, items }) {
  return (
    <div className="skill-category">
      <h3>{title}</h3>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function EducationItem({ school, location, degree, dates }) {
  return (
    <article className="education-item">
      <h3>{school}</h3>
      <p className="muted">
        {degree} • {location}
      </p>
      <p className="muted">{dates}</p>
    </article>
  );
}

export default App;
