import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/products';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Móveis Katzer — Exportação de Camas e Beliches FSC',
  description:
    'Fabricante brasileiro de camas e beliches certificados FSC. Parque fabril de 20.000 m², 15+ países, exportação B2B para EUA, Europa e Ásia.',
};

// JSON-LD Organization schema
function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Móveis Katzer',
    url: 'https://katzer-demo.vercel.app',
    logo: 'https://katzer-demo.vercel.app/logo.png',
    description:
      'Brazilian manufacturer of FSC-certified beds and bunk beds. Exporting to 15+ countries.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'São Bento do Sul',
      addressRegion: 'SC',
      addressCountry: 'BR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'export@katzer.com.br',
      availableLanguage: ['Portuguese', 'English', 'Spanish', 'French', 'German'],
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certification',
        name: 'FSC Chain of Custody',
      },
    ],
    numberOfEmployees: { '@type': 'QuantitativeValue', value: 500 },
    foundingLocation: { '@type': 'Place', name: 'São Bento do Sul, Santa Catarina, Brazil' },
    areaServed: ['US', 'EU', 'LATAM', 'Asia'],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function HomePage() {
  const t = useTranslations('home');
  const featuredProducts = getFeaturedProducts();

  const stats = [
    { value: '15+', label: t('stats_countries') },
    { value: '20K', label: t('stats_area') },
    { value: '50+', label: t('stats_years') },
    { value: '6K+', label: t('stats_products') },
  ];

  const features = [
    {
      icon: '🌿',
      title: t('feature_fsc'),
      desc: t('feature_fsc_desc'),
    },
    {
      icon: '⭐',
      title: t('feature_quality'),
      desc: t('feature_quality_desc'),
    },
    {
      icon: '🏭',
      title: t('feature_scale'),
      desc: t('feature_scale_desc'),
    },
    {
      icon: '🌍',
      title: t('feature_global'),
      desc: t('feature_global_desc'),
    },
  ];

  return (
    <>
      <OrganizationSchema />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=85"
          alt="Móveis Katzer — manufatura de excelência"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/60 to-stone-900/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-green-700 text-white text-xs font-bold px-3 py-1 rounded-full">FSC® Certified</span>
              <span className="bg-amber-700/80 text-white text-xs font-medium px-3 py-1 rounded-full">São Bento do Sul — BR</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t('hero_title')}
            </h1>
            <p className="text-lg text-stone-200 mb-10 leading-relaxed">
              {t('hero_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/pt/contato"
                className="inline-flex items-center justify-center bg-amber-700 hover:bg-amber-800 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-base"
              >
                {t('hero_cta')}
              </Link>
              <Link
                href="/pt/produtos"
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-stone-900 font-semibold px-8 py-4 rounded-lg transition-colors text-base"
              >
                {t('hero_catalog')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-amber-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-amber-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">{t('features_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-stone-800 mb-2 text-lg">{f.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2">{t('products_title')}</h2>
              <p className="text-stone-500">{t('products_subtitle')}</p>
            </div>
            <Link
              href="/pt/produtos"
              className="hidden md:inline-flex items-center gap-2 text-amber-800 font-semibold hover:text-amber-900 transition-colors"
            >
              {t('products_cta')} →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                href={`/pt/produtos`}
                className="group bg-stone-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name.pt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {product.certifications.slice(0, 2).map((cert) => (
                      <span key={cert} className="bg-white/90 text-stone-700 text-xs font-bold px-2 py-0.5 rounded">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-stone-800 text-lg mb-1 group-hover:text-amber-800 transition-colors">
                    {product.name.pt}
                  </h3>
                  <p className="text-stone-500 text-sm line-clamp-2 mb-3">{product.description.pt}</p>
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>{product.dimensions}</span>
                    <span className="text-amber-700 font-medium">{product.targetMarkets.join(' · ')}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10 md:hidden">
            <Link href="/pt/produtos" className="text-amber-800 font-semibold">
              {t('products_cta')} →
            </Link>
          </div>
        </div>
      </section>

      {/* Markets CTA */}
      <section className="py-20 bg-stone-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=60"
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('markets_title')}</h2>
          <p className="text-stone-300 text-lg mb-8 max-w-2xl mx-auto">{t('markets_subtitle')}</p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['🇺🇸 USA', '🇩🇪 Alemanha', '🇫🇷 França', '🇪🇸 Espanha', '🇯🇵 Japão', '🇦🇺 Austrália', '🇨🇱 Chile', '🇦🇷 Argentina'].map((m) => (
              <span key={m} className="bg-stone-700 text-stone-200 px-4 py-2 rounded-full text-sm">
                {m}
              </span>
            ))}
          </div>
          <Link
            href="/pt/mercados"
            className="inline-flex items-center bg-amber-700 hover:bg-amber-800 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            {t('markets_subtitle').split(' ')[0]} → Ver mercados
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">{t('contact_title')}</h2>
          <p className="text-stone-500 text-lg mb-8">{t('contact_subtitle')}</p>
          <Link
            href="/pt/contato"
            className="inline-flex items-center bg-amber-800 hover:bg-amber-900 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-lg"
          >
            {t('contact_cta')}
          </Link>
        </div>
      </section>
    </>
  );
}
