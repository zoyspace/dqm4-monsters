import { useEffect, useState, type ReactNode } from 'react'
import { useRouter } from '@void/react'
import { alternatePath, enGameTitle } from '../src/locale'
import { urlChangedEvent, useLocale } from '../src/use-locale'
import { BookOpen, FlaskConical, Layers3, Sparkles } from 'lucide-react'
import { ScrollSlime } from '../src/components/scroll-slime'
import '../src/style.css'

export default function Layout({ children }: { children: ReactNode }) {
  const { locale, t, href } = useLocale()
  const routerUrl = useRouter().url
  const [alternate, setAlternate] = useState(() => alternatePath(routerUrl))
  useEffect(() => {
    const sync = () => setAlternate(alternatePath(new URL(window.location.href)))
    sync()
    const events = [urlChangedEvent, 'popstate', 'hashchange']
    events.forEach((event) => window.addEventListener(event, sync))
    return () => events.forEach((event) => window.removeEventListener(event, sync))
  }, [routerUrl.href])
  const englishLink = locale === 'ja'
  return <>
    <a className="skip-link" href="#content">{t('本文へ移動', 'Skip to content')}</a>
    <header className="site-header">
      <div className="shell header-inner">
        <a href={href('/')} className="brand">
          <span className="brand-mark"><BookOpen size={21} strokeWidth={1.8} /><Sparkles size={11} /></span>
          <span><strong>{t('DQM モンスター図鑑', 'DQM Field Guide')}</strong><small>MONSTER FIELD GUIDE</small></span>
        </a>
        <nav aria-label={t('メインメニュー', 'Main navigation')} className="site-nav">
          <a href={href('/monsters')}><BookOpen size={16} /> {t('図鑑', 'Monsters')}</a>
          <a href={href('/synthesis')}><FlaskConical size={16} /> {t('配合検索', 'Synthesis')}</a>
          <a href={href('/reference/talents')}><Layers3 size={16} /> {t('データ集', 'Data')}</a>
          <a className="language-link" href={alternate} hrefLang={englishLink ? 'en' : 'ja'}
            lang={englishLink ? 'en' : 'ja'} aria-label={englishLink ? 'Switch to English' : '日本語に切り替え'}>
            {englishLink ? 'English' : '日本語'}
          </a>
        </nav>
      </div>
    </header>
    <main id="content" className="shell main-content">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span>{t('ドラゴンクエストモンスターズ４ 非公式攻略データベース', `Unofficial guide to ${enGameTitle}`)}</span>
        <a href={href('/sources')}>{t('データ出典・更新履歴', 'Sources & updates')}</a>
      </div>
    </footer>
    <ScrollSlime />
  </>
}
