import Link from 'next/link';

export type Job = {
  id: string;
  title: string;
  price: number;
  distanceKm?: number;
  companyLogo?: string;
  expiration?: string;
  location?: string;
};

export default function JobCard({job, href}:{job: Job; href: string}) {
  return (
    <Link href={href} className="card p-4 flex gap-4 hover:bg-[#17171b] transition-colors">
      <div className="w-12 h-12 rounded-xl bg-[#1A1A1F] flex items-center justify-center overflow-hidden">
        {job.companyLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="logo" src={job.companyLogo} className="w-12 h-12 object-cover" />
        ) : (
          <span className="text-[#7a7a85]">🏢</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold truncate">{job.title}</h3>
          <span className="text-money font-semibold">€{job.price}/h</span>
        </div>
        <div className="text-sm text-[#A2A2AB] flex gap-3 mt-1">
          {job.distanceKm != null && <span>{job.distanceKm} km</span>}
          {job.location && <span>• {job.location}</span>}
          {job.expiration && <span>• {job.expiration}</span>}
        </div>
      </div>
    </Link>
  );
}

