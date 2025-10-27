"use client";
import {useEffect, useRef, useState} from 'react';

type Message = {author: string; text: string; date: string};

export default function ChatBox({chatId}:{chatId:string}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const load = async () => {
      const res = await fetch(`/api/chats?id=${chatId}`);
      const data = await res.json();
      setMessages(data.messages ?? []);
    };
    load();
  }, [chatId]);
  useEffect(() => { endRef.current?.scrollIntoView({behavior:'smooth'}); }, [messages]);
  const send = async () => {
    if (!text.trim()) return;
    const res = await fetch('/api/chats', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({id: chatId, message: text})});
    const data = await res.json();
    setMessages(data.messages);
    setText('');
  };
  return (
    <div className="card p-4 h-[60dvh] flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map((m, i) => (
          <div key={i} className="bg-[#1F1F24] rounded-xl px-3 py-2 w-fit max-w-[80%]">{m.text}</div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="mt-3 flex gap-2">
        <input className="input" placeholder="Message" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} />
        <button className="btn btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}

