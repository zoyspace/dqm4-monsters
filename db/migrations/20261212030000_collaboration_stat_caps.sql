-- Base growth caps for the seven collaboration monsters, in HP/MP/attack/defense/agility/wisdom order.
WITH caps(number, stats) AS (
  VALUES
    -- https://dqm4.soleil-online.com/monster/m-a84f66880fa9/
    (574, '[1450,480,500,540,270,640]'),
    -- https://dqm4.soleil-online.com/monster/m-44ae5faceb4c/
    (575, '[1300,310,570,530,570,680]'),
    -- https://dqm4.soleil-online.com/monster/m-b9af6ed30dab/
    (576, '[1310,340,550,540,620,540]'),
    -- https://dqm4.soleil-online.com/monster/m-d78c631a94a1/
    (577, '[1380,400,570,540,510,380]'),
    -- https://dqm4.soleil-online.com/monster/m-575a5c3bfdcb/
    (578, '[1430,430,530,560,310,610]'),
    -- https://dqm4.soleil-online.com/monster/m-320047c9e7a7/
    (579, '[1340,310,520,600,510,670]'),
    -- https://dqm4.soleil-online.com/monster/m-4b039a757cbb/
    (580, '[1330,420,580,590,480,550]')
)
UPDATE monsters
SET profile = json_set(profile, '$.stats', json((SELECT caps.stats FROM caps WHERE caps.number = monsters.number)))
WHERE number IN (SELECT number FROM caps)
  AND json_extract(profile, '$.stats') = '[0,0,0,0,0,0]';
