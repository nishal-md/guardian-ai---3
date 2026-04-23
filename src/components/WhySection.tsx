import { motion } from 'motion/react';
import { Zap, BrainCircuit, ShieldCheck, Layers } from 'lucide-react';

const capabilities = [
  {
    label: 'REAL-TIME SYSTEM',
    title: 'Real-Time Protection',
    description: 'Instantaneous detection and neutralization of complex digital threats across all ad inventory.',
    icon: Zap,
  },
  {
    label: 'ADAPTIVE MODELS',
    title: 'AI-Powered Intelligence',
    description: 'Our neural engines evolve with emerging threat patterns, ensuring your platform is always ahead.',
    icon: BrainCircuit,
  },
  {
    label: 'INFRASTRUCTURE',
    title: 'Scalable Security',
    description: 'Cloud-native architecture designed to handle billions of signals per second without latency.',
    icon: ShieldCheck,
  },
  {
    label: 'OMNI-CHANNEL',
    title: 'Multi-Platform Support',
    description: 'Unified oversight across display, native, video, and programmatic ecosystems.',
    icon: Layers,
  },
];

export default function WhySection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4 tracking-tight"
          >
            Why Guardian AI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg max-w-xl"
          >
            Built to secure modern digital platforms with intelligence and precision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-8 bg-card border border-border group hover:border-primary-cyan/50 hover:glow-cyan transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary-cyan/5 -rotate-45 translate-x-8 -translate-y-8 group-hover:bg-primary-cyan/10 transition-colors" />
              
              <div className="flex items-start justify-between mb-8">
                <span className="text-[10px] font-mono tracking-[0.2em] text-text-secondary uppercase">
                  {item.label}
                </span>
                <item.icon className="w-6 h-6 text-primary-cyan" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-text-primary">
                {item.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {item.description}
              </p>
              
              <div className="h-0.5 w-8 bg-primary-blue group-hover:w-16 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
