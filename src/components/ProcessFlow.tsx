import { motion } from 'motion/react';
import { Search, CheckCircle2, TrendingUp, Zap } from 'lucide-react';

const steps = [
  {
    title: 'Detection',
    description: 'Scanning billions of signals for anomalous behavior.',
    icon: Search,
  },
  {
    title: 'Verification',
    description: 'Cross-referencing with global threat databases.',
    icon: CheckCircle2,
  },
  {
    title: 'Risk Scoring',
    description: 'AI assessment of intent and impact probability.',
    icon: TrendingUp,
  },
  {
    title: 'Action',
    description: 'Autonomous enforcement of safety guardrails.',
    icon: Zap,
  },
];

export default function ProcessFlow() {
  return (
    <section className="py-24 bg-background relative border-y border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight mb-4"
          >
            How Guardian AI Operates
          </motion.h2>
          <div className="h-1 w-20 bg-primary-cyan mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-border/50 hidden lg:block -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="p-8 bg-card border border-border rounded-sm hover:border-primary-cyan transition-colors group">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-blue/20 transition-colors">
                    <step.icon className="w-6 h-6 text-primary-cyan" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Step Number Indicator */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-text-secondary">
                    0{index + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
