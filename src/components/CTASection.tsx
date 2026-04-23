import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-blue/5 -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-blue/10 border border-primary-blue/20 rounded-full mb-6">
            <ShieldCheck className="w-4 h-4 text-primary-cyan" />
            <span className="text-[10px] font-bold text-primary-cyan tracking-[0.2em] uppercase">Enterprise Ready</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Start protecting your platform.
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto leading-relaxed">
            Deploy Guardian AI in minutes. Secure your digital supply chain with autonomous intelligence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button className="bg-gradient-to-r from-primary-cyan to-primary-blue hover:opacity-90 text-background px-10 py-5 rounded-sm font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 mx-auto shadow-[0_0_40px_rgba(34,211,238,0.2)]">
            Get Technical Briefing
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-blue/20 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
