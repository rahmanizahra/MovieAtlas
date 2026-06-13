import { Star } from 'lucide-react';
import { formatRating } from '../utils/format';

interface RatingBadgeProps {
  rating: number;
}

export function RatingBadge({ rating }: RatingBadgeProps) {
  const tone = rating >= 7.5 ? 'text-emerald-300 bg-emerald-400/10' : rating >= 6 ? 'text-amber-300 bg-amber-400/10' : 'text-rose-300 bg-rose-400/10';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${tone}`}>
      <Star aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
      <span>{formatRating(rating)}</span>
    </span>
  );
}
