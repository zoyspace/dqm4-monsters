import { ArrowLeft, Database, ExternalLink } from 'lucide-react'
import { sourceRevision, sourceUrl, spriteSourceUrl } from '../src/model'

export default function Sources() {
  return <>
    <a className="back-link" href="/"><ArrowLeft size={16} /> ホーム</a>
    <div className="page-title"><span className="tool-icon violet"><Database size={25} /></span><div><h1>データ出典・更新履歴</h1></div></div>
    <section className="detail-section panel source-panel">
      <h2>対象作品・出典</h2>
      <p>対象作品は『ドラゴンクエストモンスターズ４ 枯れ木の国のビアンカ・フローラ』です。</p>
      <ul className="data-list">
        <li><a href="https://www.dragonquest.jp/monsters4/">SQUARE ENIX 公式サイト <ExternalLink size={14} /></a></li>
        <li><a href={sourceUrl}>MetalKid/Databases <ExternalLink size={14} /></a><code>{sourceRevision.slice(0, 12)}</code></li>
        <li><a href={spriteSourceUrl}>モンスターアイコン・スプライト画像 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563429">GameWith 特技一覧 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563428">GameWith 特性一覧 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/576477">GameWith マヒャド斬りの効果 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/563430">GameWith アクセサリー強化特性 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/591854">GameWith スカウト％アップの効果 <ExternalLink size={14} /></a></li>
        <li><a href="https://gamewith.jp/monsters4/591837">GameWith ？？？キラーの効果 <ExternalLink size={14} /></a></li>
        <li><a href="https://dqm4.gmnavi.jp/traits/ikarinoizumi/">DQM4 攻略・配合大全 怒りの泉の効果 <ExternalLink size={14} /></a></li>
        <li><a href="/MetalKid-LICENSE.txt">元データの MIT ライセンス</a></li>
      </ul>
      <p>図鑑番号付きのモンスター580体と、元データに記載の配合850件を掲載しています。出現場所やドロップは収録済みの記録を表示しています。</p>
    </section>
    <section className="detail-section panel source-panel detail-block">
      <h2>更新履歴</h2>
      <p><time dateTime="2026-12-12">2026年12月12日</time>（日本時間）、特技228件・特性310件・アイテム533件の説明を収録。説明文の重複表示を整理し、特技・特性の習得元スキルを追加。</p>
      <p><time dateTime="2026-12-07">2026年12月7日</time>（日本時間）の参照元コミットをもとに、初期版の図鑑・配合・データ集を収録。</p>
    </section>
  </>
}
