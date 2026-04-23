import { motion } from 'motion/react';
import { Activity, ShieldAlert, FileText, Database } from 'lucide-react';

const modules = [
  {
    title: 'Neural Content Analysis',
    desc: 'Deep inspection of visual and textual ad content.',
    icon: Activity,
  },
  {
    title: 'Policy Guardrails',
    desc: 'Automated compliance enforcement for custom standards.',
    icon: ShieldAlert,
  },
  {
    title: 'Real-Time Enforcement',
    desc: 'Low-latency packet blocking at the network edge.',
    icon: FileText,
  },
  {
    title: 'Threat Intelligence',
    desc: 'Aggregated data from millions of verified endpoints.',
    icon: Database,
  },
];

export default function Modules() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors"
            >
              <m.icon className="w-5 h-5 text-primary-blue mb-4 opacity-70" />
              <h4 className="text-sm font-bold tracking-tight text-text-primary mb-2 uppercase tracking-[0.1em]">
                {m.title}
              </h4>
              <p className="text-xs text-text-secondary leading-normal">
                {m.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
