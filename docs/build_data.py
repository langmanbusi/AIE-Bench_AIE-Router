#!/usr/bin/env python3
"""Regenerate docs/data.js from the leaderboard table in README.md.

The leaderboard table in README.md is the source of truth; rerun this script
after editing it:

    python3 docs/build_data.py

It also refreshes the date and method-count fallbacks in docs/index.html.
"""
import json
import re
from datetime import date
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
DOCS = REPO / "docs"

# Methods served by proprietary APIs; everything else is treated as open source.
PROPRIETARY = {
    "GPT2.5-AIE-Router",
    "NB2-AIE-Router",
    "Nano Banana 3",
    "GPT-Image-2.5",
    "GPT-Image-2",
    "Nano Banana 2.1",
    "GPT-Image-1.5",
    "Nano Banana 2",
    "Nano Banana Pro",
    "Nano Banana",
}

GROUPS = ["overall", "bothEasy", "reasonHard", "execHard", "bothHard"]
MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]


def read_rows():
    readme = (REPO / "README.md").read_text(encoding="utf-8")
    section = readme[readme.index('<a id="leaderboard"></a>'):readme.index('<a id="data"></a>')]
    rows = []
    for tr in re.findall(r"<tr>(.*?)</tr>", section, flags=re.S):
        tds = re.findall(r"<td[^>]*>(.*?)</td>", tr, flags=re.S)
        if len(tds) != 12:
            continue
        rank_cell = re.sub(r"<[^>]+>", "", tds[0]).strip()
        rank = {"🥇": 1, "🥈": 2, "🥉": 3}.get(rank_cell) or int(rank_cell)
        name = tds[1].replace("‑", "-").replace(" ", " ").strip()
        values = [re.sub(r"<[^>]+>", "", cell).strip() for cell in tds[2:]]
        rows.append((rank, name, values))
    return rows


def build_data():
    rows = read_rows()
    assert rows, "no leaderboard rows found between the #leaderboard and #data anchors"
    assert [r[0] for r in rows] == list(range(1, len(rows) + 1)), "ranks are not 1..N in order"
    methods = []
    for rank, name, values in rows:
        assert len(values) == 10, (name, values)
        entry = {"rank": rank, "name": name, "group": "proprietary" if name in PROPRIETARY else "open"}
        for i, key in enumerate(GROUPS):
            entry[key] = {"sr": float(values[2 * i]), "cp": float(values[2 * i + 1])}
        methods.append(entry)

    lines = []
    for m in methods:
        parts = ['"%s": {"sr": %s, "cp": %s}' % (key, m[key]["sr"], m[key]["cp"]) for key in GROUPS]
        lines.append(
            '    { "rank": %d, "name": %s, "group": "%s", %s }'
            % (m["rank"], json.dumps(m["name"], ensure_ascii=False), m["group"], ", ".join(parts))
        )
    out = (
        "// AIE-Bench leaderboard data. Generated from the leaderboard table in README.md\n"
        "// by docs/build_data.py; rerun that script after editing the table.\n"
        "// Methods are listed in official rank order (Overall SR, descending).\n"
        "window.AIE_BENCH_LEADERBOARD = {\n"
        '  "updated": "%s",\n' % date.today().isoformat()
        + '  "methods": [\n'
        + ",\n".join(lines)
        + "\n  ]\n};\n"
    )
    (DOCS / "data.js").write_text(out, encoding="utf-8")
    print("wrote docs/data.js (%d methods)" % len(methods))
    return methods


def refresh_index_html(methods):
    html_path = DOCS / "index.html"
    html = html_path.read_text(encoding="utf-8")
    today = date.today()
    iso = today.isoformat()
    en_date = "%s %d, %d" % (MONTHS[today.month - 1], today.day, today.year)
    total = len(methods)
    html = re.sub(r'datetime="\d{4}-\d{2}-\d{2}"', 'datetime="%s"' % iso, html)
    html = re.sub(r'(data-i18n="cover\.updated">)[^<]*(</time>)', r"\g<1>%s\g<2>" % en_date, html)
    html = re.sub(r'(<p class="leaderboard-updated"[^>]*>As of <time datetime="[^"]+">)[^<]*(</time>)',
                  r"\g<1>%s\g<2>" % en_date, html)
    html = re.sub(r'(data-i18n="cover\.updatedNotice">)[^<]*(</span>)',
                  r"\g<1>%d evaluated methods on the leaderboard.\g<2>" % total, html)
    html = re.sub(r'(data-i18n="leaderboard\.note">)[^<]*(</span>)',
                  r"\g<1>%d evaluated methods · 4 difficulty groups\g<2>" % total, html)
    html_path.write_text(html, encoding="utf-8")
    print("refreshed docs/index.html date and count fallbacks")


if __name__ == "__main__":
    methods = build_data()
    refresh_index_html(methods)
    print("proprietary: %d, open: %d" % (
        sum(1 for m in methods if m["group"] == "proprietary"),
        sum(1 for m in methods if m["group"] == "open"),
    ))
