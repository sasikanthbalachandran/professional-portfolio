import { motion } from 'framer-motion';
import { experience, sectionCopy } from '../data/profile';
import { Section } from './Section';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow={sectionCopy.experience.eyebrow}
      title={sectionCopy.experience.title}
      intro={sectionCopy.experience.intro}
    >
      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-slate-200 md:block dark:bg-slate-800" />
        <div className="space-y-6">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.03 }}
              className="relative md:pl-12"
            >
              <span className="absolute left-[9px] top-7 hidden size-3 rounded-full bg-blue-600 ring-4 ring-white md:block dark:ring-slate-950" />
              <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">{item.role}</h3>
                    <p className="mt-1 font-bold text-blue-700 dark:text-blue-300">{item.company}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
                  </div>
                  <span className="w-fit rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-bold text-blue-800 dark:border-blue-300/20 dark:bg-blue-300/10 dark:text-blue-200">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-5 grid gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
