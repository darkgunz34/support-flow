#!/usr/bin/env node
/**
 * Détecteur déterministe d'écarts aux conventions API SupportFlow.
 *
 * Règle vérifiée (déterministe, sans dépendance) : tout handler de route d'un
 * contrôleur NestJS (`@Get/@Post/@Put/@Patch/@Delete`) doit déclarer un type de
 * retour `Envelope<...>` (éventuellement `Promise<Envelope<...>>`) — c'est la
 * matérialisation de l'enveloppe `{data, meta}` (conventions-api.md §1 et §4).
 *
 * Le script FAIT l'analyse ; le modèle FAIT le jugement et la correction, et
 * vérifie les autres règles (pagination, erreurs, tests) contre la doc.
 *
 * Usage : node check.mjs [chemin...]        (défaut : src)
 * Sortie : une ligne par violation ; code de sortie 1 s'il y en a, 0 sinon.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROUTE_RE = /@(Get|Post|Put|Patch|Delete)\s*\(/;
const RETURN_RE = /\)\s*:\s*([^{]+?)\s*\{/s;

function collectControllers(target, acc) {
  if (!existsSync(target)) {
    console.error(`chemin introuvable : ${target}`);
    return acc;
  }
  const st = statSync(target);
  if (st.isDirectory()) {
    for (const entry of readdirSync(target)) collectControllers(join(target, entry), acc);
  } else if (target.endsWith('.controller.ts')) {
    acc.push(target);
  }
  return acc;
}

function auditFile(file) {
  const violations = [];
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (!ROUTE_RE.test(lines[i])) continue;
    // Rassemble la signature jusqu'à trouver le type de retour `): ... {`.
    // On ne s'arrête PAS au premier `{` : un paramètre à type objet inline
    // (ex. `@Body() body: { status?: string }`) en contient un avant le corps.
    let sig = '';
    for (let j = i + 1; j < lines.length && j <= i + 25; j++) {
      sig += lines[j] + '\n';
      if (RETURN_RE.test(sig)) break;
    }
    const decorator = lines[i].trim();
    const match = sig.match(RETURN_RE);
    if (!match) {
      violations.push({ line: i + 1, rule: 'type-de-retour', detail: `route ${decorator} sans type de retour explicite` });
      continue;
    }
    const ret = match[1].replace(/\s+/g, ' ').trim();
    if (!/Envelope\s*</.test(ret)) {
      violations.push({ line: i + 1, rule: 'enveloppe', detail: `route ${decorator} : retour "${ret}" — attendu Envelope<...>` });
    }
  }
  return violations;
}

const targets = process.argv.slice(2);
const files = [];
for (const t of (targets.length ? targets : ['src'])) collectControllers(t, files);

let total = 0;
for (const file of files) {
  const violations = auditFile(file);
  total += violations.length;
  for (const v of violations) {
    console.log(`${file}:${v.line} | ${v.rule} | ${v.detail}`);
  }
}

if (files.length === 0) {
  console.log('aucun contrôleur (*.controller.ts) trouvé.');
} else if (total === 0) {
  console.log(`OK — ${files.length} contrôleur(s) analysé(s), aucune violation.`);
} else {
  console.log(`\n${total} violation(s) sur ${files.length} contrôleur(s).`);
}

process.exit(total > 0 ? 1 : 0);
