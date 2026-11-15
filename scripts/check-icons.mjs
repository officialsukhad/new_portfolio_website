import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const portfolio = readFileSync('components/portfolio.tsx', 'utf8');
const brands = readFileSync('components/brand-icons.tsx', 'utf8');
const lucideImport = portfolio.match(/import\s*\{([^}]+)\}\s*from ['"]lucide-react['"]/s);
assert.ok(lucideImport, 'Lucide import missing');
assert.ok(!/\b(?:Github|Linkedin)\b/.test(lucideImport[1]), 'Brand icons must not be imported from Lucide');
assert.match(portfolio, /import \{ Github, Linkedin \} from ['"]@\/components\/brand-icons['"]/);
assert.match(brands, /export function Github\(/);
assert.match(brands, /export function Linkedin\(/);
assert.ok((brands.match(/<svg\b/g) ?? []).length === 2, 'Expected two inline SVG brand icons');
console.log('Brand icon imports and SVG components verified.');
