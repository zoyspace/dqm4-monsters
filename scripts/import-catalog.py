"""Convert a pinned MetalKid CSV snapshot to reproducible SQLite migrations."""
import csv
import itertools
import json
import sys
from collections import defaultdict
from pathlib import Path
from urllib.request import urlretrieve

REVISION = "af467cec1a378f7fc77cd2914d6e4c83cbcd7a6d"
BASE = f"https://raw.githubusercontent.com/MetalKid/Databases/{REVISION}"
ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "work" / "source"
SOURCE.mkdir(parents=True, exist_ok=True)


def read(table):
    file = SOURCE / f"{table}.csv"
    if not file.exists():
        urlretrieve(f"{BASE}/DragonQuestMonsters4/data/csv/raw/{file.name}", file)
    with file.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def lookup(table):
    return {int(row[f"{table}Id"]): row for row in read(table)}


def group(table, key):
    results = defaultdict(list)
    for row in read(table):
        results[int(row[key])].append(row)
    return results


def name(row):
    return row.get("JapaneseName") or row["Name"]


def num(value):
    return int(value) if value else None


def numeric_range(low, high, suffix=""):
    if not low or not high:
        return ""
    start, end = float(low), float(high)
    return f"{start:g}{suffix}" if start == end else f"{start:g}〜{end:g}{suffix}"


def quote(value):
    if value is None:
        return "NULL"
    if isinstance(value, int):
        return str(value)
    if not isinstance(value, str):
        value = json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    return "'" + value.replace("'", "''") + "'"


def inserts(table, columns, rows):
    for batch in itertools.batched(rows, 20):
        values = ",\n".join("(" + ",".join(map(quote, row)) + ")" for row in batch)
        yield f'INSERT INTO {table} ({",".join(columns)}) VALUES\n{values};\n'


monsters = lookup("Monster")
families = lookup("Family")
ranks = lookup("Rank")
traits = lookup("Trait")
talents = lookup("Talent")
skills = lookup("Skill")
damage = lookup("DamageType")
locations = lookup("Location")
times = lookup("TimeOfDay")
environments = lookup("Environment")
items = lookup("Item")
types = lookup("ItemType")
monster_traits = group("MonsterTrait", "MonsterId")
monster_talents = group("MonsterTalent", "MonsterId")
monster_locations = group("MonsterLocation", "MonsterId")
monster_drops = group("MonsterItemDrop", "MonsterId")
resistances = group("MonsterResistance", "MonsterId")
talent_skills = group("TalentSkill", "TalentId")
location_monsters = group("MonsterLocation", "LocationId")
item_monsters = group("MonsterItemDrop", "ItemId")
trait_monsters = group("MonsterTrait", "TraitId")
talent_monsters = group("MonsterTalent", "TalentId")
rank_id = [int(row["RankId"]) for row in monsters.values() if row["Number"]]
assert len(rank_id) == 580
recipe_columns = ("MonsterResultId", "MonsterParent1Id", "MonsterParent2Id",
                  "MonsterGrandParent1AId", "MonsterGrandParent1BId", "MonsterGrandParent2AId",
                  "MonsterGrandParent2BId", "MinPlusTotal")


def member_ids(grouped, key):
    return sorted({int(r["MonsterId"]) for r in grouped[key]
                   if monsters[int(r["MonsterId"])]["Number"]})


def encounter(row):
    time = times[int(row["TimeOfDayId"])]["Identifier"]
    if time not in ("day", "night"):
        raise ValueError(f"Unknown encounter time: {time}")
    return {
        "id": int(row["MonsterLocationId"]),
        "time": time,
        "environment": environments[int(row["EnvironmentId"])]["Identifier"],
        "boss": row["IsMiniBoss"] == "True",
        "main": row["IsMainMonster"] == "True",
        "x": float(row["LocationX"]), "y": float(row["LocationY"]),
        "chance": float(row["Chance"]), "slot": int(row["Slot"]),
    }


def location_rows(monster_id, *, with_encounters):
    by_location = defaultdict(list)
    for row in monster_locations.get(monster_id, []):
        by_location[int(row["LocationId"])].append(row)
    for location, rows in sorted(by_location.items()):
        entry = {"id": location, "name": name(locations[location]),
                 "boss": any(row["IsMiniBoss"] == "True" for row in rows)}
        # Keep the original catalog migration byte-identical. The later migration
        # adds all observations without merging different times or map positions.
        if with_encounters:
            entry["encounters"] = [encounter(row) for row in sorted(rows, key=lambda r: int(r["MonsterLocationId"]))]
        yield entry


