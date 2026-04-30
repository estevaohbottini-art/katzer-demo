import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Footer({ locale }: { locale: string }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-700 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <span className="font-bold text-white text-lg">KATZER</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">{t('tagline')}</p>
            <div className="flex gap-2 mt-4">
              <span className="bg-green-800 text-green-200 text-xs px-2 py-1 rounded font-medium">FSC®</span>
              <span className="bg-blue-900 text-blue-200 text-xs px-2 py-1 rounded font-medium">CE</span>
              <span className="bg-stone-700 text-stone-200 text-xs px-2 py-1 rounded font-medium">INMETRO</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">{t('links_company')}</h3>
            <ul className="space-y-2">
              {[
                { href: `/${locale}/sobre`, label: nav('about') },
                { href: `/${locale}/mercados`, label: nav('markets') },
                { href: `/${locale}/contato`, label: nav('contact') },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-stone-400 hover:text-amber-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">{t('links_products')}</h3>
            <ul className="space-y-2">
              {[
                { href: `/${locale}/produtos`, label: 'Beliches' },
                { href: `/${locale}/produtos`, label: 'Camas casal' },
                { href: `/${locale}/produtos`, label: 'Camas solteiro' },
                { href: `/${locale}/contato`, label: nav('rfq') },
              ].map((item, i) => (
                <li key={i}>
                  <Link href={item.href} className="text-stone-400 hover:text-amber-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Exportação</h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                São Bento do Sul, SC — Brasil
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                export@katzer.com.br
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} Móveis Katzer. {t('rights')}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-stone-600 text-xs">São Bento do Sul, SC — Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
