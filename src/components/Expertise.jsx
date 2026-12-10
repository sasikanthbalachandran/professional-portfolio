import { Blocks, Brain, Cloud, Network, ShieldCheck, Workflow } from 'lucide-react';
import { expertise } from '../data/expertise';
import { Section } from './Section';

const icons = { brain: Brain, cloud: Cloud, network: Network, shield: ShieldCheck, design: Blocks, delivery: Workflow };

export function Expertise() {
  return (
    <Section id="expertise" title="Architecture Expertise">
      <div className="expertise-grid">
        {expertise.map(({ title, icon, summary, capabilities }) => {
          const Icon = icons[icon];
          return (
            <article className="expertise-group" key={title}>
              <h3><Icon size={17} strokeWidth={1.7} aria-hidden="true" />{title}</h3>
              <p>{summary}</p>
              <p className="expertise-topics">{capabilities}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
