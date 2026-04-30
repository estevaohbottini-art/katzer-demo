'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

const products_list = [
  'Beliche Mônaco / Monaco Bunk Bed',
  'Cama Box Allegra / Allegra Platform Bed',
  'Beliche Triplo Atlas / Atlas Triple Bunk Bed',
  'Cama Solteiro Natura / Natura Single Bed',
  'Beliche Marine / Marine Bunk Bed',
  'Cama Oslo King / Oslo King Bed',
  'Outro / Other',
];

const volume_options = [
  '< 50 unidades/mês',
  '50 - 200 unidades/mês',
  '200 - 500 unidades/mês',
  '500 - 1.000 unidades/mês',
  '> 1.000 unidades/mês',
];

export default function ContatoPage() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({
    name: '',
    company: '',
    country: '',
    email: '',
    product: '',
    volume: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Mock submit — in production would call /api/rfq with Resend
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-stone-50">
        <div className="max-w-md text-center p-8">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-2xl font-bold text-stone-800 mb-3">{t('success')}</h2>
          <p className="text-stone-500">Nossa equipe de exportação retornará em breve.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-stone-800 text-lg mb-4">{t('address_title')}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{t('address')}</p>
              </div>
              <div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">{t('email_title')}</h3>
                <a href="mailto:export@katzer.com.br" className="text-amber-800 hover:underline text-sm">
                  export@katzer.com.br
                </a>
              </div>
              <div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">{t('phone_title')}</h3>
                <a href="tel:+554700000000" className="text-amber-800 hover:underline text-sm">
                  +55 (47) 0000-0000
                </a>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm mb-1">Idiomas de atendimento</p>
                    <p className="text-stone-500 text-xs">Português · English · Español · Français · Deutsch</p>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌿</span>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm mb-1">FSC® Certified</p>
                    <p className="text-stone-500 text-xs">Chain of Custody certificada — documentação completa para compradores europeus e norte-americanos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RFQ Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-stone-100 p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('name')} *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('company')} *</label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('country')} *</label>
                    <input
                      type="text"
                      required
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('email')} *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">{t('product')} *</label>
                  <select
                    required
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Selecione um produto / Select a product</option>
                    {products_list.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">{t('volume')}</label>
                  <select
                    value={form.volume}
                    onChange={(e) => setForm({ ...form, volume: e.target.value })}
                    className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Selecione / Select</option>
                    {volume_options.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">{t('message')}</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent text-sm resize-none"
                    placeholder="Descreva suas necessidades específicas, mercados de destino, prazos..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-amber-800 hover:bg-amber-900 disabled:opacity-60 text-white font-bold py-4 rounded-lg transition-colors text-base"
                >
                  {status === 'loading' ? 'Enviando...' : t('submit')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
