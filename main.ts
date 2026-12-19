import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A judged competition with no input: the text written is the entry.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/tmp/makefun';
mkdirSync(dir, { recursive: true });

writeFileSync(join(dir, 'entry.txt'), 'Boost make.fun\'s newest posts on X', 'utf8');
