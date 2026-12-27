import { Link } from 'react-router-dom';
import { Globe, ShieldCheck, Zap, Headphones } from 'lucide-react';
import NyLogo from './NyLogo';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <NyLogo />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Precision-engineered gaming accessories for competitive and casual gamers worldwide. Built for sub-millisecond response.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400">
              <Globe className="w-4 h-4" />
              <span>GLOBAL EXPRESS SHIPPING // 140+ COUNTRIES</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Gear Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/shop?category=gaming-mice" className="hover:text-cyan-500 transition-colors">8KHz Gaming Mice</Link></li>
              <li><Link to="/shop?category=mechanical-keyboards" className="hover:text-cyan-500 transition-colors">Hall-Effect Keyboards</Link></li>
              <li><Link to="/shop?category=headsets-audio" className="hover:text-cyan-500 transition-colors">Planar Headsets</Link></li>
              <li><Link to="/shop?category=gaming-monitors" className="hover:text-cyan-500 transition-colors">360Hz QD-OLED Monitors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Technical Lab & SEO
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/blogs" className="hover:text-cyan-500 transition-colors">Engineering Tech Blogs</Link></li>
              <li><Link to="/blogs/8000hz-polling-rate-motion-sync-latency-physics" className="hover:text-cyan-500 transition-colors">8000Hz Polling Physics</Link></li>
              <li><Link to="/blogs/hall-effect-magnetic-switches-rapid-trigger-architecture" className="hover:text-cyan-500 transition-colors">Hall-Effect Rapid Trigger</Link></li>
              <li><a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors">XML Sitemap</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              ny Promise
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-cyan-500" /> Sub-1ms Certified Gear</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-violet-500" /> 2-Year Global Warranty</li>
              <li className="flex items-center gap-2"><Headphones className="w-4 h-4 text-emerald-500" /> 24/7 Esports Support</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} ny Gaming Accessories. All rights reserved.</p>
          <p className="font-mono">CODES: GLOBAL10 · NYPRO20 · ESPORTS25</p>
        </div>
      </div>
    </footer>
  );
}
