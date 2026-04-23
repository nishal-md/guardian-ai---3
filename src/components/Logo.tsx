import { motion } from 'motion/react';

export default function Logo({
  className = '',
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        className="relative h-11 w-10"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <svg
          viewBox="0 0 40 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]"
        >
          <path
            d="M20 0L2 8V20C2 31.0457 20 44 20 44C20 44 38 31.0457 38 20V8L20 0Z"
            fill="#0B1F3A"
            stroke="#3B82F6"
            strokeWidth="1.5"
          />
          <circle cx="20" cy="20" r="6" fill="#1E40AF" stroke="#22D3EE" strokeWidth="1" />
          <circle cx="20" cy="20" r="2" fill="#22D3EE" />
          <line x1="20" y1="12" x2="20" y2="15" stroke="#22D3EE" strokeWidth="0.5" />
          <line x1="20" y1="25" x2="20" y2="28" stroke="#22D3EE" strokeWidth="0.5" />
          <line x1="12" y1="20" x2="15" y2="20" stroke="#22D3EE" strokeWidth="0.5" />
          <line x1="25" y1="20" x2="28" y2="20" stroke="#22D3EE" strokeWidth="0.5" />
        </svg>
      </motion.div>

      <div className="flex flex-col">
        <h1 className="font-serif text-xl font-bold uppercase leading-tight tracking-[0.05em] text-text-primary md:text-2xl">
          Guardian AI
        </h1>
        {showTagline ? (
          <>
            <div className="my-0.5 h-px w-full bg-border/50" />
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-text-secondary">
              Where Safety Meets Technology
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
