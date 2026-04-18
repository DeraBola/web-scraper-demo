'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  
  const links = [
    { href: '/', label: 'Home' },
    { href: '/axios-scrape', label: 'Axios + Cheerio' },
    { href: '/puppeteer-scrape', label: 'Puppeteer' },
    { href: '/api-scrape', label: 'API Scraping' },
  ];
  
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hover:text-blue-300 transition-colors ${
              pathname === link.href ? 'text-blue-400 font-semibold' : ''
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}