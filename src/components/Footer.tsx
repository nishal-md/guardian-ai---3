import { Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t border-border/50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-primary-cyan" />
              <span className="text-lg font-bold tracking-tighter text-text-primary uppercase">
                Guardian <span className="text-primary-blue">AI</span>
              </span>
            </div>
            <p className="text-text-secondary text-sm max-w-sm leading-relaxed mb-6">
              The world's most advanced autonomous intelligence system for advertising verification and platform security.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Github'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs font-bold text-text-secondary hover:text-primary-cyan transition-colors"
                >
                  {social.toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[10px] font-bold text-text-primary tracking-[0.2em] mb-6 uppercase">Platform</h5>
            <ul className="space-y-4">
              {['Neural Engine', 'Flow Control', 'Edge Network', 'API Docs'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-bold text-text-primary tracking-[0.2em] mb-6 uppercase">Company</h5>
            <ul className="space-y-4">
              {['About', 'Research', 'Security', 'Legal'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/30 pt-8">
          <p className="text-[10px] font-mono text-text-secondary tracking-widest uppercase">
            © {currentYear} Guardian AI Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[8px] font-mono p-1 border border-border text-green-400">NODES_STABLE_41</span>
            <span className="text-[8px] font-mono p-1 border border-border text-primary-cyan">V_3.12.0_LATEST</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
