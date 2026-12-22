import fs from 'fs';
import json from '@eslint/json';

const mode = process.argv[2];
if (mode !== '--check' && mode !== '--changes' && mode !== '--fix') {
  console.error('Usage: node scripts/location-codes.ts [--check|--changes|--fix]');
  process.exit(1);
}

const changes: { file: string; path: string; before: string; after: string }[] = [];
const affectedFiles = new Set<string>();
const pendingWrites = new Map<string, string>();

for (const file of fs.globSync(['data/fields/**/*.json', 'data/presets/**/*.json']).sort()) {
  const source = fs.readFileSync(file, 'utf8');
  const parsed = json.languages.json.parse({ path: file, physicalPath: file, body: source, bom: false }, { languageOptions: {} });
  if (!parsed.ok) {
    console.error(`${file}: ${parsed.errors.map(error => error.message).join(', ')}`);
    process.exit(1);
  }

  const root = parsed.ast.body;
  if (root.type !== 'Object') continue;
  const locationSet = root.members.findLast(member => member.name.type === 'String' && member.name.value === 'locationSet')?.value;
  if (locationSet?.type !== 'Object') continue;

  const edits: { start: number; end: number; replacement: string }[] = [];
  for (const key of ['include', 'exclude']) {
    const codes = locationSet.members.findLast(member => member.name.type === 'String' && member.name.value === key)?.value;
    if (codes?.type !== 'Array') continue;

    const normalizedCodes = new Map<string, string>();
    for (const [index, { value }] of codes.elements.entries()) {
      if (value.type !== 'String' || !/^[A-Za-z]{2}$/.test(value.value)) continue;

      const code = value.value;
      const uppercase = code.toUpperCase();
      const previous = normalizedCodes.get(uppercase);
      if (mode === '--fix' && previous !== undefined && (previous !== uppercase || code !== uppercase)) {
        console.error(`${file}: locationSet.${key}: duplicate country code ${uppercase} after normalization`);
        process.exit(1);
      }
      normalizedCodes.set(uppercase, code);
      if (code === uppercase) continue;

      changes.push({
        file,
        path: `locationSet.${key}[${index}]`,
        before: code,
        after: uppercase
      });
      affectedFiles.add(file);
      edits.push({ start: value.loc.start.offset, end: value.loc.end.offset, replacement: JSON.stringify(uppercase) });
    }
  }

  if (mode === '--fix' && edits.length) {
    let updated = source;
    for (const { start, end, replacement } of edits.sort((a, b) => b.start - a.start)) {
      updated = updated.slice(0, start) + replacement + updated.slice(end);
    }
    pendingWrites.set(file, updated);
  }
}

if (mode === '--fix') {
  for (const [file, updated] of pendingWrites) {
    fs.writeFileSync(file, updated);
  }
}

if (mode === '--check') {
  for (const { file, path, before, after } of changes) {
    console.log(`${file}: ${path}: ${before} -> ${after}`);
  }
  console.log(`Found ${changes.length} country code violations in ${affectedFiles.size} files.`);
  process.exitCode = changes.length > 0 ? 1 : 0;
} else {
  console.log(JSON.stringify({
    summary: {
      affectedFiles: affectedFiles.size,
      totalChanges: changes.length
    },
    changes
  }, null, 4));
}
