import { Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeContact({ root }) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container editorial-grid">
        <h2 id="contact-title">Let’s connect.</h2>
        <div className="prose">
          <p>I welcome conversations about enterprise architecture, applied AI and technology modernization, including opportunities to build intelligent enterprise platforms.</p>
          <div className="actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
            <a className="button button-outline" id="resume" href={`${root}${profile.resumePath}`} download>
              <Download size={17} aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="social-links"><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
        </div>
      </div>
    </section>
  );
}
