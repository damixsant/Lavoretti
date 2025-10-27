type Props = {
  name: string;
  role: 'Company' | 'Worker';
  rating?: number;
  bio?: string;
  photo?: string;
};

export default function ProfileCard({name, role, rating, bio, photo}: Props) {
  return (
    <div className="card p-4 flex gap-4">
      <div className="w-16 h-16 rounded-xl bg-[#1A1A1F] overflow-hidden flex items-center justify-center">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="avatar" src={photo} className="w-full h-full object-cover" />
        ) : (
          <span className="text-2xl">{role === 'Company' ? '🏢' : '👤'}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold truncate">{name}</h3>
          <span className="px-2 py-0.5 rounded-lg bg-[#1F1F24] text-xs text-[#cfcfd7]">{role}</span>
        </div>
        {rating != null && (
          <div className="text-sm text-[#A2A2AB]">⭐ {rating.toFixed(1)}</div>
        )}
        {bio && <p className="text-sm text-[#cfcfd7] line-clamp-2 mt-1">{bio}</p>}
      </div>
    </div>
  );
}

