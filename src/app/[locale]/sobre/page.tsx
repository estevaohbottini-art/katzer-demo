import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre a Katzer',
  description:
    'Fundada em São Bento do Sul, SC, a Móveis Katzer tem décadas de experiência na fabricação e exportação de móveis de madeira certificados FSC.',
};

const certifications = [
  {
    key: 'fsc',
    logo: '🌿',
    badge: 'FSC® CoC',
  },
  {
    key: 'export',
    logo: '📋',
    badge: 'MDIC Export',
  },
  {
    key: 'quality',
    logo: '✅',
    badge: 'ISO 9001',
  },
];

export default function SobrePage() {
  const t = useTranslations('about');

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="relative py-28 bg-stone-900 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80"
          alt="Fábrica Katzer"
          fill
          className="object-cover opacity-20"
          unoptimized
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-stone-800 mb-6">{t('story_title')}</h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>{t('story_p1')}</p>
                <p>{t('story_p2')}</p>
                <p>{t('story_p3')}</p>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80"
                alt="Fábrica Móveis Katzer"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-stone-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '20.000 m²', label: t('factory_title') },
              { value: '15+', label: 'Países' },
              { value: '50+', label: 'Anos' },
              { value: 'FSC®', label: 'Certificação' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{s.value}</div>
                <div className="text-stone-300 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-800 mb-12 text-center">{t('factory_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80',
              'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
              'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
            ].map((src, i) => (
              <div key={i} className="relative h-64 rounded-xl overflow-hidden shadow-md">
                <Image src={src} alt="Fábrica" fill className="object-cover" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-800 mb-12 text-center">{t('certifications_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert) => (
              <div key={cert.key} className="bg-stone-50 rounded-2xl p-8 border border-stone-100 text-center">
                <div className="text-5xl mb-4">{cert.logo}</div>
                <div className="inline-block bg-amber-800 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
                  {cert.badge}
                </div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">
                  {t(`cert_${cert.key}` as any)}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {t(`cert_${cert.key}_desc` as any)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-amber-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-4">📍</div>
          <h2 className="text-2xl font-bold text-white mb-3">{t('location_title')}</h2>
          <p className="text-amber-200 text-lg">{t('location_desc')}</p>
        </div>
      </section>
    </div>
  );
}
