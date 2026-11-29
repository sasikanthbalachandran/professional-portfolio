import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeContact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-panel">
        <div>
          <p className="kicker">Contact</p>
          <h2 id="contact-title">Let’s talk about your AI work.</h2>
          <p>I’m open to AI Solution Architect and Applied AI Architect roles in Coimbatore and remotely in India.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Email me</a>
            <a className="button button-outline" href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
            <a className="button button-outline" href={profile.github}><Github size={17} aria-hidden="true" /> GitHub</a>
          </div>
        </div>
        <div className="contact-resume" id="resume">
          <FileDown size={27} aria-hidden="true" />
          <h3>Résumé</h3>
          <a href={profile.resumePath} download>Download the PDF</a>
        </div>
      </div>
    </section>
  );
}
