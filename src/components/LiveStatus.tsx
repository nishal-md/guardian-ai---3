import { motion } from 'motion/react';
import { Activity, ShieldCheck, AlertTriangle, Cpu } from 'lucide-react';

export default function LiveStatus() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-card border border-border p-8 md:p-12 relative">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-border pb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <ShieldCheck className="w-10 h-10 text-primary-cyan" />
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-primary-cyan rounded-full -z-10"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">System Status</h3>
                <p className="text-primary-cyan text-sm font-mono tracking-widest uppercase">
                  Secure & Operational
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-10">
              <div className="text-right">
                <p className="text-[10px] text-text-secondary font-mono tracking-[0.2em] mb-1 uppercase">
                  Current Threat Level
                </p>
                <div className="flex items-center justify-end gap-2 text-green-400 font-bold">
                  <Activity className="w-4 h-4" />
                  LOW
                </div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="text-right">
                <p className="text-[10px] text-text-secondary font-mono tracking-[0.2em] mb-1 uppercase">
                  Network Latency
                </p>
                <p className="text-text-primary font-mono font-bold tracking-tighter text-xl">
                  12.4ms
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-text-secondary">
                <Cpu className="w-3 h-3" />
                <span className="text-[10px] font-mono tracking-widest">EVENTS PROCESSED</span>
              </div>
              <p className="text-3xl font-bold tracking-tighter">14,802,941</p>
              <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-primary-blue h-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-text-secondary">
                <AlertTriangle className="w-3 h-3" />
                <span className="text-[10px] font-mono tracking-widest">ANOMALIES DETECTED</span>
              </div>
              <p className="text-3xl font-bold tracking-tighter">0.032%</p>
              <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '12%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-red-400 h-full"
                />
              </div>
            </div>

            <div className="space-y-2 lg:col-span-2">
              <div className="flex items-center gap-2 text-text-secondary mb-4">
                <Activity className="w-3 h-3" />
                <span className="text-[10px] font-mono tracking-widest">LIVE SIGNAL INTERCEPTION</span>
              </div>
              <div className="flex items-end gap-1 h-12">
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [10, Math.random() * 40 + 10, 10] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                    className="flex-1 bg-primary-cyan/40 hover:bg-primary-cyan transition-colors"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Micro Labels Background */}
          <div className="absolute top-2 right-2 text-[8px] font-mono opacity-10 select-none pointer-events-none text-text-secondary rotate-90 origin-top-right">
            AUTH_SYSTEM_VERIFIED_2.4.92
          </div>
        </div>
      </div>
    </section>
  );
}
