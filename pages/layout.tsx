import type { ReactNode } from 'react'
import { BookOpen, FlaskConical, Layers3, Sparkles } from 'lucide-react'
import { ScrollSlime } from '../src/components/scroll-slime'
import '../src/style.css'

export default function Layout({ children }: { children: ReactNode }) {
  return <>
    <a className="skip-link" href="#content">本文へ移動</a>
    <header className="site-header">
      <div className="shell header-inner">
        <a href="/" className="brand">
          <span className="brand-mark"><BookOpen size={21} strokeWidth={1.8} /><Sparkles size={11} /></span>
          <span><strong>DQM モンスター図鑑</strong><small>MONSTER FIELD GUIDE</small></span>
        </a>
        <nav aria-label="メインメニュー" className="site-nav">
          <a href="/monsters"><BookOpen size={16} /> 図鑑</a>
          <a href="/synthesis"><FlaskConical size={16} /> 配合検索</a>
          <a href="/reference/talents"><Layers3 size={16} /> データ集</a>
        </nav>
      </div>
    </header>
    <main id="content" className="shell main-content">{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span>ドラゴンクエストモンスターズ４ 非公式攻略データベース</span>
        <a href="/sources">データ出典・更新履歴</a>
      </div>
    </footer>
    <ScrollSlime />
  </>
}
