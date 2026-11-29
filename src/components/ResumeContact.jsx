import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeContact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-panel">
        <div>
          <h2 id="contact-title">Contact</h2>
          <p>I am open to AI Solution Architect and Applied AI Architect roles in Coimbatore and remotely in India.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Email me</a>
            <a className="button button-outline" href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
            <a className="button button-outline" href={profile.github}><Github size={17} aria-hidden="true" /> GitHub</a>
          </div>
        </div>
        <a className="button button-outline" id="resume" href={profile.resumePath} download>
          <FileDown size={19} aria-hidden="true" /> Download resume PDF
        </a>
      </div>
    </section>
  );
}
