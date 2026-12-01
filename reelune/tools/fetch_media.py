#!/usr/bin/env python3
"""Build-time media resolver for Reelune.

Reads tools/catalog_src.json (hand-picked free titles) and asks Wikimedia Commons for:
  * the exact video files it really has (transcoded 240p..1080p, plus the original when it is webm/mp4),
  * length, license and author,
  * a thumbnail picture, which is saved into the app so it shows instantly.

Entries given as "q" (search words) are looked up with a Commons search and checked by length,
so only full films that really exist end up in the app. Anything that can't be found is dropped.

Writes app/src/main/assets/catalog.json and app/src/main/assets/thumbs/*.jpg.
Never fails the build: if Commons can't be reached, the committed fallback catalog stays as it is.
Standard library only.
"""
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "catalog_src.json")
ASSETS = os.path.join(ROOT, "app", "src", "main", "assets")
THUMBS = os.path.join(ASSETS, "thumbs")
OUT = os.path.join(ASSETS, "catalog.json")
API = "https://commons.wikimedia.org/w/api.php"
UA = "ReeluneBuild/2.0 (open-source Android video app; build-time catalog check)"
UPLOAD = "https://upload.wikimedia.org/wikipedia/commons"
BAD_WORDS = ("trailer", "teaser", "clip", "excerpt", "preview", "scene", "sample", "promo", "fragment", "opening", "credits", "colorized", "colourized", "reel ")
KEEP_HEIGHTS = (240, 360, 480, 720, 1080)
report = []


def log(*a):
    msg = " ".join(str(x) for x in a)
    report.append(msg)
    print(msg, flush=True)


