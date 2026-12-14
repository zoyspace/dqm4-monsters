export function StatStars({ rating }: { rating: number | null }) {
  if (rating === null) return null

  return <span className="stat-stars" role="img" aria-label={`5段階中${rating}`}>
    <span className="stat-stars-filled" aria-hidden="true">{'★'.repeat(rating)}</span>
    <span aria-hidden="true">{'☆'.repeat(5 - rating)}</span>
  </span>
}
