// Renders every reel to ../reels/<rank>-<reel-id>.mp4 (H.264) then normalises loudness.
import { execSync } from "node:child_process";
const B = process.env.BROWSER || "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const ids = (process.argv.slice(2).length ? process.argv.slice(2) : [
  "r01-1744853310127656","r02-2289054481910129","r03-1815006339499056","r04-1602122711655236","r05-1672204404456335",
  "r06-1078426644898738","r07-2227193078139160","r11-1731774654573990","r21-2145443739387236"]);
for (const id of ids) {
  const [r, reel] = id.split("-");
  const file = `${r.slice(1)}-${reel}.mp4`;
  execSync(`npx remotion render src/index.ts ${id} out/${file} --browser-executable=${B} --concurrency=2 --crf=22 --log=error`, { stdio: "inherit" });
  execSync(`ffmpeg -v error -y -i out/${file} -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=9" -ar 44100 -c:a aac -b:a 160k ../reels/${file}`, { stdio: "inherit" });
  console.log("done", file);
}
