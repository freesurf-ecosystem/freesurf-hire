"""
Display names for skills. Slugs never change: they are the page URLs and what
contractors' profiles store. merge_skills.py uses these rules when it rebuilds
the list. Run this file by itself to apply them to the current one:

    python scripts/research/skill_names.py
"""
import json
import os
import re

# Words that title case gets wrong.
WORDS = {w.lower(): w for w in (
    "ABM AI API AR BI BIM CAD CCTV CFO CPR CRM DAW DBA DJ DJs DMCA DUI DVD ERP FDA GIFs GIS GPTs GTM HR HVAC "
    "iOS IoT IP ISO IT MVP NFT NLP NSFW PCB PPC PR PSD QA SAT SDR SEO TV UGC UI UX VoIP VR "
    "DevOps LinkedIn WordPress YouTube"
).split()}

# Whole names that need more than capitals.
NAMES = {
    "ci-cd": "CI/CD",
    "e-commerce-marketing": "E-commerce Marketing",
    "e-commerce-strategy": "E-commerce Strategy",
    "e-wallet-development": "E-wallet Development",
    "font-desgin": "Font Design",
    "sm-automation": "Social Media Automation",
    "t-shirts": "T-Shirts",
    "ui-ux": "UI/UX",
    "website-ui-ux-design": "Website UI/UX Design",
}


def fix_name(slug, name):
    return NAMES.get(slug) or " ".join(WORDS.get(w.lower(), w) for w in name.split(" "))


def main():
    data = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src", "data")

    path = os.path.join(data, "taxonomy", "skills.json")
    with open(path, encoding="utf-8", newline="") as f:
        raw = f.read()
    skills = json.loads(raw)
    for s in skills["skills"]:
        new = fix_name(s["slug"], s["name"])
        if new != s["name"]:
            print(f"{s['name']} -> {new}")
            s["name"] = new
    out = json.dumps(skills, indent=2, ensure_ascii=False)
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(out.replace("\n", "\r\n") if "\r\n" in raw else out)

    path = os.path.join(data, "services.ts")
    with open(path, encoding="utf-8", newline="") as f:
        ts = f.read()
    # Only the names: this list has small edits of its own that skills.json doesn't.
    rows = json.loads(re.search(r"= (\[.*\]);", ts).group(1))
    for r in rows:
        r["name"] = fix_name(r["slug"], r["name"])
    ts = re.sub(r"= \[.*\];", lambda _: "= " + json.dumps(rows, separators=(",", ":"), ensure_ascii=False) + ";", ts)
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(ts)


if __name__ == "__main__":
    main()
