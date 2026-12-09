import portrait from './assets/lahari.png';
import { certificates, counters, highlights, marquee, profile, projects, services } from './lib/data';
import { Counter, Reveal } from './ui';
import Contact from './Contact';

export default function Home() {
  return (
    <>
      <section className="hero">
        <Reveal delay={0.2}><h1>{profile.name}</h1></Reveal>
        <div className="hero-row">
          <Reveal delay={0.2} className="hero-side">
            <p className="big">{projects.length}+ <span>Real projects</span></p>
            <p>Hands-on experience shipping AI, ML and web work.</p>
          </Reveal>
          <div className="hero-photo">
            <img src={portrait} alt={`Portrait of ${profile.name}`} />
          </div>
          <Reveal delay={0.4} className="hero-side">
            <p>Hi, I’m Lahari, an AI/ML engineer who builds agents and ML systems with tests around them.</p>
            <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
          </Reveal>
        </div>
      </section>

      <section className="dark companies">
        <h2>Companies I worked with</h2>
        <div className="scroller">
          <ul>
            {/* Listed twice so the loop is seamless. */}
            {[...marquee, ...marquee].map((name, i) => (
              <li key={i} aria-hidden={i >= marquee.length}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dark section about">
        <h2>About me</h2>
        <div>
          <Reveal delay={0.2}>
            <p className="lead">
              I’m Lahari, a B.Tech CSE (AI & ML) student and AI Developer Intern. I like systems where models do
              the proposing and plain code does the checking, and I care about the numbers behind a claim.
            </p>
          </Reveal>
          <Reveal delay={0.4} className="counters">
            {counters.map((c) => (
              <div key={c.label}><Counter value={c.value} suffix={c.suffix} /><span>{c.label}</span></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="dark section">
        <Reveal><h2 className="title">Services</h2></Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.2}>
              <article className="service">
                <i aria-hidden>↗</i>
                <b>0{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {highlights.some((h) => h.image) && (
        <section className="dark highlights">
          {highlights.filter((h) => h.image).map((h) => (
            <article key={h.title} className="tile" tabIndex={0}>
              <img className="art" src={h.image} alt="" />
              <span>{h.tag}</span>
              <h3>{h.title}</h3>
            </article>
          ))}
        </section>
      )}

      <section className="dark section">
        <Reveal><h2 className="title">Publications & certifications</h2></Reveal>
        <div className="certs">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.15}>
              <article className="cert">
                <p>{c.text}</p>
                <h3>{c.title}</h3>
                <span>{c.org}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="dark section">
        <Reveal><h2 className="title light">Projects</h2></Reveal>
        {projects.map((p) => {
          const url = p.live ?? p.link;
          return (
            <Reveal key={p.title}>
              <article className={`project${p.preview ? '' : ' no-img'}`}>
                {p.preview && (
                  <a className="project-img" href={url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
                    <img className="art" src={p.preview} alt={`${p.title} website preview`} loading="lazy" />
                    <span>{p.category}</span>
                  </a>
                )}
                <div>
                  <h4>{p.stack}</h4>
                  <h3><a href={url} target="_blank" rel="noreferrer">{p.title}</a></h3>
                  <p>{p.text}</p>
                  <div className="links">
                    {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live site →</a>}
                    <a className="btn" href={p.link} target="_blank" rel="noreferrer">GitHub →</a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <Contact />
    </>
  );
}
