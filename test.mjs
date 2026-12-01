import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
assert.match(html, /<title>DevOps CI\/CD Lab<\/title>/);
assert.match(html, /<h1>CI\/CD deployment successful<\/h1>/);
console.log('Built page passed both checks');
