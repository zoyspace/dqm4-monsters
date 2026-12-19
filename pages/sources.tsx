import { enGameTitle } from '../src/locale'
import { useLocale } from '../src/use-locale'
import { ArrowLeft, Database, ExternalLink } from 'lucide-react'
import { sourceRevision, sourceUrl, spriteSourceUrl } from '../src/model'

export default function Sources() {
  const { t, href } = useLocale()
  return <>
    <a className="back-link" href={href('/')}><ArrowLeft size={16} /> {t('ホーム', 'Home')}</a>
    <div className="page-title"><span className="tool-icon violet"><Database size={25} /></span><div><h1>{t('データ出典・更新履歴', 'Data sources and updates')}</h1></div></div>
    <section className="detail-section panel source-panel">
      <h2>{t('対象作品・出典', 'Game and data sources')}</h2>
      <p>{t('対象作品は『ドラゴンクエストモンスターズ４ 枯れ木の国のビアンカ・フローラ』です。', `This is an unofficial guide to ${enGameTitle}. English data is based on MetalKid/Databases, with translated text for supplemental entries. Some descriptions differ in detail from the Japanese sources.`)}</p>
      <ul className="data-list">
        <li><a href={t('https://www.dragonquest.jp/monsters4/', 'https://www.dragonquest.com/dqmtww')}>{t('SQUARE ENIX 公式サイト', 'Official SQUARE ENIX website')} <ExternalLink size={14} /></a></li>
        <li><a href={sourceUrl}>MetalKid/Databases <ExternalLink size={14} /></a><code>{sourceRevision.slice(0, 12)}</code></li>
        <li><a href={spriteSourceUrl}>{t('モンスターアイコン・スプライト画像', 'Monster icons and sprites')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563429">{t('GameWith 特技一覧', 'GameWith skill list (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563428">{t('GameWith 特性一覧', 'GameWith trait list (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/576477">{t('GameWith マヒャド斬りの効果', 'GameWith Kacrack Slash effect (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563430">{t('GameWith アクセサリー強化特性', 'GameWith accessory enhancement traits (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/591854">{t('GameWith スカウト％アップの効果', 'GameWith scouting rate trait (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/591837">{t('GameWith ？？？キラーの効果', 'GameWith Bossesbane effect (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="https://dqm4.gmnavi.jp/traits/ikarinoizumi/">{t('DQM4 攻略・配合大全 怒りの泉の効果', 'DQM4 guide: anger trait effect (Japanese)')} <ExternalLink size={14} /></a></li>
        <li><a href="/MetalKid-LICENSE.txt">{t('元データの MIT ライセンス', 'MIT licence for source data')}</a></li>
      </ul>
      <p>{t('図鑑番号付きのモンスター580体と、元データに記載の配合850件を掲載しています。出現場所やドロップは収録済みの記録を表示しています。', 'The guide covers 580 numbered monsters and 850 synthesis recipes. Encounter and item drop listings reflect the available records.')}</p>
    </section>
    <section className="detail-section panel source-panel detail-block">
      <h2>{t('更新履歴', 'Update history')}</h2>
      <p><time dateTime="2026-12-12">{t('2026年12月12日', '12 December 2026')}</time>{t('（日本時間）、特技228件・特性310件・アイテム533件の説明を収録。説明文の重複表示を整理し、特技・特性の習得元スキルを追加。', ' (JST): Added descriptions for 228 skills, 310 traits, and 533 items. Removed duplicate effect descriptions and added talent unlock references.')}</p>
      <p><time dateTime="2026-12-07">{t('2026年12月7日', '7 December 2026')}</time>{t('（日本時間）の参照元コミットをもとに、初期版の図鑑・配合・データ集を収録。', ' (JST): Initial catalog, recipes, and game data from the pinned source revision.')}</p>
    </section>
  </>
}
