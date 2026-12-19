import { useLocale } from '../use-locale'

export function StatStars({ rating }: { rating: number | null }) {
  const { t } = useLocale()
  if (rating === null) return null

  return <span className="stat-stars" role="img" aria-label={t(`5段階中${rating}`, `${rating} out of 5`)}>
    <span className="stat-stars-filled" aria-hidden="true">{'★'.repeat(rating)}</span>
    <span aria-hidden="true">{'☆'.repeat(5 - rating)}</span>
  </span>
}
