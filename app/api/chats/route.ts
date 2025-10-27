import {NextResponse} from 'next/server';
import {addChatMessage, getChats} from '@/lib/sheets';

export async function GET(req: Request) {
  const {searchParams} = new URL(req.url);
  const id = searchParams.get('id');
  const all = await getChats();
  const chat = id ? all.find(c => c.id === id) : all[0];
  return NextResponse.json(chat ?? {id, messages: []});
}

export async function POST(req: Request) {
  const body = await req.json();
  const chat = await addChatMessage(body.id, body.message);
  return NextResponse.json(chat);
}

