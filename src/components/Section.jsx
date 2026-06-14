import { motion } from 'framer-motion';

export function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-16 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || intro) && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="mb-10 max-w-3xl"
          >
            {eyebrow && (
              <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
                {title}
              </h2>
            )}
            {intro && <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{intro}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
