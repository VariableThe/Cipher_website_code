const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, 'scripts.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

function process(kind, action, value, key) {
    const prefix = kind.toLowerCase();
    const fields = {
        [prefix + 'InputText']: { value },
        [prefix + 'KeyText']: { value: key },
        [prefix + 'Result']: { textContent: '' },
    };
    const context = vm.createContext({ document: { getElementById: (id) => fields[id] } });
    vm.runInContext(source, context);
    context['process' + kind](action);
    return fields[prefix + 'Result'].textContent;
}

for (const kind of ['Vigenere', 'Autokey']) {
    test(kind + ' new mode round trips punctuation and ignores non-letter key characters', () => {
        const encoded = process(kind, 'encode', 'Test run, 5:59!', 'M Y_2KEY');
        assert.equal(encoded, process(kind, 'encode', 'Test run, 5:59!', 'MYKEY'));
        assert.equal(process(kind, 'decode', encoded.slice('Result: '.length), 'MYKEY'), 'Result: TEST RUN, 5:59!');
    });

    test(kind + ' current mode rejects a missing letter key', () => {
        assert.match(process(kind, 'encode', 'TEST', '123'), /at least one letter/);
        assert.match(process(kind, 'decode', 'TEST', ''), /at least one letter/);
    });

    test(kind + ' exposes an explicit legacy button and rejects a missing original key', () => {
        assert(html.includes(`process${kind}('decode-legacy')`));
        assert.match(process(kind, 'decode-legacy', 'TEST', ''), /original key/);
    });
}

test('legacy Vigenère decodes fixtures made with non-letter key characters', () => {
    assert.equal(process('Vigenere', 'decode-legacy', 'TIXPA MKMMZ', 'M_'), 'Result: HELLO AGAIN');
    assert.equal(process('Vigenere', 'decode-legacy', 'LIPPS', '_'), 'Result: HELLO');
});

test('legacy Autokey decodes fixtures using the original space alignment', () => {
    assert.equal(process('Autokey', 'decode-legacy', 'ZINCS VWENV', 'SECRET'), 'Result: HELLO WORLD');
    assert.equal(process('Autokey', 'decode-legacy', 'CPQ FTV', 'COOL'), 'Result: ABC DEF');
});
