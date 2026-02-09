import { Link } from "react-router-dom";
import { Zap, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-blue-900 bg-[#0A1929] py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gold-500">
                <Zap className="h-5 w-5 text-[#0A1929]" />
              </div>
              <span className="font-display font-black text-xl text-white uppercase tracking-tighter">EdgeLinks</span>
            </Link>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">
              Unlimited potential. Truly connected. Your edge.
            </p>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
              A Showball's Edge company
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gold-500 uppercase text-xs tracking-widest mb-6 font-display">Navigation</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-white hover:text-gold-500 transition-colors uppercase font-bold">Home</Link></li>
              <li><Link to="/about" className="text-sm text-gold-500 hover:text-white transition-colors uppercase font-bold">About Us</Link></li>
              <li><Link to="/leaderboard" className="text-sm text-white hover:text-gold-500 transition-colors uppercase font-bold">Leaderboard</Link></li>
              <li><Link to="/landlords" className="text-sm text-white hover:text-gold-500 transition-colors uppercase font-bold">Property Managers</Link></li>
              <li><Link to="/investors" className="text-sm text-white hover:text-gold-500 transition-colors uppercase font-bold">Investors</Link></li>
            </ul>
          </div>

          {/* Infrastructure Verticals */}
          <div>
            <h4 className="font-bold text-gold-500 uppercase text-xs tracking-widest mb-6 font-display">Edge Verticals</h4>
            <ul className="space-y-3">
              <li className="text-sm text-white font-bold uppercase opacity-80 border-l-2 border-gold-500 pl-2">EdgeLinks (Internet)</li>
              <li className="text-sm text-gray-600 font-bold uppercase pl-2">EdgeEnergy (Pending)</li>
              <li className="text-sm text-gray-600 font-bold uppercase pl-2">EdgeGigs (Pending)</li>
              <li className="text-sm text-gray-600 font-bold uppercase pl-2">EdgeWorks (Pending)</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gold-500 uppercase text-xs tracking-widest mb-6 font-display">Direct Line</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-white font-medium">
                <Mail className="h-4 w-4 text-gold-500" />
                hello@edgelinks.ng
              </li>
              <li className="flex items-center gap-3 text-sm text-white font-black tracking-tighter">
                <Phone className="h-4 w-4 text-gold-500" />
                +234 800 EDGE LINKS
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400 uppercase font-bold">
                <MapPin className="h-4 w-4 text-gold-500" />
                Lagos, Nigeria
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-blue-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-gray-600 uppercase font-black font-display">
            © 2024 Showball's Edge. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-[10px] text-gray-600 hover:text-white uppercase font-black transition-colors font-display">Privacy Policy</Link>
            <Link to="/terms" className="text-[10px] text-gray-600 hover:text-white uppercase font-black transition-colors font-display">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}