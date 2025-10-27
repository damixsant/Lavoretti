import ProfileCard from '@/components/ProfileCard';
import {getCurrentUser} from '@/lib/sheets';
import Link from 'next/link';

export default async function ProfilePage({params:{locale}}:{params:{locale:string}}) {
  const user = await getCurrentUser();
  return (
    <div className="p-6 space-y-4">
      <ProfileCard name={user?.name ?? 'Guest'} role={(user?.role ?? 'Worker') as any} rating={user?.rating ?? 4.8} bio={user?.bio ?? 'Benvenuto su Lavoretti'} photo={user?.photo} />
      <div className="grid gap-3">
        <Link href={`/${locale}/reviews`} className="card p-4 flex justify-between">Reviews <span>›</span></Link>
        <Link href={`/${locale}/settings`} className="card p-4 flex justify-between">Settings <span>›</span></Link>
      </div>
    </div>
  );
}

