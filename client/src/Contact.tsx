import { useState, type FormEvent } from 'react';
import { sendContactMessage } from './lib/api';
import { profile } from './lib/data';
import { Reveal } from './ui';

export default function Contact() {
  const [status, setStatus] = useState({ busy: false, text: '' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ busy: true, text: '' });
    try {
      await sendContactMessage({
        name: f.name,
        email: f.email,
        message: `Subject: ${f.subject}\n\n${f.message}`,
        website: f.website,
      });
      form.reset();
      setStatus({ busy: false, text: 'Thank you. I will get back to you soon.' });
    } catch (err) {
      const why = err instanceof Error ? err.message : 'Something went wrong.';
      setStatus({ busy: false, text: `${why} You can email me at ${profile.email}.` });
    }
  }

  return (
    <section id="contact" className="dark section">
      <Reveal><h2 className="title">Contact me</h2></Reveal>
      <div className="contact">
        <Reveal className="contact-info">
          <div><h3>Location</h3><p>{profile.location}</p></div>
          <div><h3>Email me</h3><p><a href={`mailto:${profile.email}`}>{profile.email}</a></p></div>
          <div><h3>Call</h3><p><a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a></p></div>
          <div>
            <h3>Socials</h3>
            <p className="socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <form onSubmit={onSubmit}>
            <label>Full name<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
            <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
            <label className="wide">Subject<input name="subject" required maxLength={120} /></label>
            <label className="wide">Your message<textarea name="message" rows={4} required minLength={10} maxLength={1800} /></label>
            {/* Honeypot: the server rejects a non-empty value. */}
            <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden />
            <button className="btn wide" disabled={status.busy}>{status.busy ? 'Sending…' : 'Send me a message'}</button>
            <p className="wide" role="status">{status.text}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
