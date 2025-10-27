import {getReviews} from '@/lib/sheets';

export default async function ReviewsPage() {
  const reviews = await getReviews();
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Reviews</h1>
      <div className="grid gap-3">
        {reviews.map(r => (
          <div key={r.id} className="card p-4">
            <div className="text-sm text-[#A2A2AB]">Rating: {r.rating}/5</div>
            <p className="mt-1">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

