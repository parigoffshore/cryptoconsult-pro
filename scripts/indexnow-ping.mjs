mkdir -p scripts
cat << 'EOF' > scripts/indexnow-ping.mjs
#!/usr/bin/env node

const HOST = 'cryptoconsult.me';
const KEY = '1058a546b1404e63afb15339ef82f897';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';

async function main() {
  // 1. Vérifier que le fichier clé est déjà déployé (évite un 403)
  const keyRes = await fetch(`${KEY_LOCATION}?v=${Date.now()}`);
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (!keyRes.ok || keyText !== KEY) {
    console.error(
      `Fichier clé pas encore disponible sur ${KEY_LOCATION} (HTTP ${keyRes.status}). Attends 1-2 min la fin du déploiement Netlify puis relance.`
    );
    process.exit(1);
  }

  // 2. Utiliser les URLs passées en arguments, sinon tout le sitemap.xml
  let urlList = process.argv.slice(2).filter((u) => u.startsWith(`https://${HOST}`));
  if (urlList.length === 0) {
    const smRes = await fetch(`${SITEMAP_URL}?v=${Date.now()}`);
    if (!smRes.ok) {
      console.error(`Impossible de lire ${SITEMAP_URL} (HTTP ${smRes.status}).`);
      process.exit(1);
    }
    const xml = await smRes.text();
    urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  }

  if (urlList.length === 0) {
    console.error('Aucune URL à soumettre.');
    process.exit(1);
  }

  // 3. Soumission groupée à IndexNow
  const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const body = (await res.text()).trim();
  console.log(`IndexNow -> HTTP ${res.status} (${urlList.length} URLs soumises)${body ? ` | ${body}` : ''}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
