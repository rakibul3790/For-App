"""Checks that every demo video in FreeCatalog.kt exists on Wikimedia Commons,
has 720p/480p copies, and prints its licence. Report only; never fails the build."""
import json, re, sys, urllib.parse, urllib.request

src = open("app/src/main/java/com/rakib/reelix/data/FreeCatalog.kt", encoding="utf-8").read()
files = sorted(set(re.findall(r'"([^"\n]+\.(?:webm|ogv))"', src)))
print(f"{len(files)} video files in the catalog\n")
UA = {"User-Agent": "Reelune/2.0 (Android video app)"}
problems = 0
for i in range(0, len(files), 20):
    chunk = files[i:i + 20]
    q = urllib.parse.urlencode({
        "action": "query", "format": "json", "formatversion": "2",
        "prop": "videoinfo", "viprop": "url|derivatives|extmetadata",
        "titles": "|".join("File:" + f for f in chunk),
    })
    try:
        data = json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers=UA), timeout=30))
    except Exception as e:
        print("could not reach Commons:", e)
        sys.exit(0)
    for page in data["query"]["pages"]:
        title = page["title"]
        if page.get("missing") or not page.get("videoinfo"):
            problems += 1
            print(f"MISSING  {title}")
            continue
        vi = page["videoinfo"][0]
        meta = vi.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "?")
        heights = sorted({d.get("height") for d in vi.get("derivatives", []) if d.get("type", "").startswith("video/webm")} - {None})
        has = [h for h in (720, 480) if h in heights]
        flag = "OK     " if has or not title.lower().endswith(".ogv") else "NO-COPY"
        if not has:
            problems += 1
        print(f"{flag}  {title}  | licence: {lic} | copies: {heights}")
print(f"\n{problems} file(s) need a look")
