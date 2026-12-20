function processVigenere(action) {
    const message = document.getElementById('vigenereInputText').value.toUpperCase();
    const originalKey = document.getElementById('vigenereKeyText').value.toUpperCase();
    const legacy = action === 'decode-legacy';
    const key = legacy ? originalKey : originalKey.replace(/[^A-Z]/g, '');
    let result = '';

    if (key === '') {
        document.getElementById('vigenereResult').textContent = legacy
            ? 'Please enter the original key.'
            : 'Please enter a key containing at least one letter (A-Z).';
        return;
    }

    if (action === 'encode') {
        result = encodeVigenere(message, key);
    } else if (action === 'decode' || legacy) {
        result = decodeVigenere(message, key);
    }

    document.getElementById('vigenereResult').textContent = 'Result: ' + result;
}

function encodeVigenere(message, key) {
    let encodedMessage = '';

    for (let i = 0; i < message.length; i++) {
        let messageChar = message.charCodeAt(i);
        let keyChar = key.charCodeAt(i % key.length);

        if (messageChar >= 65 && messageChar <= 90) {
            let shift = (messageChar - 65 + keyChar - 65) % 26;
            let encodedChar = String.fromCharCode(shift + 65);
            encodedMessage += encodedChar;
        } else {
            encodedMessage += message[i];
        }
    }

    return encodedMessage;
}

function decodeVigenere(message, key) {
    let decodedMessage = '';

    for (let i = 0; i < message.length; i++) {
        let messageChar = message.charCodeAt(i);
        let keyChar = key.charCodeAt(i % key.length);

        if (messageChar >= 65 && messageChar <= 90) {
            let shift = (messageChar - 65 - (keyChar - 65) + 26) % 26;
            let decodedChar = String.fromCharCode(shift + 65);
            decodedMessage += decodedChar;
        } else {
            decodedMessage += message[i];
        }
    }

    return decodedMessage;
}

function processAutokey(action) {
    const message = document.getElementById('autokeyInputText').value.toUpperCase();
    const originalKey = document.getElementById('autokeyKeyText').value.toUpperCase();
    const legacy = action === 'decode-legacy';
    const key = legacy ? originalKey : originalKey.replace(/[^A-Z]/g, '');
    let result = '';

    if (key === '') {
        document.getElementById('autokeyResult').textContent = legacy
            ? 'Please enter the original key.'
            : 'Please enter a key containing at least one letter (A-Z).';
        return;
    }

    if (action === 'encode') {
        result = encodeAutokey(message, key);
    } else if (action === 'decode') {
        result = decodeAutokey(message, key);
    } else if (legacy) {
        result = decodeLegacyAutokey(message, key);
    }

    document.getElementById('autokeyResult').textContent = 'Result: ' + result;
}

function encodeAutokey(message, key) {
    let encodedMessage = '';
    // The key stream is the key followed by the ciphertext letters.
    // Spaces and punctuation pass through and never enter the key stream.
    let keyStream = key;
    let keyIndex = 0;
    for (let i = 0; i < message.length; i++) {
        let messageChar = message.charCodeAt(i);

        if (messageChar >= 65 && messageChar <= 90) {
            let keyChar = keyStream.charCodeAt(keyIndex);
            keyIndex++;
            let shift = (messageChar - 65 + keyChar - 65) % 26;
            let encodedChar = String.fromCharCode(shift + 65);
            encodedMessage += encodedChar;
            keyStream += encodedChar;
        } else {
            encodedMessage += message[i];
        }
    }
    return encodedMessage;
}

function decodeAutokey(message, key) {
    let decodedMessage = '';
    // Same key stream as encodeAutokey: the key followed by the ciphertext letters only.
    let keyStream = key;
    let keyIndex = 0;

    for (let i = 0; i < message.length; i++) {
        let messageChar = message.charCodeAt(i);

        if (messageChar >= 65 && messageChar <= 90) {
            let keyChar = keyStream.charCodeAt(keyIndex);
            keyIndex++;
            let shift = (messageChar - 65 - (keyChar - 65) + 26) % 26;
            let decodedChar = String.fromCharCode(shift + 65);
            decodedMessage += decodedChar;
            keyStream += message[i];
        } else {
            decodedMessage += message[i];
        }
    }

    return decodedMessage;
}

// Keep the former character alignment for old demo output, using its original key.
function decodeLegacyAutokey(message, key) {
    let decodedMessage = '';
    let combinedText = key + message;

    for (let i = 0; i < message.length; i++) {
        let messageChar = message.charCodeAt(i);
        let keyChar = combinedText.charCodeAt(i);

        if (messageChar >= 65 && messageChar <= 90) {
            let shift = (messageChar - 65 - (keyChar - 65) + 26) % 26;
            let decodedChar = String.fromCharCode(shift + 65);
            decodedMessage += decodedChar;
        } else {
            decodedMessage += message[i];
        }
    }

    return decodedMessage;
}
