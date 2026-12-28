#!/usr/bin/env python3
"""Převede HTML lekce kurzu na Razor stránky. Zavináče v ukázkách kódu escapuje."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "_html-source"
PAGES = ROOT / "Components" / "Pages"

LESSONS = [
    ("index.html", "Lekce1.razor", ['/', '/index.html']),
    ("index2.html", "Lekce2.razor", ['/index2.html']),
    ("index3.html", "Lekce3.razor", ['/index3.html']),
    ("index4.html", "Lekce4.razor", ['/index4.html']),
    ("index5.html", "Lekce5.razor", ['/index5.html']),
    ("index6.html", "Lekce6.razor", ['/index6.html']),
    ("index7.html", "Lekce7.razor", ['/index7.html']),
    ("index8.html", "Lekce8.razor", ['/index8.html']),
    ("index9.html", "Lekce9.razor", ['/index9.html']),
    ("index10.html", "Lekce10.razor", ['/index10.html']),
    ("lab.html", "Lab.razor", ['/lab', '/lab.html']),
]


def escape_razor(text: str) -> str:
    return text.replace("@", "@@")


def strip_head(head: str) -> tuple[str, str]:
    title_match = re.search(r"<title>(.*?)</title>", head, re.S | re.I)
    title = title_match.group(1).strip() if title_match else "Kurz"
    cleaned = re.sub(r"<meta\b[^>]*>\s*", "", head, flags=re.I)
    cleaned = re.sub(r"<title>.*?</title>\s*", "", cleaned, flags=re.S | re.I)
    return title, cleaned.strip()


def convert(html: str, routes: list[str]) -> str:
    head_match = re.search(r"<head>(.*?)</head>", html, re.S | re.I)
    body_match = re.search(r"<body[^>]*>(.*?)</body>", html, re.S | re.I)
    if not head_match or not body_match:
        raise SystemExit("HTML nemá head nebo body")

    title, head = strip_head(head_match.group(1))
    body = body_match.group(1).strip()
    pages = "\n".join(f'@page "{route}"' for route in routes)
    return (
        f"{pages}\n"
        f"<PageTitle>{escape_razor(title)}</PageTitle>\n"
        f"<HeadContent>\n{escape_razor(head)}\n</HeadContent>\n\n"
        f"{escape_razor(body)}\n"
    )


def main() -> None:
    PAGES.mkdir(parents=True, exist_ok=True)
    for source_name, dest_name, routes in LESSONS:
        html = (SOURCE / source_name).read_text(encoding="utf-8")
        (PAGES / dest_name).write_text(convert(html, routes), encoding="utf-8")
        print(f"{source_name} -> {dest_name}")


if __name__ == "__main__":
    main()
