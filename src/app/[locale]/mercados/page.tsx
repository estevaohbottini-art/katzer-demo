import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mercados de Exportação',
  description:
    'Katzer exporta para 15+ países: EUA, Europa, América Latina e Ásia. Saiba mais sobre nossa presença internacional.',
};

const markets = [
  {
    key: 'usa',
    flag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&q=80',
    highlights: ['US$ 45,5M exportados em 2024', 'Certificação CE e CARB', 'Parceiros em 12 estados', 'Lead time: 45-60 dias'],
    color: 'blue',
  },
  {
    key: 'europe',
    flag: '🇪🇺',
    image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=800&q=80',
    highlights: ['Conformidade REACH total', 'FSC CoC certificada', 'Presença em 8 países', 'Documentação EUDR-ready'],
    color: 'amber',
  },
  {
    key: 'latam',
    flag: '🌎',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=800&q=80',
    highlights: ['Chile, Argentina, Colômbia, México', 'Logística DDP disponível', 'Suporte em Espanhol/Português', 'Tempo de trânsito: 15-25 dias'],
    color: 'green',
  },
  {
    key: 'asia',
    flag: '🌏',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    highlights: ['Japão, Coreia do Sul, Austrália', 'Conformidade JIS disponível', 'Embalagem para container otimizada', 'Experiência em FCL/LCL'],
    color: 'purple',
  },
];

const colorMap: Record<string, string> = {
  blue: 'border-blue-500 bg-blue-50',
  amber: 'border-amber-500 bg-amber-50',
  green: 'border-green-500 bg-green-50',
  purple: 'border-purple-500 bg-purple-50',
};

export default function MercadosPage() {
  const t = useTranslations('markets');

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      {/* Markets */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {markets.map((market, i) => (
            <div
              key={market.key}
              className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100`}
            >
              <div className="relative h-64 lg:h-auto lg:w-2/5 flex-shrink-0">
                <Image
                  src={market.image}
                  alt={t(`${market.key}_title` as any)}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-stone-900/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl">{market.flag}</span>
                </div>
              </div>
              <div className="p-8 lg:w-3/5 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-stone-800 mb-3">
                  {market.flag} {t(`${market.key}_title` as any)}
                </h2>
                <p className="text-stone-500 leading-relaxed mb-6">{t(`${market.key}_desc` as any)}</p>
                <ul className="space-y-2">
                  {market.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm text-stone-700">
                      <span className="w-2 h-2 rounded-full bg-amber-700 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-amber-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t('rfq_title')}</h2>
          <Link
            href="/pt/contato"
            className="inline-flex items-center bg-white text-amber-800 font-bold px-10 py-4 rounded-lg hover:bg-amber-50 transition-colors text-lg"
          >
            {t('rfq_cta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
