import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-root border-t border-white/10 bg-[#13151a]/70 py-12 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4 md:px-6">
        <div>
          <h3 className="text-lg font-bold text-white">Shopping <span className="text-orange-500">Mania</span></h3>
          <p className="footer-muted mt-3 text-sm text-zinc-300">Premium products and elevated shopping experiences.</p>
        </div>
        <div>
          <h4 className="footer-title text-sm font-semibold text-white">Company</h4>
          <ul className="footer-muted mt-3 space-y-2 text-sm text-zinc-400"><li>About</li><li>Careers</li><li>Press</li></ul>
        </div>
        <div>
          <h4 className="footer-title text-sm font-semibold text-white">Support</h4>
          <ul className="footer-muted mt-3 space-y-2 text-sm text-zinc-400"><li>Help Center</li><li>Shipping</li><li>Returns</li></ul>
        </div>
        <div>
          <h4 className="footer-title text-sm font-semibold text-white">Contact</h4>
          <div className="footer-muted mt-3 space-y-3 text-sm text-zinc-400">
            <p className="flex items-center gap-2"><Mail size={14} /> hello@shoppingmania.com</p>
            <p className="flex items-center gap-2"><Phone size={14} /> +1 (800) 908-4400</p>
            <p className="flex items-center gap-2"><MapPin size={14} /> New York, USA</p>
          </div>
        </div>
      </div>
      <p className="footer-copy mt-8 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Shopping Mania. All rights reserved.</p>
    </footer>
  );
}
