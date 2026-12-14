-- https://game-cap.com/dqm4/trait/chouhatenakiraa.html
UPDATE reference_entries
SET data = json_patch(data, '{"description":"？？？系の敵へのダメージが3倍になり、相手の全耐性を10下げて判定する。"}')
WHERE kind = 'traits' AND id = 231 AND json_extract(data, '$.description') IS NULL;
--> statement-breakpoint
-- https://gamewith.jp/monsters4/576217
UPDATE reference_entries
SET data = json_patch(data, '{"description":"直接攻撃が2回に分かれて当たる。1ヒットごとのダメージは小さくなる。","descriptionSource":"https://gamewith.jp/monsters4/576217","descriptionName":"れんぞく×2"}')
WHERE kind = 'traits' AND id = 265 AND json_extract(data, '$.description') IS NULL;
