import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const script = fileURLToPath(new URL('../../location-codes.ts', import.meta.url));
let workspace: string;

beforeEach(() => {
  workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'location-codes-'));
});

afterEach(() => {
  fs.rmSync(workspace, { recursive: true, force: true });
});

function writeSource(file: string, contents: string) {
  const target = path.join(workspace, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
  return target;
}

function run(mode: string) {
  return spawnSync(process.execPath, [script, mode], { cwd: workspace, encoding: 'utf8' });
}

describe('location codes', () => {
  it('reports and corrects only country codes in location sets', () => {
    const fieldSource = '{\n  "label": "us 🇬🇧",\n  "locationSet": { "exclude": ["fr", "Planet"], "include": ["us", "gB", "DE", "Q46", "001"] }\n}\n';
    const presetSource = '{"tags":{"country":"nz"},"locationSet":{"exclude":["nz"]}}';
    const field = writeSource('data/fields/nested/sample.json', fieldSource);
    const preset = writeSource('data/presets/sample.json', presetSource);
    const ignored = writeSource('data/other/sample.json', '{"locationSet":{"include":["ca"]}}');

    const check = run('--check');
    expect(check.status).toBe(1);
    const preview = run('--changes');
    expect(preview.status).toBe(0);
    const report = JSON.parse(preview.stdout);
    expect(report).toEqual({
      summary: { affectedFiles: 2, totalChanges: 4 },
      changes: [
        { file: path.join('data', 'fields', 'nested', 'sample.json'), path: 'locationSet.include[0]', before: 'us', after: 'US' },
        { file: path.join('data', 'fields', 'nested', 'sample.json'), path: 'locationSet.include[1]', before: 'gB', after: 'GB' },
        { file: path.join('data', 'fields', 'nested', 'sample.json'), path: 'locationSet.exclude[0]', before: 'fr', after: 'FR' },
        { file: path.join('data', 'presets', 'sample.json'), path: 'locationSet.exclude[0]', before: 'nz', after: 'NZ' }
      ]
    });
    expect(fs.readFileSync(field, 'utf8')).toBe(fieldSource);
    expect(fs.readFileSync(preset, 'utf8')).toBe(presetSource);

    const fix = run('--fix');
    expect(fix.status).toBe(0);
    expect(JSON.parse(fix.stdout)).toEqual(report);
    expect(fs.readFileSync(field, 'utf8')).toBe('{\n  "label": "us 🇬🇧",\n  "locationSet": { "exclude": ["FR", "Planet"], "include": ["US", "GB", "DE", "Q46", "001"] }\n}\n');
    expect(fs.readFileSync(preset, 'utf8')).toBe('{"tags":{"country":"nz"},"locationSet":{"exclude":["NZ"]}}');
    expect(fs.readFileSync(ignored, 'utf8')).toBe('{"locationSet":{"include":["ca"]}}');

    expect(run('--check').status).toBe(0);
    const repeated = run('--fix');
    expect(repeated.status).toBe(0);
    expect(JSON.parse(repeated.stdout)).toEqual({ summary: { affectedFiles: 0, totalChanges: 0 }, changes: [] });
  });

  it('rejects duplicate country codes before modifying any files', () => {
    const fieldSource = '{"locationSet":{"include":["us"]}}';
    const presetSource = '{"locationSet":{"exclude":["gb","GB"]}}';
    const field = writeSource('data/fields/sample.json', fieldSource);
    const preset = writeSource('data/presets/sample.json', presetSource);

    const result = run('--fix');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('locationSet.exclude: duplicate country code GB after normalization');
    expect(fs.readFileSync(field, 'utf8')).toBe(fieldSource);
    expect(fs.readFileSync(preset, 'utf8')).toBe(presetSource);
  });

  it('rejects invalid JSON before modifying any files', () => {
    const fieldSource = '{"locationSet":{"include":["us"]}}';
    const field = writeSource('data/fields/sample.json', fieldSource);
    writeSource('data/presets/invalid.json', '{');

    const result = run('--fix');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(path.join('data', 'presets', 'invalid.json'));
    expect(fs.readFileSync(field, 'utf8')).toBe(fieldSource);
  });
});
