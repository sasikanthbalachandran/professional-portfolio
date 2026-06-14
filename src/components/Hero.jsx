import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Download, MapPin, Sparkles } from 'lucide-react';
import {
  coreSkills,
  experienceHighlights,
  profile,
  projects,
  recruiterReasons,
  socialLinks,
} from '../data/profile';

const featuredProjects = projects.slice(0, 3);

function itemAnimation(index = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.45, delay: index * 0.04 },
  };
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 pt-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="absolute inset-0 -z-10 bg-page-pattern opacity-90 dark:opacity-30" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_16%_14%,rgba(37,99,235,0.14),transparent_30%),radial-gradient(circle_at_90%_6%,rgba(14,165,233,0.12),transparent_28%)] dark:bg-[radial-gradient(circle_at_16%_14%,rgba(37,99,235,0.2),transparent_30%),radial-gradient(circle_at_90%_6%,rgba(14,165,233,0.16),transparent_28%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 py-10 lg:grid-cols-[minmax(240px,340px)_1fr] lg:items-center lg:py-14">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto w-full max-w-[310px] lg:mx-0"
          >
            <div className="relative rounded-full bg-white p-2 shadow-soft ring-1 ring-blue-100 dark:bg-slate-900 dark:ring-slate-700">
              <img
                src={profile.avatarPath}
                alt="Sasikanth Balachandran"
                className="aspect-square w-full rounded-full object-cover object-[50%_24%]"
              />
            </div>
            <div className="mt-6 border-l-4 border-blue-700 pl-4">
              <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                Available for opportunities
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{profile.availability}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700 shadow-sm dark:border-blue-400/30 dark:bg-slate-900 dark:text-blue-200">
              <MapPin size={14} />
              {profile.location}
            </div>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.04] text-slate-950 sm:text-5xl xl:text-6xl dark:text-white">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-4xl text-xl font-extrabold text-blue-700 sm:text-2xl dark:text-blue-300">
              {profile.role}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.headline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                <ArrowRight size={18} />
                View projects
              </a>
              <a
                href={profile.resumePath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-md border border-blue-200 bg-white px-5 py-3 text-sm font-extrabold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-50 dark:border-blue-400/30 dark:bg-slate-900 dark:text-blue-200 dark:hover:bg-blue-400/10"
              >
                <Download size={18} />
                Download resume
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-300"
                >
                  <Icon size={17} />
                  {label}
                </a>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {profile.highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  {...itemAnimation(index)}
                  className="rounded-xl border border-slate-200 bg-white/90 p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-slate-200 py-7 dark:border-slate-800">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-extrabold text-slate-950 dark:text-white">Core skills</h2>
            <span className="hidden text-sm font-bold text-slate-500 sm:block dark:text-slate-400">
              Architecture + delivery + applied AI
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {coreSkills.map(({ label, icon: Icon }, index) => (
              <motion.div
                key={label}
                {...itemAnimation(index)}
                className="flex h-full min-h-14 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-700 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              >
                <Icon className="shrink-0 text-blue-700 dark:text-blue-300" size={18} />
                {label}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 py-8 dark:border-slate-800">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">Featured projects</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                Selected work with measurable business, platform, and operational outcomes.
              </p>
            </div>
            <a href="#projects" className="text-sm font-extrabold text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200">
              View full project portfolio
            </a>
          </div>

          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-3">
            {featuredProjects.map(({ title, summary, icon: Icon, impact }, index) => (
              <motion.a
                key={title}
                href="#projects"
                {...itemAnimation(index)}
                className="group flex h-full min-h-[300px] flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-400/60"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                    <Icon size={27} />
                  </span>
                  <h3 className="font-display text-lg font-extrabold leading-7 text-slate-950 dark:text-white">{title}</h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">{summary}</p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {impact.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-display text-base font-extrabold text-slate-950 dark:text-white">{metric.value}</p>
                      <p className="mt-1 text-[10px] font-semibold leading-4 text-slate-500 dark:text-slate-400">{metric.label}</p>
                    </div>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-extrabold text-blue-700 group-hover:gap-2 dark:text-blue-300">
                  View details
                  <ArrowRight size={15} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="grid gap-6 border-t border-slate-200 py-8 xl:grid-cols-[0.95fr_1.05fr] dark:border-slate-800">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-blue-700 text-white">
                <Sparkles size={18} />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  Recruiter-ready fit
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Clear signals for roles that need both architecture judgment and hands-on delivery.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {recruiterReasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  {...itemAnimation(index)}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-700 text-white">
                      <BadgeCheck size={16} />
                    </span>
                    <h3 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">{reason.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{reason.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">Experience highlights</h2>
            <div className="relative mt-5 grid items-stretch gap-4 lg:grid-cols-3 xl:grid-cols-1">
              {experienceHighlights.map(({ title, summary, icon: Icon }, index) => (
                <motion.div
                  key={title}
                  {...itemAnimation(index)}
                  className="grid h-full min-h-36 grid-cols-[44px_1fr] gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-blue-700 text-white shadow-soft">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-extrabold leading-6 text-slate-950 dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{summary}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