def monster_rows():
    for id_, row in sorted(monsters.items()):
        family = int(row["FamilyId"])
        rank = ranks[int(row["RankId"])]["Name"]
        profile = None
        if row["Number"]:
            profile = {
                "stats": [int(row[f"Max{s}"]) for s in ("HP", "MP", "Att", "Def", "Agi", "Wis")],
                "traits": [{"id": int(t["TraitId"]), "name": name(traits[int(t["TraitId"])]),
                            "size": int(t["SizeId"]), "level": int(t["UnlockLevel"])}
                           for t in monster_traits[id_]],
                "talents": [{"id": int(t["TalentId"]), "name": name(talents[int(t["TalentId"])]),
                             "primary": t["IsPrimary"] == "True"} for t in monster_talents[id_]
                            if int(t["TalentId"]) in talents],
                "locations": list(location_rows(id_, with_encounters=False)),
                "drops": [{"id": int(r["ItemId"]), "name": name(items[int(r["ItemId"])]),
                           "rate": float(r["Rate"]) if r["Rate"] else None, "rare": r["IsRare"] == "True"}
                          for r in monster_drops[id_]],
                "resistances": [{"name": name(damage[int(r["DamageTypeId"])]), "value": int(r["Value"])}
                                for r in sorted(resistances[id_], key=lambda r: int(r["DamageTypeId"]))],
            }
        label = name(row) if profile else f"{name(families[family])}系" + (f"・{rank}" if rank != "Any" else "")
        yield id_, num(row["Number"]), label, row["Name"], family, rank, row["Identifier"], profile


def reference_rows():
    item_groups = {"Accessory": "アクセサリー", "Battle": "戦闘", "Important": "重要",
                   "Recovery": "回復", "Other": "その他", "Material": "素材"}
    bonus_fields = {"HPBonus": "HP", "MPBonus": "MP", "AttackBonus": "攻撃力",
                    "DefenceBonus": "守備力", "AgilityBonus": "すばやさ", "WisdomBonus": "かしこさ"}
    for id_, row in sorted(items.items()):
        type_name = types.get(num(row["ItemTypeId"]), {}).get("Name")
        yield "items", id_, {
            "id": id_, "name": name(row), "group": item_groups.get(type_name, ""),
            "buy": num(row["BuyPrice"]), "sell": num(row["SellPrice"]),
            "bonuses": [{"name": label, "value": int(row[key])}
                        for key, label in bonus_fields.items() if row[key]],
            "monsters": member_ids(item_monsters, id_),
        }
    for id_, row in sorted(skills.items()):
        mp_type = row["MPCostTypeId"]
        yield "skills", id_, {
            "id": id_, "name": name(row),
            "mp": {"2": "変動", "3": "全消費"}.get(mp_type, num(row["MPCost"])),
            "damage": numeric_range(row["DamageMin"], row["DamageMax"]),
            "chance": numeric_range(row["StatusChanceMin"], row["StatusChanceMax"], "%"),
            "group": name(damage[int(row["DamageTypeId"])]) if row["DamageTypeId"] else "",
        }
    for id_, row in sorted(traits.items()):
        yield "traits", id_, {"id": id_, "name": name(row), "monsters": member_ids(trait_monsters, id_)}
    for id_, row in sorted(talents.items()):
        learned = sorted(talent_skills[id_], key=lambda r: int(r["Points"]))
        yield "talents", id_, {
            "id": id_, "name": name(row), "monsters": member_ids(talent_monsters, id_),
            "skills": [{"id": int(r["SkillId"]), "name": name(skills[int(r["SkillId"])]),
                        "points": int(r["Points"])}
                       for r in learned if int(r["SkillId"]) in skills],
        }
    for id_, row in sorted(locations.items()):
        members = member_ids(location_monsters, id_)
        if members:
            label = name(row)
            yield "locations", id_, {"id": id_, "name": label, "group": label.split(" - ")[0], "monsters": members}


migration = ROOT / "db" / "migrations" / "20261210000000_catalog.sql"
migration.parent.mkdir(parents=True, exist_ok=True)
recipe_rows = [(int(row["MonsterSynthesisId"]), *(num(row[key]) for key in recipe_columns))
               for row in read("MonsterSynthesis")]
assert len(recipe_rows) == 850 and sum(row[4] is not None for row in recipe_rows) == 22
assert all(id_ in monsters for row in recipe_rows for id_ in row[1:8] if id_ is not None)
statements = itertools.chain(
    inserts("monsters", ("id", "number", "name", "english", "family", "rank", "slug", "profile"), monster_rows()),
    inserts("recipes", ("id", "result", "parent1", "parent2", "grand1a", "grand1b", "grand2a", "grand2b", "minimum"), recipe_rows),
    inserts("reference_entries", ("kind", "id", "data"), reference_rows()),
)
migration.write_text(
    f"-- MetalKid/Databases {REVISION} (MIT; see public/MetalKid-LICENSE.txt)\n" +
    "--> statement-breakpoint\n".join(statements),
    encoding="utf-8",
)
print(migration)

# Update only the location field so existing profile corrections survive.
encounter_migration = migration.with_name("20261214000000_encounters.sql")
updates = []
for monster_id in sorted(monster_locations):
    if not monsters[monster_id]["Number"]:
        raise ValueError(f"Encounter refers to a non-catalog monster: {monster_id}")
    places = list(location_rows(monster_id, with_encounters=True))
    updates.append(
        f"UPDATE monsters SET profile = json_set(profile, '$.locations', json({quote(places)})) "
        f"WHERE id = {monster_id};\n"
    )
encounter_migration.write_text(
    f"-- MetalKid/Databases {REVISION} (MIT; see public/MetalKid-LICENSE.txt)\n" +
    "--> statement-breakpoint\n".join(updates),
    encoding="utf-8",
)
print(encounter_migration)
