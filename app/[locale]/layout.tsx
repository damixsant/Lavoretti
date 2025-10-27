import {NextIntlClientProvider} from 'next-intl';
import {unstable_setRequestLocale} from 'next-intl/server';
import {ReactNode} from 'react';
import NavBar from '@/components/NavBar';
import SWRegister from '@/components/SWRegister';

export function generateStaticParams() {
  return [{locale: 'it'}, {locale: 'en'}, {locale: 'es'}, {locale: 'fr'}];
}

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: ReactNode;
  params: {locale: 'it' | 'en' | 'es' | 'fr'};
}) {
  unstable_setRequestLocale(locale);
  const messages = (await import(`@/messages/${locale}.json`)).default;
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <SWRegister />
      <div className="min-h-dvh flex flex-col">
        <div className="flex-1">{children}</div>
        <NavBar locale={locale} />
      </div>
    </NextIntlClientProvider>
  );
}
