// Pings IndexNow (Bing, DuckDuckGo, Yahoo, ChatGPT Search, Yandex) with every URL in TallyRio's live sitemap.
const HOST = "www.tallyrio.com";
const KEY = "a7f9c2e4b1d8405fa3e2c9b7d6f1842e";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const xmlRes = await fetch(SITEMAP_URL);
  if (!xmlRes.ok) throw new Error(`Failed to fetch sitemap: ${xmlRes.status}`);
  const xml = await xmlRes.text();

  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1].trim());
  console.log(`Found ${urls.length} URLs in sitemap.`);

  if (urls.length === 0) throw new Error("No URLs found in sitemap!");

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(text);
  if (!res.ok && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
