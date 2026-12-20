# Cipher Tool

Browser demos for the historical Vigenère and ciphertext-autokey ciphers. These are teaching tools, not a way to protect real data.

Open `index.html` in a browser. Encoding and current decoding use the letters A–Z from the key, with case ignored. Current Autokey preserves punctuation and spaces without advancing its key stream. Vigenère keeps its existing character alignment.

Use **Decode legacy text** with the original key for old samples. This restores the previous decoding behavior; old output that was already corrupted may not round-trip.

Run the standalone tests with `node --test scripts.test.cjs`.
