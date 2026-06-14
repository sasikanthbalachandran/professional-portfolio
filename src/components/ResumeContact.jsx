import { Download, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile, sectionCopy } from '../data/profile';
import { Section } from './Section';

export function ResumeContact() {
  return (
    <>
      <Section
        id="resume"
        eyebrow={sectionCopy.resume.eyebrow}
        title={sectionCopy.resume.title}
        intro={sectionCopy.resume.intro}
        className="bg-white dark:bg-slate-950"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Sasikanth Balachandran - Resume</h3>
              <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">{profile.resumeBlurb}</p>
            </div>
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              <Download size={18} />
              Download PDF
            </a>
          </div>
        </motion.div>
      </Section>

      <Section
        id="contact"
        eyebrow={sectionCopy.contact.eyebrow}
        title={sectionCopy.contact.title}
        intro={profile.contactIntro}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900" href={`mailto:${profile.email}`}>
            <Mail className="text-blue-700 dark:text-blue-300" />
            <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">Email</p>
            <p className="mt-1 break-words font-bold text-slate-900 dark:text-white">{profile.email}</p>
          </a>
          <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <Phone className="text-blue-700 dark:text-blue-300" />
            <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">Phone</p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white">{profile.phone}</p>
          </a>
          <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="text-blue-700 dark:text-blue-300" />
            <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">LinkedIn</p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white">linkedin.com/in/sasikanthbalachandran</p>
          </a>
        </div>
      </Section>
    </>
  );
}
