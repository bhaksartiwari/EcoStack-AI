import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Leaf size={20} />
              </span>
              <span className="text-lg font-bold text-white">
                EcoStock <span className="text-brand-500">AI</span>
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              AI-assisted inventory and sustainable retail management for small
              grocery stores and general stores.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-brand-500">Home</Link></li>
              <li><Link href="/dashboard" className="hover:text-brand-500">Dashboard</Link></li>
              <li><Link href="/inventory" className="hover:text-brand-500">Inventory</Link></li>
              <li><Link href="/ai-assistant" className="hover:text-brand-500">AI Assistant</Link></li>
              <li><Link href="/about" className="hover:text-brand-500">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>Inventory & billing</li>
              <li>Expiry tracking</li>
              <li>AI demand prediction</li>
              <li>Recycling management</li>
              <li>Sales analytics</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-brand-500" />
                <span>support@ecostock.ai</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-brand-500" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-brand-500" />
                <span>Dehradun, Uttarakhand</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-700 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} EcoStock AI · TBI-GEU Winter Internship
          Program 2026 · Developed by Jayendra Bhaskar (TBI-26200578)
        </div>
      </div>
    </footer>
  );
}
