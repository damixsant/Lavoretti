import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function SettingsPage({params:{locale}}:{params:{locale:string}}) {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="card p-4 flex items-center justify-between">
        <div>Language</div>
        <LanguageSwitcher locale={locale} />
      </div>
      <div className="card p-4 flex items-center justify-between">
        <div>Notifications</div>
        <input type="checkbox" className="w-5 h-5 accent-[#FF7A00]" defaultChecked />
      </div>
    </div>
  );
}

