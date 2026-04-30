import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

const locales = ['pt', 'en', 'es', 'fr', 'de'];

export const metadata: Metadata = {
  title: {
    default: 'Móveis Katzer — Exportação de Móveis FSC | São Bento do Sul',
    template: '%s | Móveis Katzer',
  },
  description:
    'Fabricante brasileiro de camas e beliches FSC certificados. Exportamos para 15+ países com qualidade premium e logística internacional completa.',
  openGraph: {
    siteName: 'Móveis Katzer',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
