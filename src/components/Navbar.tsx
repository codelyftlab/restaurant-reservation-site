"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif tracking-widest text-brand-cream hover:text-brand-brass transition-colors">
          KŌGETSU
        </Link>
        <nav className="hidden md:flex gap-8 items-center text-sm tracking-widest uppercase">
          <Link href="/about" className="hover:text-brand-brass transition-colors">About</Link>
          <Link href="/menu" className="hover:text-brand-brass transition-colors">Menu</Link>
          <Link href="/gallery" className="hover:text-brand-brass transition-colors">Gallery</Link>
          <Link href="/contact" className="hover:text-brand-brass transition-colors">Contact</Link>
          <Link href="/reserve" className="border border-brand-brass text-brand-brass px-6 py-2 hover:bg-brand-brass hover:text-brand-black transition-colors duration-300">
            Reservations
          </Link>
        </nav>
      </div>
    </header>
  );
}
