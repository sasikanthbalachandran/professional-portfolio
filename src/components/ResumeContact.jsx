import { Download, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeContact({ root }) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel content-panel">
          <div>
            <h2 id="contact-title">Contact</h2>
            <p>Get in touch about enterprise architecture, applied AI, platform modernization or technical collaborations.</p>
            <p className="contact-location"><MapPin size={15} aria-hidden="true" />{profile.location}</p>
          </div>
          <div className="contact-actions">
            <a className="contact-email text-link" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />{profile.email}</a>
            <div className="actions">
              <a className="button button-outline" id="resume" href={`${root}${profile.resumePath}`} download>
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
              <div className="social-links"><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
