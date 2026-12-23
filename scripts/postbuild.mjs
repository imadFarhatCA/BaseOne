// Gives the static 404 fallback a proper title and noindex.
import { readFileSync, writeFileSync } from 'node:fs';
const p = 'build/404.html';
let t = readFileSync(p, 'utf8');
if (!/<title>/.test(t)) t = t.replace('</head>', '<title>Page not found - Base One</title><meta name="robots" content="noindex"></head>');
writeFileSync(p, t);
