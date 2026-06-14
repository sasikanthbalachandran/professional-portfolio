import { motion } from 'framer-motion';
import { Section } from './Section';
import { profile, sectionCopy } from '../data/profile';

export function About() {
  return (
    <Section
      id="about"
      eyebrow={sectionCopy.about.eyebrow}
      title={sectionCopy.about.title}
      intro={sectionCopy.about.intro}
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-lg leading-9 text-slate-700 dark:text-slate-300">{profile.summary}</p>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">{profile.operatingModel}</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {profile.focusAreas.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                <Icon size={21} />
              </span>
              <p className="font-semibold text-slate-800 dark:text-slate-100">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
