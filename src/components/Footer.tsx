import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Logo showTagline className="mb-8" />
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-text-secondary">
              The world's most advanced autonomous intelligence system for advertising verification and platform security.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Github'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs font-bold text-text-secondary transition-colors hover:text-primary-cyan"
                >
                  {social.toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-primary">
              Platform
            </h5>
            <ul className="space-y-4">
              {['Neural Engine', 'Flow Control', 'Edge Network', 'API Docs'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary transition-colors hover:text-text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-text-primary">
              Company
            </h5>
            <ul className="space-y-4">
              {['About', 'Research', 'Security', 'Legal'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary transition-colors hover:text-text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-border/30 pt-8 md:flex-row">
          <p className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            &copy; {currentYear} Guardian AI Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="border border-border p-1 font-mono text-[8px] text-green-400">NODES_STABLE_41</span>
            <span className="border border-border p-1 font-mono text-[8px] text-primary-cyan">V_3.12.0_LATEST</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
