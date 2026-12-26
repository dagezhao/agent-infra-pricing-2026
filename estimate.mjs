#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, 'pricing-2026.json'), 'utf-8'));

console.log(`\n=== ${dataset.dataset} (v${dataset.version}, verified ${dataset.lastVerified}) ===\n`);
for (const v of dataset.vendors) {
  console.log(`[${v.layer.toUpperCase().padEnd(8)}] ${v.name.padEnd(24)} | ${v.normalizedUnitLabel}`);
}
console.log('\nRun full interactive workload simulations at: https://agentinfracost.com/\n');
