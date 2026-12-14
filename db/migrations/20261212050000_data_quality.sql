UPDATE reference_entries
SET data = json_patch(data, '{"description":"敵1体に氷結属性のダメージ（小）を与える斬撃。","descriptionSource":"https://gamewith.jp/monsters4/576477"}')
WHERE kind = 'skills' AND id = 69;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"アイテムのドロップ率1.2倍（アクセサリー強化で付与）。","descriptionName":"アイテム％アップ小","descriptionSource":"https://gamewith.jp/monsters4/563430"}')
WHERE kind = 'traits' AND id = 297;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"アイテムのドロップ率1.5倍（アクセサリー強化で付与）。","descriptionName":"アイテム％アップ中","descriptionSource":"https://gamewith.jp/monsters4/563430"}')
WHERE kind = 'traits' AND id = 298;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"アイテムのドロップ率2倍（アクセサリー強化で付与）。","descriptionName":"アイテム％アップ大","descriptionSource":"https://gamewith.jp/monsters4/563430"}')
WHERE kind = 'traits' AND id = 299;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"スカウトアタックの成功率がたまに上がる（アクセサリー強化で付与）。","descriptionName":"スカウト％アップ","descriptionSource":"https://gamewith.jp/monsters4/591854"}')
WHERE kind = 'traits' AND id = 300;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"？？？系の敵に与えるダメージが2倍になり、相手のすべての耐性を5下げて判定する。","descriptionName":"？？？キラー","descriptionSource":"https://gamewith.jp/monsters4/591837"}')
WHERE kind = 'traits' AND id = 243;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"戦闘中、ときどき怒りゲージが上がる。","descriptionSource":"https://dqm4.gmnavi.jp/traits/ikarinoizumi/","descriptionSourceName":"DQM4 攻略・配合大全"}')
WHERE kind = 'traits' AND id = 273;
--> statement-breakpoint
UPDATE reference_entries
SET data = json_patch(data, '{"description":"特技などの消費MPが通常の75%になる（アクセサリー強化で付与）。","descriptionName":"消費MPせつやく","descriptionSource":"https://gamewith.jp/monsters4/563430"}')
WHERE kind = 'traits' AND id = 282;
