'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';

const locales = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
];

export default function Header({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-800 rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-stone-800 text-lg tracking-tight">KATZER</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href={`/${locale}`} className="text-stone-600 hover:text-amber-800 text-sm font-medium transition-colors">
              {t('home')}
            </Link>
            <Link href={`/${locale}/produtos`} className="text-stone-600 hover:text-amber-800 text-sm font-medium transition-colors">
              {t('products')}
            </Link>
            <Link href={`/${locale}/mercados`} className="text-stone-600 hover:text-amber-800 text-sm font-medium transition-colors">
              {t('markets')}
            </Link>
            <Link href={`/${locale}/sobre`} className="text-stone-600 hover:text-amber-800 text-sm font-medium transition-colors">
              {t('about')}
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <div className="hidden md:flex items-center gap-1 border border-stone-200 rounded-md p-1">
              {locales.map((l) => (
                <Link
                  key={l.code}
                  href={`/${l.code}`}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors ${
                    locale === l.code
                      ? 'bg-amber-800 text-white'
                      : 'text-stone-500 hover:text-amber-800'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <Link
              href={`/${locale}/contato`}
              className="hidden md:inline-flex bg-amber-800 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-amber-900 transition-colors"
            >
              {t('rfq')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-stone-600"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-stone-100 py-4 space-y-3">
            {[
              { href: `/${locale}`, label: t('home') },
              { href: `/${locale}/produtos`, label: t('products') },
              { href: `/${locale}/mercados`, label: t('markets') },
              { href: `/${locale}/sobre`, label: t('about') },
              { href: `/${locale}/contato`, label: t('contact') },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-stone-700 font-medium py-1"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-1 pt-2">
              {locales.map((l) => (
                <Link
                  key={l.code}
                  href={`/${l.code}`}
                  className={`px-2 py-1 text-xs font-medium rounded border transition-colors ${
                    locale === l.code
                      ? 'bg-amber-800 text-white border-amber-800'
                      : 'text-stone-500 border-stone-300 hover:border-amber-800'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
