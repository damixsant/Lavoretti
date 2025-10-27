import {NextResponse} from 'next/server';
import {getJobs} from '@/lib/sheets';

export async function GET() {
  const jobs = await getJobs();
  return NextResponse.json(jobs);
}

