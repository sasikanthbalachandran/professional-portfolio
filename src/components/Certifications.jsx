import { Award, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { certifications, education, sectionCopy } from '../data/profile';
import { Section } from './Section';

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow={sectionCopy.certifications.eyebrow}
      title={sectionCopy.certifications.title}
      intro={sectionCopy.certifications.intro}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="grid gap-3">
          {certifications.map((certification, index) => (
            <motion.div
              key={certification}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                <Award size={19} />
              </span>
              <p className="font-semibold text-slate-800 dark:text-slate-100">{certification}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-soft dark:border-slate-800"
        >
          <GraduationCap className="text-blue-300" size={30} />
          <h3 className="mt-5 font-display text-2xl font-bold">{education.degree}</h3>
          <p className="mt-4 text-slate-300">{education.school}</p>
          <p className="mt-2 font-semibold text-sky-200">
            {education.year} | {education.result}
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
