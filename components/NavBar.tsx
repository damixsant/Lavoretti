"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import clsx from 'classnames';

type Props = { locale: string };

const items = [
  {href: 'home', labelKey: 'nav.home', icon: '🏠'},
  {href: 'jobs', labelKey: 'nav.jobs', icon: '🧰'},
  {href: 'chat', labelKey: 'nav.chat', icon: '💬'},
  {href: 'profile', labelKey: 'nav.profile', icon: '👤'},
  {href: 'payments', labelKey: 'nav.payments', icon: '💳'}
];

export default function NavBar({locale}: Props) {
  const t = useTranslations();
  const pathname = usePathname();
  return (
    <nav className="sticky bottom-0 z-50 border-t border-[#1E1E22] bg-[#0E0E10]/90 backdrop-blur card">
      <ul className="grid grid-cols-5">
        {items.map((it) => {
          const href = `/${locale}/${it.href}`;
          const active = pathname?.startsWith(href);
          return (
            <li key={it.href} className="">
              <Link href={href} className={clsx('flex flex-col items-center py-2 text-sm', active ? 'text-accent' : 'text-[#A2A2AB]')}
              >
                <span className="text-lg" aria-hidden>{it.icon}</span>
                <span>{t(it.labelKey as any)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

