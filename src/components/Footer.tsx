import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-onyx text-pearl pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold tracking-wide font-display uppercase mb-4">
              Autograph
            </h2>
            <p className="text-nardo text-sm leading-relaxed mb-6">
              The standard for high-end, inspected, and duty-verified vehicles in Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold font-display text-white mb-4 uppercase tracking-widest text-xs">Portfolio</h3>
            <ul className="space-y-3 text-sm text-nardo">
              <li><Link href="/" className="hover:text-white transition-colors">All Inventory</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">SUVs & Estates</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Performance & Coupes</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Armoured Vehicles</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold font-display text-white mb-4 uppercase tracking-widest text-xs">Client Services</h3>
            <ul className="space-y-3 text-sm text-nardo">
              <li><Link href="/trade" className="hover:text-white transition-colors">Direct Acquisition (Sell to Us)</Link></li>
              <li><Link href="/dealership" className="hover:text-white transition-colors">Advisory & Import</Link></li>
              <li><Link href="/dealership" className="hover:text-white transition-colors">Our Dealership</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold font-display text-white mb-4 uppercase tracking-widest text-xs">Showroom</h3>
            <ul className="space-y-4 text-sm text-nardo">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-obsidian shrink-0 mt-0.5" />
                <span>Adeola Odeku Street,<br />Victoria Island, Lagos.</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-obsidian shrink-0" />
                <span>+234 (0) 800 AUTOGRAPH</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-obsidian shrink-0" />
                <span>concierge@autographmotors.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-nardo">
          <p>&copy; {new Date().getFullYear()} Autograph Motors Limited. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-white transition-colors">Terms of Sale</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}