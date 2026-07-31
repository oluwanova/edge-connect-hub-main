import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

const serviceLinks = [
  ['Internet', '/edgelinks'],
  ['Learning', '/edgelab'],
  ['Energy', '/edgeworks'],
  ['Investments', '/edgefunds'],
  ['Work', '/edgegigs'],
];

export const Footer = () => (
  <footer className="brand-footer border-t border-slate-800 bg-slate-950 text-slate-400">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link to="/" className="text-lg font-semibold text-white">Showball's Edge</Link>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Connecting people to reliable internet, practical skills, clean energy, capital and meaningful work.
          </p>
          <p className="mt-4 text-xs text-slate-400">SHOWBALL'S EDGE LIMITED · RC 9463726</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {serviceLinks.map(([label, href]) => <Link key={href} to={href} className="hover:text-slate-950">{label}</Link>)}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <div className="mt-3 space-y-2 text-sm">
            <a href="mailto:info@showballsedge.com" className="flex items-center gap-2 hover:text-slate-950"><Mail className="h-4 w-4" />info@showballsedge.com</a>
            <a href="tel:+2348103141322" className="flex items-center gap-2 hover:text-slate-950"><Phone className="h-4 w-4" />+234 810 314 1322</a>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Showball's Edge Limited. All rights reserved.</p>
        <div className="flex gap-4"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/contact">Contact</Link></div>
      </div>
    </div>
  </footer>
);
