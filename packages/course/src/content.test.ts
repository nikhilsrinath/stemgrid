import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { checkContent, type ContentFile } from './index.ts';

const dir = new URL('../content/', import.meta.url);
for (const f of readdirSync(dir).filter(f => f.endsWith('.json'))) {
  test(`content/${f} passes the course's checks`, () => {
    const raw = JSON.parse(readFileSync(new URL(f, dir), 'utf8')) as ContentFile;
    assert.deepEqual(checkContent(raw), []);
  });
}
