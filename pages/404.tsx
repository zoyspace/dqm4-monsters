import { useLocale } from '../src/use-locale'
import { ButtonLink } from '../src/components/button'

export default function NotFound() {
  const { t, href } = useLocale()
  return <div className="empty panel detail-block"><h1>{t('ページが見つかりません', 'Page not found')}</h1><ButtonLink href={href('/')}>{t('ホームへ戻る', 'Back to home')}</ButtonLink></div>
}
