// Tells Bing (and through it ChatGPT and Copilot), Yandex and other IndexNow engines that pages changed.
// Run after a deploy goes live:  npm run indexnow
// Optional: pass paths to send only those, e.g.  npm run indexnow -- /pricing /compare
// The key is public by design: it is served at https://mustercs.com/38e9a50199a8ab06fb591b420fb3242c.txt
const HOST = "mustercs.com";
const KEY = "38e9a50199a8ab06fb591b420fb3242c";

async function allUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`) : await allUrls();

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status} ${res.statusText}`);
if (res.status >= 300) console.log(await res.text());
