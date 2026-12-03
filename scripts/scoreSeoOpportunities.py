"""Score evidence-backed keyword opportunities without imputing missing evidence."""
import argparse
import csv
import sys

WEIGHTS = {
    "commercial_intent": 30,
    "gsc_opportunity": 25,
    "demand_serp_fit": 20,
    "content_gap": 15,
    "original_evidence": 10,
}


def score(record):
    missing = []
    weighted = 0
    for field, weight in WEIGHTS.items():
        raw = (record.get(field) or "").strip()
        if not raw:
            missing.append(field)
            continue
        if raw not in {"1", "2", "3", "4", "5"}:
            raise ValueError(f"{field} must be an integer from 1 to 5")
        if not (record.get(field + "_source") or "").strip():
            missing.append(field + "_source")
        weighted += int(raw) * weight
    return ("" if missing else f"{weighted / 5:.1f}", ", ".join(missing))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", help="QUERY_MAP.csv or an evidence-enriched copy")
    args = parser.parse_args()
    with open(args.csv, encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        if not {"query", "canonical_url"}.issubset(reader.fieldnames or []):
            parser.error("input requires query and canonical_url")
        output = csv.writer(sys.stdout, lineterminator="\n")
        output.writerow(["query", "canonical_url", "score_out_of_100", "missing_evidence"])
        for row in reader:
            try:
                result, missing = score(row)
            except ValueError as error:
                parser.error(f"row {reader.line_num}: {error}")
            output.writerow([row["query"], row["canonical_url"], result, missing])


if __name__ == "__main__":
    main()
