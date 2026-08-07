"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-brand-wood border-t border-brand-black py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-2xl font-serif tracking-widest mb-4">KŌGETSU</h2>
          <p className="text-brand-cream/70 text-sm max-w-sm">
            An eight-seat counter. One moon. No two nights the same.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-12 text-sm">
          <div>
            <h3 className="text-brand-brass tracking-widest uppercase mb-4">Location</h3>
            <p className="text-brand-cream/70 leading-relaxed">
              1204 Pine Street<br />
              Seattle, WA 98101
            </p>
          </div>
          <div>
            <h3 className="text-brand-brass tracking-widest uppercase mb-4">Hours</h3>
            <p className="text-brand-cream/70 leading-relaxed">
              Tue–Sun: 5:30 PM & 8:30 PM<br />
              Mon: Closed
            </p>
          </div>
          <div>
            <h3 className="text-brand-brass tracking-widest uppercase mb-4">Contact</h3>
            <p className="text-brand-cream/70 leading-relaxed">
              reservations@kogetsu.com<br />
              <Link href="#" className="hover:text-brand-brass transition-colors">@kogetsu.omakase</Link>
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand-cream/10 text-xs text-brand-cream/50 flex justify-between">
        <p>&copy; {new Date().getFullYear()} Kōgetsu. All rights reserved.</p>
        <p>Design by Antigravity</p>
      </div>
    </footer>
  );
}
