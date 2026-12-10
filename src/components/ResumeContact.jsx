import { Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeContact({ root }) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel">
          <div>
            <h2 id="contact-title">Contact</h2>
            <p>Get in touch about architecture roles, applied AI projects, or enterprise modernization.</p>
          </div>
          <div className="contact-actions">
            <div className="actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
              <a className="button button-outline" id="resume" href={`${root}${profile.resumePath}`} download>
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
            </div>
            <div className="social-links"><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
