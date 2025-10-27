import JobCard, {Job} from '@/components/JobCard';
import {getJobs} from '@/lib/sheets';

export default async function JobsPage({params:{locale}}:{params:{locale:string}}) {
  const jobs = await getJobs();
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Jobs</h1>
      <div className="grid gap-3">
        {jobs.map((j: Job) => (
          <JobCard key={j.id} job={j} href={`/${locale}/jobs/${j.id}`} />
        ))}
      </div>
    </div>
  );
}

