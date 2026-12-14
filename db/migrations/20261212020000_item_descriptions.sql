-- Japanese summaries of the pinned MetalKid Item.csv, with item 122 cross-checked against GameWith.
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のHPを30回復する。"}') WHERE kind = 'items' AND id = 1;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のHPを60回復する。"}') WHERE kind = 'items' AND id = 2;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方全体のHPを50〜60回復する。"}') WHERE kind = 'items' AND id = 3;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のMPを10回復する。"}') WHERE kind = 'items' AND id = 4;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の毒・猛毒を治す。"}') WHERE kind = 'items' AND id = 5;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のマヒを治す。"}') WHERE kind = 'items' AND id = 6;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の混乱・眠りを治す。"}') WHERE kind = 'items' AND id = 7;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘中に投げつけて敵1体に小ダメージ。"}') WHERE kind = 'items' AND id = 8;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘中に投げつけて敵1体に小ダメージ。"}') WHERE kind = 'items' AND id = 9;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵1体に小ダメージ。メタル系にも有効。"}') WHERE kind = 'items' AND id = 10;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率がごくわずかに上がる。"}') WHERE kind = 'items' AND id = 11;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が少し上がる。"}') WHERE kind = 'items' AND id = 12;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率がごくわずかに上がる。相手は毒状態になる。"}') WHERE kind = 'items' AND id = 13;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が上がり、ランダムな効果も発生する。"}') WHERE kind = 'items' AND id = 14;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の最大HPを3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 15;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の最大MPを3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 16;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の攻撃力を3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 17;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の守備力を3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 18;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のすばやさを3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 19;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のかしこさを3上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 20;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のスキルポイントを3増やす。上限は999。"}') WHERE kind = 'items' AND id = 21;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のレベルを1上げる。"}') WHERE kind = 'items' AND id = 22;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「ふつう」に変える。能力がバランスよく伸びる。"}') WHERE kind = 'items' AND id = 23;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「じょうねつか」に変える。最大MPが特に伸びやすい。"}') WHERE kind = 'items' AND id = 24;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「きまぐれ」に変える。最大HPと守備力が伸びやすい。"}') WHERE kind = 'items' AND id = 25;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体をSサイズに変更する。"}') WHERE kind = 'items' AND id = 26;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体をLサイズに変更する。"}') WHERE kind = 'items' AND id = 27;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"銅を含む鉱石。"}') WHERE kind = 'items' AND id = 28;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"鉄を含む鉱石。"}') WHERE kind = 'items' AND id = 29;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"漬け物などの重しに使える重い石。"}') WHERE kind = 'items' AND id = 30;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"研磨に使う細かな砂。"}') WHERE kind = 'items' AND id = 31;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"不思議な性質を持つ草。"}') WHERE kind = 'items' AND id = 32;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"風で抜け落ちた鳥の羽。"}') WHERE kind = 'items' AND id = 33;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"丈夫な獣の皮。"}') WHERE kind = 'items' AND id = 34;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"爪ほどの大きさの小さな鱗。"}') WHERE kind = 'items' AND id = 35;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"野生の獣の丈夫な骨。"}') WHERE kind = 'items' AND id = 36;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"スライムのように震えるゼリー。"}') WHERE kind = 'items' AND id = 37;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"革のような質感のコウモリの羽。"}') WHERE kind = 'items' AND id = 38;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"ガマから採れる油。"}') WHERE kind = 'items' AND id = 39;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"見た目以上に重い金属。"}') WHERE kind = 'items' AND id = 40;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"柔らかくふわふわした羊の毛。"}') WHERE kind = 'items' AND id = 41;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"雷の力で生まれた結晶の玉。"}') WHERE kind = 'items' AND id = 42;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"魔力を宿す土。"}') WHERE kind = 'items' AND id = 43;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"鏡のように光を反射する石。"}') WHERE kind = 'items' AND id = 44;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"赤く輝く石。"}') WHERE kind = 'items' AND id = 45;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"黄色く輝く石。"}') WHERE kind = 'items' AND id = 46;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"緑色に輝く石。"}') WHERE kind = 'items' AND id = 47;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"紫色に輝く石。"}') WHERE kind = 'items' AND id = 48;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"乳白色の真珠。"}') WHERE kind = 'items' AND id = 49;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"細長く整った木の枝。"}') WHERE kind = 'items' AND id = 50;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"冬の冷気をまとう木の枝。"}') WHERE kind = 'items' AND id = 51;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"ふわふわした上質な綿草。"}') WHERE kind = 'items' AND id = 52;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"妖精が育てる綿花。"}') WHERE kind = 'items' AND id = 53;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"潮の香りがする草。"}') WHERE kind = 'items' AND id = 54;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"液体のようにしなやかな不思議な糸。"}') WHERE kind = 'items' AND id = 55;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"保温性のあるふさふさした毛皮。"}') WHERE kind = 'items' AND id = 56;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"砂浜に打ち上げられた白い貝殻。"}') WHERE kind = 'items' AND id = 57;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"冷たく澄んだ湧き水。"}') WHERE kind = 'items' AND id = 58;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"月明かりの下で光る木の樹液。"}') WHERE kind = 'items' AND id = 59;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"ヘビが脱皮したあとの殻。"}') WHERE kind = 'items' AND id = 60;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"美しい姿をしたキノコ。"}') WHERE kind = 'items' AND id = 61;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"魔力で燃え続ける火種。"}') WHERE kind = 'items' AND id = 62;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"集めるとメダル交換所で報酬と交換できる。"}') WHERE kind = 'items' AND id = 63;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「息吹」を習得する。"}') WHERE kind = 'items' AND id = 64;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘10回分の獲得経験値とゴールドが1.5倍。同系統の道具とは重複しない。"}') WHERE kind = 'items' AND id = 65;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPが少し上がる。"}') WHERE kind = 'items' AND id = 66;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPが少し上がる。"}') WHERE kind = 'items' AND id = 67;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力が少し上がる。"}') WHERE kind = 'items' AND id = 68;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とすばやさが少し上がる。"}') WHERE kind = 'items' AND id = 69;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"小さく薄いカメの甲羅。"}') WHERE kind = 'items' AND id = 70;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"知恵を求める気持ちを呼び起こす草。"}') WHERE kind = 'items' AND id = 71;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"海辺に生える不思議な海草。"}') WHERE kind = 'items' AND id = 73;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"青く輝く石。"}') WHERE kind = 'items' AND id = 74;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"手を伸ばすとよけるように揺れる軽い草。"}') WHERE kind = 'items' AND id = 77;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"夜のように黒く染まった布。"}') WHERE kind = 'items' AND id = 78;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"プラチナを含む希少な鉱石。"}') WHERE kind = 'items' AND id = 79;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"魔獣から得られる丈夫な皮。"}') WHERE kind = 'items' AND id = 81;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"育つにつれて光を放つ草。"}') WHERE kind = 'items' AND id = 82;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"光を受けて輝くチョウの羽。"}') WHERE kind = 'items' AND id = 86;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"鮮やかな赤色のサンゴ。"}') WHERE kind = 'items' AND id = 87;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"妖精の魔力を宿した石。"}') WHERE kind = 'items' AND id = 89;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"買い物などに使うゲーム内通貨。"}') WHERE kind = 'items' AND id = 90;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のHPを120回復する。"}') WHERE kind = 'items' AND id = 91;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のHPを240回復する。"}') WHERE kind = 'items' AND id = 92;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方全体のHPを100〜120回復する。"}') WHERE kind = 'items' AND id = 93;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のMPを30回復する。"}') WHERE kind = 'items' AND id = 94;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のMPを90回復する。"}') WHERE kind = 'items' AND id = 95;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のMPを全回復する。"}') WHERE kind = 'items' AND id = 96;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘不能の味方1体を蘇生させ、HPを半分まで回復する。"}') WHERE kind = 'items' AND id = 97;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘不能の味方全員を蘇生させ、パーティ全体のHPとMPを全回復する。"}') WHERE kind = 'items' AND id = 98;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の状態異常を治す。"}') WHERE kind = 'items' AND id = 99;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"2〜5ターンの間、味方1体の攻撃力を大きく上げる。"}') WHERE kind = 'items' AND id = 100;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"2〜5ターンの間、敵1体の攻撃力を大きく下げる。"}') WHERE kind = 'items' AND id = 101;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、味方1体の守備力を大きく上げる。"}') WHERE kind = 'items' AND id = 102;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、敵1体の守備力を大きく下げる。"}') WHERE kind = 'items' AND id = 103;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、味方1体のすばやさを大きく上げる。"}') WHERE kind = 'items' AND id = 104;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、敵1体のすばやさを大きく下げる。"}') WHERE kind = 'items' AND id = 105;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、味方1体のかしこさを大きく上げる。"}') WHERE kind = 'items' AND id = 106;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、敵1体のかしこさを大きく下げる。"}') WHERE kind = 'items' AND id = 107;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"4〜7ターンの間、味方1体が受けるブレスダメージを軽減する。"}') WHERE kind = 'items' AND id = 108;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵1体の呪文を封じる。"}') WHERE kind = 'items' AND id = 109;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵1体にさまざまな弱体効果を与える。"}') WHERE kind = 'items' AND id = 110;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵1体に爆発でダメージを与える。威力は相手の即死耐性に左右される。"}') WHERE kind = 'items' AND id = 111;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が上がる。"}') WHERE kind = 'items' AND id = 112;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が大きく上がる。"}') WHERE kind = 'items' AND id = 113;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が非常に大きく上がる。"}') WHERE kind = 'items' AND id = 114;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率がごくわずかに上がる。対象のレベルを一度だけ上げられる。"}') WHERE kind = 'items' AND id = 115;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"敵モンスターに与えると、仲間になる確率が上がる。ランダムな効果が発生し、状態異常を起こすこともある。"}') WHERE kind = 'items' AND id = 116;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"スカウトパーク専用のエサ。与えたモンスターが仲間になる確率を大きく上げる。"}') WHERE kind = 'items' AND id = 117;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の最大HPを10上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 118;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の最大MPを10上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 119;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の攻撃力を10上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 120;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体の守備力を10上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 121;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のすばやさを10上げる。種族ごとの上限まで。","descriptionSource":"https://gamewith.jp/monsters4/592360"}') WHERE kind = 'items' AND id = 122;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のかしこさを10上げる。種族ごとの上限まで。"}') WHERE kind = 'items' AND id = 123;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"味方1体のスキルポイントを10増やす。上限は999。"}') WHERE kind = 'items' AND id = 124;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「がんばりや」に変える。最大HPが特に伸びやすい。"}') WHERE kind = 'items' AND id = 125;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「ゆうかん」に変える。攻撃力が特に伸びやすい。"}') WHERE kind = 'items' AND id = 126;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「まけずぎらい」に変える。守備力が特に伸びやすい。"}') WHERE kind = 'items' AND id = 127;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「せっきょくてき」に変える。最大MPとすばやさが伸びやすい。"}') WHERE kind = 'items' AND id = 128;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「れいせい」に変える。かしこさが特に伸びやすい。"}') WHERE kind = 'items' AND id = 129;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「いのちしらず」に変える。攻撃力とすばやさが伸びやすい。"}') WHERE kind = 'items' AND id = 130;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「ちょとつもうしん」に変える。すばやさが特に伸びやすい。"}') WHERE kind = 'items' AND id = 131;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「らくてんか」に変える。最大HPと攻撃力が伸びやすい。"}') WHERE kind = 'items' AND id = 132;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「にんじょうか」に変える。守備力とかしこさが伸びやすい。"}') WHERE kind = 'items' AND id = 133;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"性格を「たかびしゃ」に変える。最大MPとかしこさが伸びやすい。"}') WHERE kind = 'items' AND id = 134;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"モンスターから得られる鋭い爪。"}') WHERE kind = 'items' AND id = 135;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"非常に硬い伝説の金属。"}') WHERE kind = 'items' AND id = 136;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"長い時の流れを経てできた結晶。"}') WHERE kind = 'items' AND id = 137;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"光を吸い込むほど色の深い宝石。"}') WHERE kind = 'items' AND id = 138;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"多彩な色を宿す希少な宝石。"}') WHERE kind = 'items' AND id = 139;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"異界に生える、たそがれ色の木の枝。"}') WHERE kind = 'items' AND id = 140;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"虹色に輝く布。"}') WHERE kind = 'items' AND id = 141;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"火に強い竜の皮。"}') WHERE kind = 'items' AND id = 142;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"キングスライムの頭にふさわしい王冠。"}') WHERE kind = 'items' AND id = 143;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"呪いを清める力がある灰。"}') WHERE kind = 'items' AND id = 144;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"天使の力を宿した液体。"}') WHERE kind = 'items' AND id = 145;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"ミスリルを含む希少な鉱石。"}') WHERE kind = 'items' AND id = 146;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"強い光を放つ神聖な石。"}') WHERE kind = 'items' AND id = 147;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"情熱を思わせる赤い宝石。"}') WHERE kind = 'items' AND id = 148;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"感覚を研ぎ澄ませる青い宝石。"}') WHERE kind = 'items' AND id = 149;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"幸運を呼ぶとされる黄色い宝石。"}') WHERE kind = 'items' AND id = 150;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"心を落ち着かせる緑の宝石。"}') WHERE kind = 'items' AND id = 151;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"美的感覚を刺激する紫の宝石。"}') WHERE kind = 'items' AND id = 152;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"魔力を宿した木材。"}') WHERE kind = 'items' AND id = 153;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"魔界に生えるとされる真っ黒な木の枝。"}') WHERE kind = 'items' AND id = 154;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"ドラゴンの角。"}') WHERE kind = 'items' AND id = 155;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"沈没船の赤い扉を開ける鍵。"}') WHERE kind = 'items' AND id = 156;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"沈没船の鉄格子の扉を開ける鍵。"}') WHERE kind = 'items' AND id = 157;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"宝箱を開ける順番の手がかり。最初はベッド近くの簡素な箱、3番目はほかの箱と別の向きを向いた箱。豪華な箱は続けて開ける。"}') WHERE kind = 'items' AND id = 158;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"宝箱を開ける順番の手がかり。4番目は3番目の箱から最も遠い箱。最後は最初の箱の向かい側にある箱。"}') WHERE kind = 'items' AND id = 159;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「火の心」を習得する。"}') WHERE kind = 'items' AND id = 160;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「火の極意」を習得する。"}') WHERE kind = 'items' AND id = 161;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「水の心」を習得する。"}') WHERE kind = 'items' AND id = 162;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「水の極意」を習得する。"}') WHERE kind = 'items' AND id = 163;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風の心」を習得する。"}') WHERE kind = 'items' AND id = 164;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風の極意」を習得する。"}') WHERE kind = 'items' AND id = 165;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「地の心」を習得する。"}') WHERE kind = 'items' AND id = 166;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「地の極意」を習得する。"}') WHERE kind = 'items' AND id = 167;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「爆発の心」を習得する。"}') WHERE kind = 'items' AND id = 168;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「爆発の極意」を習得する。"}') WHERE kind = 'items' AND id = 169;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「氷結の心」を習得する。"}') WHERE kind = 'items' AND id = 170;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「氷結の極意」を習得する。"}') WHERE kind = 'items' AND id = 171;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「電撃の心」を習得する。"}') WHERE kind = 'items' AND id = 172;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「電撃の極意」を習得する。"}') WHERE kind = 'items' AND id = 173;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「光の心」を習得する。"}') WHERE kind = 'items' AND id = 174;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「光の極意」を習得する。"}') WHERE kind = 'items' AND id = 175;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇の心」を習得する。"}') WHERE kind = 'items' AND id = 176;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇の極意」を習得する。"}') WHERE kind = 'items' AND id = 177;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「火炎」を習得する。"}') WHERE kind = 'items' AND id = 178;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「獄炎」を習得する。"}') WHERE kind = 'items' AND id = 179;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「吹雪」を習得する。"}') WHERE kind = 'items' AND id = 180;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「氷獄」を習得する。"}') WHERE kind = 'items' AND id = 181;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ブレスマスター」を習得する。"}') WHERE kind = 'items' AND id = 182;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ダンサー」を習得する。"}') WHERE kind = 'items' AND id = 183;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「エンターテイナー」を習得する。"}') WHERE kind = 'items' AND id = 184;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スラフォース」を習得する。"}') WHERE kind = 'items' AND id = 185;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ドラゴンソウル」を習得する。"}') WHERE kind = 'items' AND id = 186;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アンデッド」を習得する。"}') WHERE kind = 'items' AND id = 187;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「むしのしらせ」を習得する。"}') WHERE kind = 'items' AND id = 188;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「いしあたま」を習得する。"}') WHERE kind = 'items' AND id = 189;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「けもの道」を習得する。"}') WHERE kind = 'items' AND id = 190;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「悪魔のささやき」を習得する。"}') WHERE kind = 'items' AND id = 191;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「つむじ風」を習得する。"}') WHERE kind = 'items' AND id = 192;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ナチュラル」を習得する。"}') WHERE kind = 'items' AND id = 193;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「みずげい」を習得する。"}') WHERE kind = 'items' AND id = 194;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「レッドソード」を習得する。"}') WHERE kind = 'items' AND id = 195;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ブルーソード」を習得する。"}') WHERE kind = 'items' AND id = 196;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グリーンソード」を習得する。"}') WHERE kind = 'items' AND id = 197;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「イエローソード」を習得する。"}') WHERE kind = 'items' AND id = 198;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スリラー」を習得する。"}') WHERE kind = 'items' AND id = 199;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「カース」を習得する。"}') WHERE kind = 'items' AND id = 200;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「しんそく」を習得する。"}') WHERE kind = 'items' AND id = 201;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「キューピット」を習得する。"}') WHERE kind = 'items' AND id = 202;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「火遊び」を習得する。"}') WHERE kind = 'items' AND id = 203;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ヘドロ」を習得する。"}') WHERE kind = 'items' AND id = 204;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ちからもち」を習得する。"}') WHERE kind = 'items' AND id = 205;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「あばれんぼう」を習得する。"}') WHERE kind = 'items' AND id = 206;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「バンデッド」を習得する。"}') WHERE kind = 'items' AND id = 207;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ウォリアー」を習得する。"}') WHERE kind = 'items' AND id = 208;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「武術」を習得する。"}') WHERE kind = 'items' AND id = 209;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「魔術」を習得する。"}') WHERE kind = 'items' AND id = 210;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「剣術」を習得する。"}') WHERE kind = 'items' AND id = 211;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「騎士道」を習得する。"}') WHERE kind = 'items' AND id = 212;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ぬすっと」を習得する。"}') WHERE kind = 'items' AND id = 213;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スイート」を習得する。"}') WHERE kind = 'items' AND id = 214;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「トロピカル」を習得する。"}') WHERE kind = 'items' AND id = 215;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ヌメヌメ」を習得する。"}') WHERE kind = 'items' AND id = 216;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アサシン」を習得する。"}') WHERE kind = 'items' AND id = 217;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「巨漢」を習得する。"}') WHERE kind = 'items' AND id = 218;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「じこぎせい」を習得する。"}') WHERE kind = 'items' AND id = 219;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かがくしゃ」を習得する。"}') WHERE kind = 'items' AND id = 220;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「いたずら」を習得する。"}') WHERE kind = 'items' AND id = 221;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「和心」を習得する。"}') WHERE kind = 'items' AND id = 222;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「プリンス」を習得する。"}') WHERE kind = 'items' AND id = 223;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「プリンセス」を習得する。"}') WHERE kind = 'items' AND id = 224;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「一番槍」を習得する。"}') WHERE kind = 'items' AND id = 225;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かけだし術士」を習得する。"}') WHERE kind = 'items' AND id = 226;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ダークファイター」を習得する。"}') WHERE kind = 'items' AND id = 227;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「竜の心得」を習得する。"}') WHERE kind = 'items' AND id = 228;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風の舞」を習得する。"}') WHERE kind = 'items' AND id = 229;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＨＰ回復」を習得する。"}') WHERE kind = 'items' AND id = 230;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「異常回復」を習得する。"}') WHERE kind = 'items' AND id = 231;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「妖精」を習得する。"}') WHERE kind = 'items' AND id = 232;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「睡魔」を習得する。"}') WHERE kind = 'items' AND id = 233;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「毒舌」を習得する。"}') WHERE kind = 'items' AND id = 234;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「パニック」を習得する。"}') WHERE kind = 'items' AND id = 235;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「奇襲」を習得する。"}') WHERE kind = 'items' AND id = 236;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スタン」を習得する。"}') WHERE kind = 'items' AND id = 237;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アッパー」を習得する。"}') WHERE kind = 'items' AND id = 238;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ダウナー」を習得する。"}') WHERE kind = 'items' AND id = 239;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「サポーター」を習得する。"}') WHERE kind = 'items' AND id = 240;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アンチブレス」を習得する。"}') WHERE kind = 'items' AND id = 241;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アンチスペル」を習得する。"}') WHERE kind = 'items' AND id = 242;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ぼうぎょ」を習得する。"}') WHERE kind = 'items' AND id = 243;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「てっぺき」を習得する。"}') WHERE kind = 'items' AND id = 244;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ジャマー」を習得する。"}') WHERE kind = 'items' AND id = 245;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「トリッキー」を習得する。"}') WHERE kind = 'items' AND id = 246;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「みわく」を習得する。"}') WHERE kind = 'items' AND id = 247;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「あくしゅう」を習得する。"}') WHERE kind = 'items' AND id = 248;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「パワぷる」を習得する。"}') WHERE kind = 'items' AND id = 249;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ドラゴンレイジ」を習得する。"}') WHERE kind = 'items' AND id = 250;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「自然児」を習得する。"}') WHERE kind = 'items' AND id = 251;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「魔の手」を習得する。"}') WHERE kind = 'items' AND id = 252;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「悪霊」を習得する。"}') WHERE kind = 'items' AND id = 253;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かたぶつ」を習得する。"}') WHERE kind = 'items' AND id = 254;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「まどう」を習得する。"}') WHERE kind = 'items' AND id = 255;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇戦士」を習得する。"}') WHERE kind = 'items' AND id = 256;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ソーサラー」を習得する。"}') WHERE kind = 'items' AND id = 257;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「インテリ」を習得する。"}') WHERE kind = 'items' AND id = 258;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「破天荒」を習得する。"}') WHERE kind = 'items' AND id = 259;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ごうけつ」を習得する。"}') WHERE kind = 'items' AND id = 260;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「クラッシャー」を習得する。"}') WHERE kind = 'items' AND id = 261;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「マッスル」を習得する。"}') WHERE kind = 'items' AND id = 262;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「サムライ」を習得する。"}') WHERE kind = 'items' AND id = 263;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「剣闘士」を習得する。"}') WHERE kind = 'items' AND id = 264;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「マッドキラー」を習得する。"}') WHERE kind = 'items' AND id = 265;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ジェネラル」を習得する。"}') WHERE kind = 'items' AND id = 266;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スレイヤー」を習得する。"}') WHERE kind = 'items' AND id = 267;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇討ち」を習得する。"}') WHERE kind = 'items' AND id = 268;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「デストロイ」を習得する。"}') WHERE kind = 'items' AND id = 269;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「呼吸術」を習得する。"}') WHERE kind = 'items' AND id = 270;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「フレア」を習得する。"}') WHERE kind = 'items' AND id = 271;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アイスバーン」を習得する。"}') WHERE kind = 'items' AND id = 272;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「きりきり舞」を習得する。"}') WHERE kind = 'items' AND id = 273;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「カーニバル」を習得する。"}') WHERE kind = 'items' AND id = 274;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ロックスター」を習得する。"}') WHERE kind = 'items' AND id = 275;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ポップスター」を習得する。"}') WHERE kind = 'items' AND id = 276;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「烈火」を習得する。"}') WHERE kind = 'items' AND id = 277;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「熱狂」を習得する。"}') WHERE kind = 'items' AND id = 278;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「バーニング」を習得する。"}') WHERE kind = 'items' AND id = 279;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「業火」を習得する。"}') WHERE kind = 'items' AND id = 280;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「フリーズ」を習得する。"}') WHERE kind = 'items' AND id = 281;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「魔氷壁」を習得する。"}') WHERE kind = 'items' AND id = 282;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「暗闇」を習得する。"}') WHERE kind = 'items' AND id = 283;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ダークホース」を習得する。"}') WHERE kind = 'items' AND id = 284;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「邪悪」を習得する。"}') WHERE kind = 'items' AND id = 285;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「カオス」を習得する。"}') WHERE kind = 'items' AND id = 286;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神聖」を習得する。"}') WHERE kind = 'items' AND id = 287;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ゴージャス」を習得する。"}') WHERE kind = 'items' AND id = 288;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「カリスマ」を習得する。"}') WHERE kind = 'items' AND id = 289;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アイドル」を習得する。"}') WHERE kind = 'items' AND id = 290;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神の使い」を習得する。"}') WHERE kind = 'items' AND id = 291;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スパークル」を習得する。"}') WHERE kind = 'items' AND id = 292;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「王道」を習得する。"}') WHERE kind = 'items' AND id = 293;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ヒーロー」を習得する。"}') WHERE kind = 'items' AND id = 294;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ライトニング」を習得する。"}') WHERE kind = 'items' AND id = 295;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風の加護」を習得する。"}') WHERE kind = 'items' AND id = 296;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ふうらいぼう」を習得する。"}') WHERE kind = 'items' AND id = 297;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「暴風」を習得する。"}') WHERE kind = 'items' AND id = 298;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ボマー」を習得する。"}') WHERE kind = 'items' AND id = 299;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ストーム」を習得する。"}') WHERE kind = 'items' AND id = 300;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「水兵」を習得する。"}') WHERE kind = 'items' AND id = 301;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「水の安らぎ」を習得する。"}') WHERE kind = 'items' AND id = 302;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「深海」を習得する。"}') WHERE kind = 'items' AND id = 303;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「一文字」を習得する。"}') WHERE kind = 'items' AND id = 304;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ミステリアス」を習得する。"}') WHERE kind = 'items' AND id = 305;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「アクロバット」を習得する。"}') WHERE kind = 'items' AND id = 306;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「エスパー」を習得する。"}') WHERE kind = 'items' AND id = 307;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ジャスティス」を習得する。"}') WHERE kind = 'items' AND id = 308;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「つめたいまなざし」を習得する。"}') WHERE kind = 'items' AND id = 309;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「怨念」を習得する。"}') WHERE kind = 'items' AND id = 310;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ワイルド」を習得する。"}') WHERE kind = 'items' AND id = 311;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ゆうき」を習得する。"}') WHERE kind = 'items' AND id = 312;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ヘビー級」を習得する。"}') WHERE kind = 'items' AND id = 313;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ましょう」を習得する。"}') WHERE kind = 'items' AND id = 314;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「イリュージョン」を習得する。"}') WHERE kind = 'items' AND id = 315;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「くせもの」を習得する。"}') WHERE kind = 'items' AND id = 316;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「プレデター」を習得する。"}') WHERE kind = 'items' AND id = 317;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「慈愛」を習得する。"}') WHERE kind = 'items' AND id = 318;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「全体回復」を習得する。"}') WHERE kind = 'items' AND id = 319;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ヴェノム」を習得する。"}') WHERE kind = 'items' AND id = 320;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「呪縛」を習得する。"}') WHERE kind = 'items' AND id = 321;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かく乱」を習得する。"}') WHERE kind = 'items' AND id = 322;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「デビルスマイル」を習得する。"}') WHERE kind = 'items' AND id = 323;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「おじゃま虫」を習得する。"}') WHERE kind = 'items' AND id = 324;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「死の誘い」を習得する。"}') WHERE kind = 'items' AND id = 325;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「てつじん」を習得する。"}') WHERE kind = 'items' AND id = 326;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「護身術」を習得する。"}') WHERE kind = 'items' AND id = 327;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「プロテクト」を習得する。"}') WHERE kind = 'items' AND id = 328;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ガーディアン」を習得する。"}') WHERE kind = 'items' AND id = 329;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「禁術」を習得する。"}') WHERE kind = 'items' AND id = 330;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神秘」を習得する。"}') WHERE kind = 'items' AND id = 331;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「賢者」を習得する。"}') WHERE kind = 'items' AND id = 332;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「絶望」を習得する。"}') WHERE kind = 'items' AND id = 333;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ゴッドブレス」を習得する。"}') WHERE kind = 'items' AND id = 334;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「息じごく」を習得する。"}') WHERE kind = 'items' AND id = 335;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守護神」を習得する。"}') WHERE kind = 'items' AND id = 336;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ディザスター」を習得する。"}') WHERE kind = 'items' AND id = 337;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闘神」を習得する。"}') WHERE kind = 'items' AND id = 338;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ターミネーター」を習得する。"}') WHERE kind = 'items' AND id = 339;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「武芸百般」を習得する。"}') WHERE kind = 'items' AND id = 340;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神舞」を習得する。"}') WHERE kind = 'items' AND id = 341;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「てんのめぐみ」を習得する。"}') WHERE kind = 'items' AND id = 342;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「皇帝」を習得する。"}') WHERE kind = 'items' AND id = 343;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「暴君」を習得する。"}') WHERE kind = 'items' AND id = 344;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「仙術」を習得する。"}') WHERE kind = 'items' AND id = 345;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「戦鬼」を習得する。"}') WHERE kind = 'items' AND id = 346;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「海帝」を習得する。"}') WHERE kind = 'items' AND id = 347;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神獣カシャル」を習得する。"}') WHERE kind = 'items' AND id = 348;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「屍騎軍王ゾルデ」を習得する。"}') WHERE kind = 'items' AND id = 349;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「覇海軍王ジャコラ」を習得する。"}') WHERE kind = 'items' AND id = 350;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「妖魔軍王ブギー」を習得する。"}') WHERE kind = 'items' AND id = 351;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「鉄鬼軍王キラゴルド」を習得する。"}') WHERE kind = 'items' AND id = 352;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「邪竜軍王ガリンガ」を習得する。"}') WHERE kind = 'items' AND id = 353;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「はくりゅうおう」を習得する。"}') WHERE kind = 'items' AND id = 354;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「魔戦士ルギウス」を習得する。"}') WHERE kind = 'items' AND id = 355;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グルゴーマ」を習得する。"}') WHERE kind = 'items' AND id = 356;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「竜王」を習得する。"}') WHERE kind = 'items' AND id = 357;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ハーゴン」を習得する。"}') WHERE kind = 'items' AND id = 358;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「シドー」を習得する。"}') WHERE kind = 'items' AND id = 359;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「エビルプリースト」を習得する。"}') WHERE kind = 'items' AND id = 360;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「デスピサロ」を習得する。"}') WHERE kind = 'items' AND id = 361;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ゲマ」を習得する。"}') WHERE kind = 'items' AND id = 362;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「イブール」を習得する。"}') WHERE kind = 'items' AND id = 363;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ミルドラース」を習得する。"}') WHERE kind = 'items' AND id = 364;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ムドー」を習得する。"}') WHERE kind = 'items' AND id = 365;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「デスタムーア」を習得する。"}') WHERE kind = 'items' AND id = 366;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「オルゴデミーラ」を習得する。"}') WHERE kind = 'items' AND id = 367;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ドルマゲス」を習得する。"}') WHERE kind = 'items' AND id = 368;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「暗黒神ラプソーン」を習得する。"}') WHERE kind = 'items' AND id = 369;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グレイナル」を習得する。"}') WHERE kind = 'items' AND id = 370;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇竜バルボロス」を習得する。"}') WHERE kind = 'items' AND id = 371;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「堕天使エルギオス」を習得する。"}') WHERE kind = 'items' AND id = 372;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守護者ラズバーン」を習得する。"}') WHERE kind = 'items' AND id = 373;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「冥獣王ネルゲル」を習得する。"}') WHERE kind = 'items' AND id = 374;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「魔軍司令ホメロス」を習得する。"}') WHERE kind = 'items' AND id = 375;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「大魔王ウルノーガ」を習得する。"}') WHERE kind = 'items' AND id = 376;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「邪神ニズゼルファ」を習得する。"}') WHERE kind = 'items' AND id = 377;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「キラーマジンガ」を習得する。"}') WHERE kind = 'items' AND id = 378;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「わたぼう」を習得する。"}') WHERE kind = 'items' AND id = 379;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ワルぼう」を習得する。"}') WHERE kind = 'items' AND id = 380;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ぴぴぼう」を習得する。"}') WHERE kind = 'items' AND id = 381;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「じげんりゅう」を習得する。"}') WHERE kind = 'items' AND id = 382;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「バラモス」を習得する。"}') WHERE kind = 'items' AND id = 383;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「サージタウス」を習得する。"}') WHERE kind = 'items' AND id = 384;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ブオーン」を習得する。"}') WHERE kind = 'items' AND id = 385;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ランディオル大帝」を習得する。"}') WHERE kind = 'items' AND id = 386;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グルゴーマ２」を習得する。"}') WHERE kind = 'items' AND id = 387;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「邪黒鳥テペル」を習得する。"}') WHERE kind = 'items' AND id = 388;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「聖鳥テペル」を習得する。"}') WHERE kind = 'items' AND id = 389;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「聖鳥エルロ」を習得する。"}') WHERE kind = 'items' AND id = 390;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ゾーマ」を習得する。"}') WHERE kind = 'items' AND id = 391;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「神さま」を習得する。"}') WHERE kind = 'items' AND id = 392;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「エスターク」を習得する。"}') WHERE kind = 'items' AND id = 393;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ラーミア」を習得する。"}') WHERE kind = 'items' AND id = 394;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「竜神王」を習得する。"}') WHERE kind = 'items' AND id = 395;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「しんりゅう」を習得する。"}') WHERE kind = 'items' AND id = 396;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ダークドレアム」を習得する。"}') WHERE kind = 'items' AND id = 397;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「サージタウス２」を習得する。"}') WHERE kind = 'items' AND id = 398;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「邪黒鳥テペル２」を習得する。"}') WHERE kind = 'items' AND id = 399;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「超回復」を習得する。"}') WHERE kind = 'items' AND id = 400;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風炎の剣技」を習得する。"}') WHERE kind = 'items' AND id = 401;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風雷の剣技」を習得する。"}') WHERE kind = 'items' AND id = 402;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「爆氷の剣技」を習得する。"}') WHERE kind = 'items' AND id = 403;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「氷炎の剣技」を習得する。"}') WHERE kind = 'items' AND id = 404;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「けんごう」を習得する。"}') WHERE kind = 'items' AND id = 405;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇の爆炎」を習得する。"}') WHERE kind = 'items' AND id = 406;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「聖なる吹雪」を習得する。"}') WHERE kind = 'items' AND id = 407;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グランスペル」を習得する。"}') WHERE kind = 'items' AND id = 408;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「グランドブレス」を習得する。"}') WHERE kind = 'items' AND id = 409;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「混沌術士」を習得する。"}') WHERE kind = 'items' AND id = 410;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「黒騎士」を習得する。"}') WHERE kind = 'items' AND id = 411;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「のぼり竜」を習得する。"}') WHERE kind = 'items' AND id = 412;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「大地の踊り子」を習得する。"}') WHERE kind = 'items' AND id = 413;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「覚醒術士」を習得する。"}') WHERE kind = 'items' AND id = 414;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「剣聖」を習得する。"}') WHERE kind = 'items' AND id = 415;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「覇竜」を習得する。"}') WHERE kind = 'items' AND id = 416;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スカイダンサー」を習得する。"}') WHERE kind = 'items' AND id = 417;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＨＰアップ１」を習得する。"}') WHERE kind = 'items' AND id = 418;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＨＰアップ２」を習得する。"}') WHERE kind = 'items' AND id = 419;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＨＰアップ３」を習得する。"}') WHERE kind = 'items' AND id = 420;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＨＰアップ４」を習得する。"}') WHERE kind = 'items' AND id = 421;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＭＰアップ１」を習得する。"}') WHERE kind = 'items' AND id = 422;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＭＰアップ２」を習得する。"}') WHERE kind = 'items' AND id = 423;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＭＰアップ３」を習得する。"}') WHERE kind = 'items' AND id = 424;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＭＰアップ４」を習得する。"}') WHERE kind = 'items' AND id = 425;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「攻撃力アップ１」を習得する。"}') WHERE kind = 'items' AND id = 426;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「攻撃力アップ２」を習得する。"}') WHERE kind = 'items' AND id = 427;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「攻撃力アップ３」を習得する。"}') WHERE kind = 'items' AND id = 428;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「攻撃力アップ４」を習得する。"}') WHERE kind = 'items' AND id = 429;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守備力アップ１」を習得する。"}') WHERE kind = 'items' AND id = 430;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守備力アップ２」を習得する。"}') WHERE kind = 'items' AND id = 431;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守備力アップ３」を習得する。"}') WHERE kind = 'items' AND id = 432;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「守備力アップ４」を習得する。"}') WHERE kind = 'items' AND id = 433;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「すばやさアップ１」を習得する。"}') WHERE kind = 'items' AND id = 434;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「すばやさアップ２」を習得する。"}') WHERE kind = 'items' AND id = 435;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「すばやさアップ３」を習得する。"}') WHERE kind = 'items' AND id = 436;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「すばやさアップ４」を習得する。"}') WHERE kind = 'items' AND id = 437;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かしこさアップ１」を習得する。"}') WHERE kind = 'items' AND id = 438;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かしこさアップ２」を習得する。"}') WHERE kind = 'items' AND id = 439;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かしこさアップ３」を習得する。"}') WHERE kind = 'items' AND id = 440;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「かしこさアップ４」を習得する。"}') WHERE kind = 'items' AND id = 441;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「火ガード」を習得する。"}') WHERE kind = 'items' AND id = 442;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「水ガード」を習得する。"}') WHERE kind = 'items' AND id = 443;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「風ガード」を習得する。"}') WHERE kind = 'items' AND id = 444;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「地ガード」を習得する。"}') WHERE kind = 'items' AND id = 445;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「爆発ガード」を習得する。"}') WHERE kind = 'items' AND id = 446;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「氷結ガード」を習得する。"}') WHERE kind = 'items' AND id = 447;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「電撃ガード」を習得する。"}') WHERE kind = 'items' AND id = 448;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「光ガード」を習得する。"}') WHERE kind = 'items' AND id = 449;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「闇ガード」を習得する。"}') WHERE kind = 'items' AND id = 450;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「弱体化ガード」を習得する。"}') WHERE kind = 'items' AND id = 451;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「幻惑ガード」を習得する。"}') WHERE kind = 'items' AND id = 452;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「封じガード」を習得する。"}') WHERE kind = 'items' AND id = 453;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ＭＰ吸収ガード」を習得する。"}') WHERE kind = 'items' AND id = 454;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「どくガード」を習得する。"}') WHERE kind = 'items' AND id = 455;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「休みガード」を習得する。"}') WHERE kind = 'items' AND id = 456;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ねむりガード」を習得する。"}') WHERE kind = 'items' AND id = 457;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「こんらんガード」を習得する。"}') WHERE kind = 'items' AND id = 458;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「マヒガード」を習得する。"}') WHERE kind = 'items' AND id = 459;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「即死ガード」を習得する。"}') WHERE kind = 'items' AND id = 460;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「スーパーガード」を習得する。"}') WHERE kind = 'items' AND id = 461;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ウルトラガード」を習得する。"}') WHERE kind = 'items' AND id = 462;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「ミラクルガード」を習得する。"}') WHERE kind = 'items' AND id = 463;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「溶岩ガード」を習得する。"}') WHERE kind = 'items' AND id = 464;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「流氷ガード」を習得する。"}') WHERE kind = 'items' AND id = 465;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「爆風ガード」を習得する。"}') WHERE kind = 'items' AND id = 466;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「白黒ガード」を習得する。"}') WHERE kind = 'items' AND id = 467;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「衝撃ガード」を習得する。"}') WHERE kind = 'items' AND id = 468;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用した仲間がスキル「稲妻ガード」を習得する。"}') WHERE kind = 'items' AND id = 469;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"愁嘆の魔巣の青い扉を開ける鍵。"}') WHERE kind = 'items' AND id = 470;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"愁嘆の魔巣の黄色い扉を開ける鍵。"}') WHERE kind = 'items' AND id = 471;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"愁嘆の魔巣の緑の扉を開ける鍵。"}') WHERE kind = 'items' AND id = 472;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"戦闘25回分の獲得経験値とゴールドが2倍。同系統の道具とは重複しない。"}') WHERE kind = 'items' AND id = 473;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用すると少量の経験値を獲得できる。"}') WHERE kind = 'items' AND id = 474;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用すると経験値を獲得できる。"}') WHERE kind = 'items' AND id = 475;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"使用すると多くの経験値を獲得できる。"}') WHERE kind = 'items' AND id = 476;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"買い物の購入価格が2割引になる。"}') WHERE kind = 'items' AND id = 477;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"モンスターをメタル化する不思議なリング。"}') WHERE kind = 'items' AND id = 478;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"スカウトパークで特別な待遇を受けられるカード。"}') WHERE kind = 'items' AND id = 479;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力が少し上がる。"}') WHERE kind = 'items' AND id = 483;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさが少し上がる。"}') WHERE kind = 'items' AND id = 484;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 485;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPが上がる。"}') WHERE kind = 'items' AND id = 486;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPが上がる。"}') WHERE kind = 'items' AND id = 487;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力が上がる。"}') WHERE kind = 'items' AND id = 488;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力が上がる。"}') WHERE kind = 'items' AND id = 489;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさが上がる。"}') WHERE kind = 'items' AND id = 490;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとかしこさが上がる。"}') WHERE kind = 'items' AND id = 491;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPが大きく上がる。"}') WHERE kind = 'items' AND id = 492;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPが大きく上がる。"}') WHERE kind = 'items' AND id = 493;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力が大きく上がる。"}') WHERE kind = 'items' AND id = 494;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力が大きく上がる。"}') WHERE kind = 'items' AND id = 495;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさが大きく上がる。"}') WHERE kind = 'items' AND id = 496;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 497;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと最大MPが少し上がる。"}') WHERE kind = 'items' AND id = 498;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと攻撃力が少し上がる。"}') WHERE kind = 'items' AND id = 499;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと守備力が少し上がる。"}') WHERE kind = 'items' AND id = 500;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとすばやさが少し上がる。"}') WHERE kind = 'items' AND id = 501;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 502;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと攻撃力が少し上がる。"}') WHERE kind = 'items' AND id = 503;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと守備力が少し上がる。"}') WHERE kind = 'items' AND id = 504;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとすばやさが少し上がる。"}') WHERE kind = 'items' AND id = 505;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 506;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力と守備力が少し上がる。"}') WHERE kind = 'items' AND id = 507;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 508;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とすばやさが少し上がる。"}') WHERE kind = 'items' AND id = 509;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 510;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさとかしこさが少し上がる。"}') WHERE kind = 'items' AND id = 511;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと最大MPが上がる。"}') WHERE kind = 'items' AND id = 512;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと攻撃力が上がる。"}') WHERE kind = 'items' AND id = 513;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと守備力が上がる。"}') WHERE kind = 'items' AND id = 514;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとすばやさが上がる。"}') WHERE kind = 'items' AND id = 515;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとかしこさが上がる。"}') WHERE kind = 'items' AND id = 516;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと攻撃力が上がる。"}') WHERE kind = 'items' AND id = 517;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと守備力が上がる。"}') WHERE kind = 'items' AND id = 518;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとすばやさが上がる。"}') WHERE kind = 'items' AND id = 519;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとかしこさが上がる。"}') WHERE kind = 'items' AND id = 520;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力と守備力が上がる。"}') WHERE kind = 'items' AND id = 521;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とすばやさが上がる。"}') WHERE kind = 'items' AND id = 522;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とかしこさが上がる。"}') WHERE kind = 'items' AND id = 523;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とすばやさが上がる。"}') WHERE kind = 'items' AND id = 524;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とかしこさが上がる。"}') WHERE kind = 'items' AND id = 525;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさとかしこさが上がる。"}') WHERE kind = 'items' AND id = 526;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと最大MPが大きく上がる。"}') WHERE kind = 'items' AND id = 527;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと攻撃力が大きく上がる。"}') WHERE kind = 'items' AND id = 528;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPと守備力が大きく上がる。"}') WHERE kind = 'items' AND id = 529;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとすばやさが大きく上がる。"}') WHERE kind = 'items' AND id = 530;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大HPとかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 531;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと攻撃力が大きく上がる。"}') WHERE kind = 'items' AND id = 532;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPと守備力が大きく上がる。"}') WHERE kind = 'items' AND id = 533;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとすばやさが大きく上がる。"}') WHERE kind = 'items' AND id = 534;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると最大MPとかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 535;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力と守備力が大きく上がる。"}') WHERE kind = 'items' AND id = 536;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とすばやさが大きく上がる。"}') WHERE kind = 'items' AND id = 537;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると攻撃力とかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 538;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とすばやさが大きく上がる。"}') WHERE kind = 'items' AND id = 539;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備すると守備力とかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 540;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすばやさとかしこさが大きく上がる。"}') WHERE kind = 'items' AND id = 541;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすべての能力が少し上がる。"}') WHERE kind = 'items' AND id = 542;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすべての能力が上がる。"}') WHERE kind = 'items' AND id = 543;
--> statement-breakpoint
UPDATE reference_entries SET data = json_patch(data, '{"description":"装備するとすべての能力が大きく上がる。"}') WHERE kind = 'items' AND id = 544;
