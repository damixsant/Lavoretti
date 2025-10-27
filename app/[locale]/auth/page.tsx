"use client";
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {signInWithGoogle, signOutFirebase, useAuthUser, setPreferredRole} from '@/lib/firebaseClient';
import {useRouter} from 'next/navigation';

export default function AuthPage({params:{locale}}:{params:{locale:string}}) {
  const t = useTranslations();
  const router = useRouter();
  const user = useAuthUser();
  const [role, setRole] = useState<'Company'|'Worker'>('Worker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onContinue = async () => {
    if (!user) {
      // demo: sign in anonymously via Google popup stub
      await signInWithGoogle();
    }
    await setPreferredRole(role);
    router.push(`/${locale}/home`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{t('app.title')}</h1>
        <button className="text-sm text-[#A2A2AB] underline" onClick={() => signOutFirebase()}>Logout</button>
      </div>

      <div className="card p-4 space-y-4">
        <div>
          <label className="block text-sm mb-1">{t('auth.role')}</label>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setRole('Company')} className={`btn ${role==='Company'?'btn-primary':'bg-[#1F1F24] text-[#cfcfd7]'}`}>{t('role.company')}</button>
            <button onClick={() => setRole('Worker')} className={`btn ${role==='Worker'?'btn-primary':'bg-[#1F1F24] text-[#cfcfd7]'}`}>{t('role.worker')}</button>
          </div>
        </div>

        <div className="grid gap-2">
          <input className="input" placeholder={t('auth.email')} value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder={t('auth.password')} value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary w-full" onClick={onContinue}>{t('auth.login')}</button>
        </div>

        <div className="flex items-center gap-2">
          <button className="btn flex-1 bg-[#1F1F24] text-[#cfcfd7]" onClick={onContinue}>{t('auth.continueWithGoogle')}</button>
          <button className="btn flex-1 bg-[#1F1F24] text-[#cfcfd7]" onClick={onContinue}>{t('auth.continueWithApple')}</button>
        </div>
      </div>
    </div>
  );
}

