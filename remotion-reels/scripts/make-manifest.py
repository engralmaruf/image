#!/usr/bin/env python3
"""Builds reels/manifest.csv and prints the captions. Usage: make-manifest.py <branch>"""
import csv, json, sys, os
branch = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
src = {"01":"1744853310127656","02":"2289054481910129","03":"1815006339499056","04":"1602122711655236","05":"1672204404456335","06":"1078426644898738","07":"2227193078139160","11":"1731774654573990","21":"2145443739387236"}
src={}
items = json.load(open(os.path.join(here, "captions.json")))
out = os.path.join(here, "..", "..", "reels", "manifest.csv")
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["rank", "reel_id", "source_link", "video_url", "caption"])
    for it in items:
        cta = f"Comment {it['kw']} and I'll send it to your inbox." if it["kw"] else ""
        lines = [it["body"][0], ""] + it["body"][1:] + [""]
        if cta: lines += [cta, ""]
        lines += ["Need AI automation for your business? Check my bio.", "", it["tags"]]
        cap = "\n".join(lines)
        assert len(it["tags"].split()) <= 5
        name = f"{it['rank']}-{it['reel_id']}.mp4"
        url = f"https://raw.githubusercontent.com/engralmaruf/image/{branch}/reels/{name}"
        w.writerow([str(int(it["rank"])), it["reel_id"], f"https://www.facebook.com/reel/{it['reel_id']}", url, cap])
print("wrote", out)
