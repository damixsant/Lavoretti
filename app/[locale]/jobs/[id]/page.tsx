import {getJobById} from '@/lib/sheets';
import ApplyButton from './parts/ApplyButton';

export default async function JobDetails({params:{locale,id}}:{params:{locale:string; id:string}}) {
  const job = await getJobById(id);
  if (!job) {
    return <div className="p-6">Job not found.</div>;
  }
  return (
    <div className="p-6 space-y-4">
      <div className="card p-4 space-y-2">
        <h1 className="text-2xl font-semibold">{job.title}</h1>
        <div className="text-[#A2A2AB]">{job.location}</div>
        <div className="text-money font-semibold">€{job.price}/h</div>
      </div>
      <div className="card p-4">
        <p className="text-[#cfcfd7] whitespace-pre-wrap">{job.description || 'No description'}</p>
      </div>
      <ApplyButton locale={locale} jobId={id} />
    </div>
  );
}

