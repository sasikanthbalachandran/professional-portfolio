import { motion } from 'framer-motion';
import { sectionCopy, skills } from '../data/profile';
import { Section } from './Section';

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow={sectionCopy.skills.eyebrow}
      title={sectionCopy.skills.title}
      intro={sectionCopy.skills.intro}
      className="bg-white dark:bg-slate-950"
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map(({ category, icon: Icon, items }, index) => (
          <motion.article
            key={category}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-400/60"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-blue-700 text-white">
                <Icon size={19} />
              </span>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
