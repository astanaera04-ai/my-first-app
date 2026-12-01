import { RiskDemo } from "./risk-demo";
import { featured, profile, projects, skills } from "./data";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a href="#top" className="topbar-name">
          {profile.name}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1 className="hero-name">
              <span>Bek</span>
              <span>Urazbek</span>
            </h1>
            <p className="hero-role">
              {profile.role}, {profile.location}
            </p>
            <p className="hero-intro">{profile.intro}</p>
            <p className="hero-looking">{profile.lookingFor}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="btn btn-ghost" href={profile.github}>
                See my GitHub
              </a>
            </div>
          </div>
          <RiskDemo />
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <h2 id="projects-title" className="section-title">
            Projects
          </h2>

          <article className="featured">
            <div>
              <h3 className="featured-title">{featured.title}</h3>
              <p className="featured-summary">{featured.summary}</p>
              <Stack items={featured.stack} />
            </div>
            <div>
              <ul className="featured-details">
                {featured.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <a className="text-link" href={featured.code}>
                Read the code on GitHub
              </a>
            </div>
          </article>

          <ul className="project-list">
            {projects.map((p) => (
              <li key={p.title} className="project">
                <h3 className="project-title">
                  <a href={p.code}>{p.title}</a>
                </h3>
                <div>
                  <p className="project-summary">{p.summary}</p>
                  <Stack items={p.stack} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">
            Skills
          </h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="skills-group">{s.group}</h3>
                <ul className="skills-list">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact-title">
            Let&apos;s talk about your team
          </h2>
          <p className="contact-text">
            Write to me about an internship, a junior role or a project you need help with.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>
          Built with Next.js and Tailwind CSS. <a href={`${profile.github}/my-first-app`}>Source code</a>
        </p>
      </footer>
    </>
  );
}
