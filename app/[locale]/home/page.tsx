import JobCard, {Job} from '@/components/JobCard';
import {getJobs} from '@/lib/sheets';
import Link from 'next/link';
import {useTranslations} from 'next-intl';

export default async function HomePage({params:{locale}}:{params:{locale:string}}) {
  const t = useTranslations();
  const jobs = await getJobs();
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t('home.title')}</h1>
        <Link href={`/${locale}/settings`} className="text-sm text-[#A2A2AB] underline">Settings</Link>
      </div>
      <div className="grid gap-3">
        {jobs.map((j: Job) => (
          <JobCard key={j.id} job={j} href={`/${locale}/jobs/${j.id}`} />
        ))}
      </div>
    </div>
  );
}

