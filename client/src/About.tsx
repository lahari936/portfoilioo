import { experience, skills } from './lib/data';
import { Reveal } from './ui';

export default function About() {
  return (
    <>
      <section className="page-hero"><h1>About me</h1></section>
      <section className="timeline">
        {experience.map((e, i) => (
          <Reveal key={e.org} delay={(i % 2) * 0.2}>
            <article>
              <span className="date">{e.date}</span>
              <h2>{e.title}</h2>
              <b>@ {e.org}</b>
              <p>{e.text}</p>
            </article>
          </Reveal>
        ))}
      </section>
      <section className="dark section">
        <Reveal><h2 className="title">Tech stack</h2></Reveal>
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal key={s} delay={(i % 4) * 0.1}><div className="skill">{s}</div></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
