// Formats the game's JavaScript in Allman style (opening braces on their own line, 4-space indent, one statement per line)
// and proves nothing changed: each file is parsed before and after and the two syntax trees must be identical
// (positions, raw text and comments ignored). A file whose tree differs is left untouched and reported.
//   node tools/fmt/fmt.js            format every file in src/order.txt (src/js)
//   node tools/fmt/fmt.js FILE...    format just these
//   node tools/fmt/fmt.js --check    report files that are not formatted (exit 1 if any)
const fs = require('fs'), path = require('path');
const beautify = require('js-beautify').js, acorn = require('acorn');
const ROOT = path.resolve(__dirname, '../..');
const OPTS = {
    indent_size: 4, indent_char: ' ', brace_style: 'expand', preserve_newlines: true, max_preserve_newlines: 2,
    space_in_paren: false, space_in_empty_paren: false, jslint_happy: false, space_after_anon_function: false,
    keep_array_indentation: false, break_chained_methods: false, unescape_strings: false, wrap_line_length: 0,
    end_with_newline: true, operator_position: 'before-newline', indent_empty_lines: false, templating: ['none'],
};
const PARSE = { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true };
function shape(node) {
    if (Array.isArray(node)) return node.map(shape);
    if (!node || typeof node !== 'object') return node;
    const out = {};
    for (const k of Object.keys(node)) {
        if (k === 'start' || k === 'end' || k === 'loc' || k === 'range' || k === 'raw') continue;
        const v = node[k];
        out[k] = typeof v === 'bigint' ? String(v) : (v instanceof RegExp ? String(v) : shape(v));
    }
    return out;
}
const same = (a, b) => JSON.stringify(shape(acorn.parse(a, PARSE))) === JSON.stringify(shape(acorn.parse(b, PARSE)));
const args = process.argv.slice(2), check = args.includes('--check');
let files = args.filter(a => !a.startsWith('--'));
if (!files.length) files = fs.readFileSync(path.join(ROOT, 'src/order.txt'), 'utf8').split('\n').map(s => s.trim()).filter(s => s.startsWith('js/')).map(s => path.join(ROOT, 'src', s));
let changed = 0, bad = 0, unformatted = 0;
for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    let out = beautify(src, OPTS);
    for (let i = 0; i < 3; i++) { const again = beautify(out, OPTS); if (again === out) break; out = again; } // a few files settle on the second pass
    if (out === src) continue;
    if (check) { unformatted++; console.log('not formatted:', path.relative(ROOT, f)); continue; }
    let ok = false;
    try { ok = same(src, out); } catch (e) { console.log('PARSE FAIL', path.relative(ROOT, f), e.message); }
    if (!ok) { bad++; console.log('SKIPPED (tree changed):', path.relative(ROOT, f)); continue; }
    fs.writeFileSync(f, out); changed++;
}
console.log(check ? `${unformatted} file(s) not formatted` : `formatted ${changed} file(s)` + (bad ? `, ${bad} skipped` : ''));
process.exit(check && unformatted ? 1 : bad ? 2 : 0);
