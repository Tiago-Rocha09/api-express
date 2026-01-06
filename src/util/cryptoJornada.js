const ENCRYPT_KEY = process.env.AUTH_ENCRYPT_KEY; // Esta chave deve ser segura
import forge from 'node-forge';

function getKeyBuffer() {
    const key = forge.util.createBuffer();
    key.putBytes(ENCRYPT_KEY);
    if (key.length() > 32) {
        key.truncate(key.length() - 32);
    } else {
        while (key.length() < 32) { key.putByte(0); }
    }
    return key;
}

function hashPassword(password) {
    const key = getKeyBuffer();
    const iv = forge.random.getBytesSync(16); // IV aleatório de 16 bytes
    const cipher = forge.cipher.createCipher('AES-CBC', key);
    cipher.start({ iv });
    cipher.update(forge.util.createBuffer(password));
    cipher.finish();
    const encrypted = cipher.output.getBytes();
    const encodedEncrypted = forge.util.encode64(encrypted);
    const encodedIV = forge.util.encode64(iv);
    return encodedEncrypted + ':' + encodedIV;
}

function decryptPassword(encrypted) {
    const [encodedEncrypted, encodedIV] = encrypted.split(':');
    const key = getKeyBuffer();
    const iv = forge.util.decode64(encodedIV);
    const decipher = forge.cipher.createDecipher('AES-CBC', key);
    decipher.start({ iv });
    decipher.update(forge.util.createBuffer(forge.util.decode64(encodedEncrypted)));
    const result = decipher.finish(); // Retorna true se for bem-sucedido
    return result ? decipher.output.toString() : null;
}

export { hashPassword, decryptPassword };