def get(url, binary=False, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "identity"})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
                return data if binary else json.loads(data.decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            code = getattr(e, "code", None)
            if code == 404:
                return None
            wait = 2 + i * 4 if code in (429, 503, None) else 1 + i
            if i == tries - 1:
                log("   ! request failed:", code or e, url[:120])
                return None
            time.sleep(wait)
    return None


def api(params):
    p = {"format": "json", "formatversion": "2", "maxlag": "5"}
    p.update(params)
    time.sleep(0.25)
    return get(API + "?" + urllib.parse.urlencode(p))


VI = {"prop": "videoinfo", "viprop": "url|size|derivatives|extmetadata|mime", "viurlwidth": "500"}


def strip(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def norm(s):
    return re.sub(r"[^a-z0-9 ]+", " ", (s or "").lower().replace("&", " and "))


def words(s):
    return [w for w in norm(s).split() if len(w) > 2 and w not in ("the", "and", "film", "movie", "full")]


def plain_url(name):
    name = name.replace(" ", "_")
    h = hashlib.md5(name.encode("utf-8")).hexdigest()
    return f"{UPLOAD}/{h[0]}/{h[:2]}/{urllib.parse.quote(name)}"


def sources_of(page):
    """Exact playable files: one per height, preferring mp4 (hardware friendly), then VP9, then VP8."""
    info = (page.get("videoinfo") or [{}])[0]
    best = {}
    rank = {"mp4": 0, "vp9.webm": 1, "webm": 2}
    for d in info.get("derivatives") or []:
        src = d.get("src") or ""
        m = re.search(r"\.(\d+)p\.(vp9\.webm|webm|mp4)$", src)
        if not m or "/transcoded/" not in src:
            continue
        h, kind = int(m.group(1)), m.group(2)
        if h not in KEEP_HEIGHTS:
            continue
        if h not in best or rank[kind] < rank[best[h][0]]:
            best[h] = (kind, src)
    out = [{"label": f"{h}p", "height": h, "url": best[h][1]} for h in sorted(best)]
    mime = info.get("mime") or ""
    oh = int(info.get("height") or 0)
    if mime in ("video/webm", "video/mp4") and 0 < oh <= 1080 and info.get("url"):
        out.append({"label": "Original", "height": oh, "url": info["url"]})
    return out


APP_UA = "Reelune/2.2 (Android; free video player) okhttp/4.12.0"  # what the app sends when it plays
playable_stats = {"ok": 0, "dropped": 0}


def playable(url):
    """Asks for the first 64 KB the way the app does and checks it is a real video file."""
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": APP_UA, "Range": "bytes=0-65535", "Accept-Encoding": "identity"})
            with urllib.request.urlopen(req, timeout=40) as r:
                head = r.read(65536)
                status = r.status
            ok = status in (200, 206) and (head[:4] == b"\x1a\x45\xdf\xa3" or head[4:8] == b"ftyp")
            return ok, f"HTTP {status}" + ("" if ok else " (not a video file)")
        except Exception as e:  # noqa: BLE001
            code = getattr(e, "code", None)
            if code in (403, 404, 410):
                return False, f"HTTP {code}"
            if i == 2:
                return False, str(code or e)[:80]
            time.sleep(2 + i * 3)
    return False, "unknown"


def keep_playable(src):
    """Only keeps the copies that really open, so the app never tries a broken link first."""
    good = []
    for s in src:
        ok, why = playable(s["url"])
        if ok:
            good.append(s)
            playable_stats["ok"] += 1
        else:
            playable_stats["dropped"] += 1
            log(f"   - {s['label']} copy left out: {why}")
    return good


def meta_of(page):
    info = (page.get("videoinfo") or [{}])[0]
    em = info.get("extmetadata") or {}
    lic = strip((em.get("LicenseShortName") or {}).get("value"))
    artist = strip((em.get("Artist") or {}).get("value"))
    dur = float(info.get("duration") or 0)
    return {
        "license": lic or "See source",
        "author": artist[:120],
        "durationSec": int(dur),
        "minutes": max(1, round(dur / 60)) if dur else 0,
        "thumbUrl": info.get("thumburl"),
        "file": page["title"][5:] if page.get("title", "").startswith("File:") else page.get("title"),
        "page": info.get("descriptionurl"),
    }


def by_file(name):
    data = api(dict(VI, action="query", titles="File:" + name))
    pages = ((data or {}).get("query") or {}).get("pages") or []
    if not pages or pages[0].get("missing") or not pages[0].get("videoinfo"):
        return None
    return pages[0]


def by_query(q, min_min, max_min, title):
    data = api(dict(VI, action="query", generator="search", gsrsearch="filetype:video " + q,
                    gsrnamespace="6", gsrlimit="15"))
    pages = ((data or {}).get("query") or {}).get("pages") or []
    pages.sort(key=lambda p: p.get("index", 99))
    want = set(words(title)) or set(words(q))
    years = re.findall(r"\b(1[89]\d\d|20\d\d)\b", q)
    for p in pages:
        name = norm(p.get("title", ""))
        if any(b in name for b in BAD_WORDS):
            continue
        got = set(name.split())
        if want and len(want & got) / len(want) < 0.6:
            continue
        found_years = re.findall(r"\b(1[89]\d\d|20\d\d)\b", p.get("title", ""))
        if years and found_years and years[0] not in found_years and min_min >= 20:
            continue  # a different film with the same name
        m = meta_of(p)
        mins = m["durationSec"] / 60
        if mins < min_min or (max_min and mins > max_min):
            continue
        if not sources_of(p):
            continue
        return p
    return None


def save_thumb(url, path, width=None):
    if not url:
        return False
    if width:
        url = re.sub(r"/(\d+)px-", f"/{width}px-", url, count=1)
    if os.path.exists(path) and os.path.getsize(path) > 2000:
        return True
    time.sleep(0.2)
    data = get(url, binary=True)
    if not data or len(data) < 2000 or data[:2] != b"\xff\xd8":
        return False
    with open(path, "wb") as f:
        f.write(data)
    return True


def resolve_item(item, tid, featured):
    """Returns the filled fields for a film or an episode, or None if it isn't on Commons."""
    if item.get("file"):
        page = by_file(item["file"])
        how = "file"
    else:
        page = by_query(item["q"], item.get("minMin", 0), item.get("maxMin"), item.get("title", ""))
        how = "search"
    if not page:
        return None
    m = meta_of(page)
    src = keep_playable(sources_of(page))
    if not src:
        log("   - no copy opened, left out")
        return None
    thumb = f"thumbs/{tid}.jpg" if save_thumb(m["thumbUrl"], os.path.join(THUMBS, f"{tid}.jpg")) else None
    wide = None
    if featured and save_thumb(m["thumbUrl"], os.path.join(THUMBS, f"{tid}-hero.jpg"), 960):
        wide = f"thumbs/{tid}-hero.jpg"
    log(f"  ok [{how}] {m['file']}  {m['minutes']} min  {', '.join(s['label'] for s in src)}  {m['license']}")
    return {
        "file": m["file"], "sources": src, "durationSec": m["durationSec"], "minutes": m["minutes"],
        "thumb": thumb, "wide": wide, "licenseFound": m["license"], "author": m["author"],
    }


def fallback(src):
    """Offline catalog: only titles given by exact file name; the app works out the links itself."""
    out = []
    for t in src:
        e = {k: v for k, v in t.items() if k not in ("q", "minMin", "maxMin", "episodes")}
        e.setdefault("kids", False)
        e.setdefault("featured", False)
        if t.get("episodes"):
            eps = [{k: v for k, v in ep.items() if k not in ("q", "minMin", "maxMin")} for ep in t["episodes"] if ep.get("file")]
            if not eps:
                continue
            e["episodes"] = eps
            e["file"] = eps[0]["file"]
            e.setdefault("license", eps[0].get("license"))
        elif not t.get("file"):
            continue
        out.append(e)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(len(out), "titles in the fallback catalog")
    return 0


def main():
    os.makedirs(THUMBS, exist_ok=True)
    src = json.load(open(SRC, encoding="utf-8"))
    if "--fallback" in sys.argv:
        return fallback(src)
    ping = api({"action": "query", "meta": "siteinfo"})
    if not ping:
        log("Commons can't be reached: keeping the committed catalog.json")
        return 0
    out, dropped = [], []
    for t in src:
        log(f"- {t['title']}")
        e = {k: v for k, v in t.items() if k not in ("q", "minMin", "maxMin", "episodes")}
        e.setdefault("kids", False)
        e.setdefault("featured", False)
        if t.get("episodes"):
            eps = []
            for ep in t["episodes"]:
                r = resolve_item(dict(ep, title=ep["title"]), f"{t['id']}-e{ep['number']}", False)
                if not r:
                    log(f"  - episode {ep['number']} '{ep['title']}' not found, left out")
                    dropped.append(f"{t['title']}: {ep['title']}")
                    continue
                x = {k: v for k, v in ep.items() if k not in ("q", "minMin", "maxMin")}
                x.update(file=r["file"], sources=r["sources"], durationSec=r["durationSec"], minutes=r["minutes"],
                         thumb=r["thumb"])
                x.setdefault("license", r["licenseFound"])
                x.setdefault("year", t.get("year"))
                eps.append(x)
            if not eps:
                dropped.append(t["title"])
                continue
            e["episodes"] = eps
            first = eps[0]
            e["file"] = first["file"]
            e["thumb"] = first.get("thumb")
            # a wide picture for the big banner
            if t.get("featured"):
                p = os.path.join(THUMBS, f"{t['id']}-e{first['number']}.jpg")
                hero = os.path.join(THUMBS, f"{t['id']}-hero.jpg")
                page = by_file(first["file"])
                if page and save_thumb(meta_of(page)["thumbUrl"], hero, 960):
                    e["wide"] = f"thumbs/{t['id']}-hero.jpg"
                elif os.path.exists(p):
                    e["wide"] = first.get("thumb")
            e.setdefault("license", first.get("license"))
            e["minutes"] = sum(x.get("minutes") or 0 for x in eps)
        else:
            r = resolve_item(t, t["id"], t.get("featured", False))
            if not r:
                log("  - not found, left out")
                dropped.append(t["title"])
                continue
            e.update(file=r["file"], sources=r["sources"], durationSec=r["durationSec"], minutes=r["minutes"],
                     thumb=r["thumb"], wide=r["wide"])
            e.setdefault("license", r["licenseFound"])
            if not e.get("credit"):
                e["credit"] = r["author"] or "Wikimedia Commons"
        out.append(e)

    if len(out) < 10:
        log(f"Only {len(out)} titles resolved, keeping the committed catalog.json")
        return 0
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    used = set()
    for e in out:
        for k in ("thumb", "wide"):
            if e.get(k):
                used.add(os.path.basename(e[k]))
        for ep in e.get("episodes") or []:
            if ep.get("thumb"):
                used.add(os.path.basename(ep["thumb"]))
    for f in os.listdir(THUMBS):
        if f not in used:
            os.remove(os.path.join(THUMBS, f))
    size = sum(os.path.getsize(os.path.join(THUMBS, f)) for f in os.listdir(THUMBS))
    log(f"\nRESULT: {len(out)} titles in the app, {len(dropped)} left out, thumbnails {len(used)} files ({size // 1024} KB)")
    for d in dropped:
        log("  left out:", d)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as ex:  # noqa: BLE001
        print("resolver crashed, keeping the committed catalog:", ex)
        sys.exit(0)
