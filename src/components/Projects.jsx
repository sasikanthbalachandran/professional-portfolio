import { motion } from 'framer-motion';
import { projects, sectionCopy } from '../data/profile';
import { Section } from './Section';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow={sectionCopy.projects.eyebrow}
      title={sectionCopy.projects.title}
      intro={sectionCopy.projects.intro}
      className="bg-slate-100/80 dark:bg-slate-900/40"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map(({ title, subtitle, period, icon: Icon, summary, impact, tags }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex min-h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-400/60"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                <Icon size={23} />
              </span>
              <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {period}
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">{title}</h3>
            <p className="mt-1 font-bold text-blue-700 dark:text-blue-300">{subtitle}</p>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{summary}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {impact.map((metric) => (
                <div key={metric.label} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
                  <p className="font-display text-2xl font-bold text-slate-950 dark:text-white">{metric.value}</p>
                  <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
