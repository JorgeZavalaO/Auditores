import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');

test('the selected homepage and shared site sources retain their approved contracts', () => {
  const baselines = {
    'src/components/HomePage.astro': '1D220F91BF2BF16070FAC2234D27804185A71C9A04818EE4ED330B8002B28BE5',
    'src/data/site.ts': 'CEAE043F9219C655225074D0220D15D21AF322517286E1B7679954820BC90F28',
    'src/styles/global.css': '55C49749F768634CCAFE068C9232C53830109B5878FD8025D2C399F836EE691B',
    'src/components/Brand.astro': '5EA541FFEF7ECF09450A9CA67670FC34543A4709B099D0DBC4DCC6D35A05D906',
  };

  for (const [path, expected] of Object.entries(baselines)) {
    const content = readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
    const actual = createHash('sha256').update(content).digest('hex').toUpperCase();
    assert.equal(actual, expected, `Approved source changed: ${path}`);
  }
});
