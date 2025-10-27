import {NextResponse} from 'next/server';
import {createApplication} from '@/lib/sheets';

export async function POST(req: Request) {
  const body = await req.json();
  const jobId = body?.jobId as string;
  if (!jobId) return NextResponse.json({error:'jobId required'}, {status:400});
  const app = await createApplication(jobId);
  return NextResponse.json(app);
}

