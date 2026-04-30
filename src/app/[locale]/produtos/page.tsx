import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/products';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catálogo de Produtos',
  description:
    'Linha completa de camas e beliches FSC certificados para exportação B2B. Fichas técnicas, dimensões e certificações.',
};

export default function ProdutosPage({ params }: { params: Promise<{ locale: string }> }) {
  const t = useTranslations('products');

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name.pt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                    {product.certifications.map((cert) => (
                      <span key={cert} className="bg-white/95 text-stone-700 text-xs font-bold px-2 py-0.5 rounded shadow-sm">
                        {cert}
                      </span>
                    ))}
                  </div>
                  {product.featured && (
                    <span className="absolute top-3 right-3 bg-amber-700 text-white text-xs font-bold px-2 py-0.5 rounded">
                      Destaque
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-bold text-stone-800 text-xl mb-2 group-hover:text-amber-800 transition-colors">
                    {product.name.pt}
                  </h2>
                  <p className="text-stone-500 text-sm leading-relaxed mb-4">{product.description.pt}</p>

                  {/* Specs */}
                  <div className="space-y-2 border-t border-stone-100 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-400 font-medium">{t('dimensions')}</span>
                      <span className="text-stone-700">{product.dimensions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-400 font-medium">{t('capacity')}</span>
                      <span className="text-stone-700">{product.loadCapacity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-400 font-medium">{t('finish')}</span>
                      <span className="text-stone-700 text-right max-w-36">{product.finish}</span>
                    </div>
                  </div>

                  {/* Materials */}
                  <div className="mt-3">
                    <span className="text-stone-400 text-xs font-medium">{t('materials')}:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {product.materials.map((m) => (
                        <span key={m} className="bg-stone-100 text-stone-600 text-xs px-2 py-0.5 rounded">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Markets */}
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-1">
                      {product.targetMarkets.map((market) => (
                        <span key={market} className="bg-amber-50 text-amber-800 text-xs px-2 py-0.5 rounded border border-amber-100">
                          {market}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href="/pt/contato"
                    className="mt-5 w-full inline-flex items-center justify-center bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold py-3 rounded-lg transition-colors"
                  >
                    {t('rfq_cta')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schema markup for products */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Katzer Product Catalog',
            itemListElement: products.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Product',
                name: p.name.en,
                description: p.description.en,
                image: p.image,
                brand: { '@type': 'Brand', name: 'Móveis Katzer' },
                hasCertification: p.certifications.map((c) => ({
                  '@type': 'Certification',
                  name: c,
                })),
              },
            })),
          }),
        }}
      />
    </div>
  );
}
