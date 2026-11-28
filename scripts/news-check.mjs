/**
 * Contrôles structurels d'un article. Ils ne vérifient ni les faits, ni
 * l'accessibilité ou l'autorité des sources : ces vérifications restent éditoriales.
 * Usage : node scripts/news-check.mjs src/content/actualites/<slug>.md
 */
import { readFile } from 'node:fs/promises';
import { config } from './news.config.mjs';

const file = process.argv[2];
if (!file) { console.error('Usage : node scripts/news-check.mjs <fichier.md>'); process.exit(1); }

const raw = (await readFile(file, 'utf8')).replace(/\r\n/g, '\n');
const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!m) { console.error('✗ Frontmatter introuvable.'); process.exit(1); }
const [, fm, body] = m;
const checks = [];
const notes = [];
const add = (ok, label) => checks.push({ ok: !!ok, label });
const field = (name) => {
  const r = fm.match(new RegExp('^' + name + ':\\s*(.+)$', 'm'));
  return r ? r[1].trim().replace(/^["']|["']$/g, '') : null;
};
const title = field('title');
const metaTitle = field('metaTitle');
const description = field('description');
const date = field('publishedAt');
const updated = field('updatedAt');
const isoDate = (value) => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
};
add(title, 'title présent');
add(metaTitle, 'metaTitle présent');
add(description, 'description présente');
add(isoDate(date), 'publishedAt : date valide AAAA-MM-JJ');
add(!updated || (isoDate(updated) && updated >= date), 'updatedAt absent ou cohérent avec la publication');
if (metaTitle && (metaTitle.length < 35 || metaTitle.length > 75)) notes.push('Vérifier la lisibilité du metaTitle (' + metaTitle.length + ' caractères).');
if (description && (description.length < 100 || description.length > 180)) notes.push('Vérifier la description (' + description.length + ' caractères).');

const sourcesBlock = fm.match(/^sources:[ \t]*\n((?:[ \t]+[^\n]*(?:\n|$)|[ \t]*\n)*)/m)?.[1] ?? '';
const srcLabels = (sourcesBlock.match(/^\s*-\s*label:/gm) || []).length;
const srcUrls = [...sourcesBlock.matchAll(/^\s*url:\s*["']?(https?:\/\/[^\s"'<>]+)["']?\s*$/gm)].map((x) => x[1]);
const validUrls = srcUrls.filter((value) => {
  try { const u = new URL(value); return u.hostname.includes('.') && !['example.com', 'example.org'].includes(u.hostname) && !value.includes('…'); }
  catch { return false; }
});
add(srcLabels > 0 && validUrls.length === srcLabels, 'sources : au moins un lien HTTP(S) pour chaque source déclarée');
const faqCount = (fm.match(/^\s*-\s*question:/gm) || []).length;
const answerCount = (fm.match(/^\s*answer:/gm) || []).length;
add(faqCount === answerCount, 'FAQ facultative : chaque question a une réponse');
add(!/^#\s/m.test(body), 'pas de H1 dans le corps (le titre de page est généré)');
add(/^##\s+\S/m.test(body), 'au moins un intertitre H2 dans le corps');
const links = [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((x) => x[1]);
const uniqueLinks = [...new Set(links)];
add(uniqueLinks.length >= config.internalLinks.min, 'au moins ' + config.internalLinks.min + ' lien interne distinct');
if (uniqueLinks.length > config.internalLinks.max) notes.push('Vérifier la pertinence des ' + uniqueLinks.length + ' liens internes.');

let failed = 0;
for (const c of checks) { console.log((c.ok ? '✓ ' : '✗ ') + c.label); if (!c.ok) failed++; }
for (const note of notes) console.log('ℹ ' + note);
console.log(failed ? '\n' + failed + ' point(s) à corriger.' : '\nContrôles structurels validés. Vérifier manuellement les faits et les sources.');
process.exit(failed ? 1 : 0);
