"use client";
import {usePathname} from 'next/navigation';
import Link from 'next/link';

const locales = ['it','en','es','fr'] as const;

export default function LanguageSwitcher({locale}:{locale: string}) {
  const pathname = usePathname();
  const rest = pathname?.split('/').slice(2).join('/') ?? '';
  return (
    <div className="flex gap-2">
      {locales.map(l => (
        <Link key={l} href={`/${l}/${rest}`} className={`px-2 py-1 rounded-lg ${l===locale? 'bg-accent text-black' : 'bg-[#1F1F24] text-[#cfcfd7]'}`}>{l.toUpperCase()}</Link>
      ))}
    </div>
  );
}

