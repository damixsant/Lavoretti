import fs from 'fs/promises';
import path from 'path';
import {id as newId} from './utils';

const dataDir = path.join(process.cwd(), 'data');

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const p = path.join(dataDir, file);
    const raw = await fs.readFile(p, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, val: T): Promise<void> {
  const p = path.join(dataDir, file);
  await fs.mkdir(dataDir, {recursive: true});
  await fs.writeFile(p, JSON.stringify(val, null, 2), 'utf8');
}

// Users
export async function getCurrentUser() {
  const users = await readJson<any[]>('users.json', []);
  return users[0] ?? null;
}

// Jobs
export async function getJobs() {
  return readJson<any[]>('jobs.json', [
    {id: '1', title: 'Magazziniere Part-time', price: 12, distanceKm: 3.2, location: 'Milano', expiration: 'Domani'},
    {id: '2', title: 'Dog-sitter pomeridiano', price: 10, distanceKm: 1.1, location: 'Milano', expiration: '3 giorni'}
  ]);
}

export async function getJobById(jobId: string) {
  const jobs = await getJobs();
  return jobs.find(j => j.id === jobId);
}

// Applications
export async function createApplication(jobId: string, userId = 'user-1') {
  const apps = await readJson<any[]>('applications.json', []);
  const app = {id: newId(), jobId, userId, status: 'applied', date: new Date().toISOString()};
  apps.push(app);
  await writeJson('applications.json', apps);
  return app;
}

// Reviews
export async function getReviews() {
  return readJson<any[]>('reviews.json', []);
}

// Chats
export async function getChats() {
  return readJson<any[]>('chats.json', [{id:'chat-1', user1:'user-1', user2:'user-2', messages: []}]);
}

export async function addChatMessage(id: string, text: string) {
  const chats = await readJson<any[]>('chats.json', []);
  let chat = chats.find(c => c.id === id);
  if (!chat) { chat = {id, messages: []}; chats.push(chat); }
  chat.messages.push({author: 'user-1', text, date: new Date().toISOString()});
  await writeJson('chats.json', chats);
  return chat;
}

// Payments
export async function recordPayment(entry: any) {
  const payments = await readJson<any[]>('payments.json', []);
  payments.push(entry);
  await writeJson('payments.json', payments);
  return entry;
}

