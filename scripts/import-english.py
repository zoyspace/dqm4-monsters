"""Produce the English reference overlay from the same pinned MetalKid CSVs as import-catalog.py."""
import csv
import json
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("Usage: python scripts/import-english.py /path/to/pinned-csv-directory")

source = Path(sys.argv[1])
overlay = {}
for kind, table in (("items", "Item"), ("skills", "Skill"), ("traits", "Trait"),
                    ("talents", "Talent"), ("locations", "Location")):
    with (source / f"{table}.csv").open(encoding="utf-8-sig", newline="") as file:
        entries = {}
        for row in csv.DictReader(file):
            name = row["Name"].strip()
            if not name:
                continue
            english = {"name": name}
            description = row.get("Description", "").replace("<--->", " — ").strip()
            if description:
                english["description"] = description
            entries[int(row[f"{table}Id"])] = english
        overlay[kind] = entries

# Alternate Japanese source entries with independently maintained effect wording.
# Names map to their matching English game term; descriptions preserve local values.
supplemental_traits = {
    10082: (265, "Direct attacks hit twice, with lower power per hit."),
    10218: (231, "Treats the target’s resistances as 10 points lower when attacking a monster in the ??? family."),
    10225: (282, "Reduces MP cost to 75% of normal."),
    10233: (243, "Treats the target’s resistances as 5 points lower when attacking a monster in the ??? family."),
    10246: (297, "Increases the item drop chance after battle to 1.2 times normal."),
    10247: (298, "Increases the item drop chance after battle to 1.5 times normal."),
    10248: (299, "Doubles the item drop chance after battle."),
    10249: (300, "Has a chance to increase the success rate of a scout attack."),
}
for local_id, (upstream_id, description) in supplemental_traits.items():
    overlay["traits"][local_id] = overlay["traits"].get(local_id, {
        "name": overlay["traits"][upstream_id]["name"], "description": description,
    })

output = Path(__file__).resolve().parent.parent / "db" / "english-reference.json"
output.write_text(json.dumps(overlay, ensure_ascii=False, separators=(",", ":"), sort_keys=True) + "\n", encoding="utf-8")
