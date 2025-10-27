import {getChats} from '@/lib/sheets';
import ChatBox from './parts/ChatBox';

export default async function ChatPage({params:{locale}}:{params:{locale:string}}) {
  const chats = await getChats();
  const first = chats[0];
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Chat</h1>
      {first ? <ChatBox chatId={first.id} /> : <div className="text-[#A2A2AB]">No chats yet</div>}
    </div>
  );
}

