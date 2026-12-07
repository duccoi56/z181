// La Bàn Sĩ Quan Trẻ — Z181 (v14.1) · AES-256-GCM Local Backup Encryption (Native Web Crypto API)
(function () {
  const BACKUP_FORMAT = 'z181-encrypted-v1';
  const PBKDF2_ITERATIONS = 310000;

  function getSubtle() {
    const c = (typeof globalThis !== 'undefined' && globalThis.crypto) || (typeof window !== 'undefined' && window.crypto);
    return c && c.subtle ? { crypto: c, subtle: c.subtle } : null;
  }

  function bytesToBase64(bytes) {
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveAesKey(password, saltBytes, iterations) {
    const env = getSubtle();
    if (!env) throw new Error('Trình duyệt chưa hỗ trợ Web Crypto API (cần mở qua HTTPS hoặc localhost).');
    const iter = Math.max(10000, Math.min(2000000, Number(iterations) || PBKDF2_ITERATIONS));
    const enc = new TextEncoder();
    const keyMat = await env.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
    return env.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: iter, hash: 'SHA-256' },
      keyMat,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptBackupObject(stateObj, password) {
    const env = getSubtle();
    if (!env) throw new Error('Web Crypto API không khả dụng trên ngữ cảnh không phải HTTPS.');
    if (!password || String(password).length < 8) throw new Error('Mật khẩu mã hóa cần tối thiểu 8 ký tự (nên kết hợp chữ hoa, số hoặc ký tự đặc biệt).');
    const salt = env.crypto.getRandomValues(new Uint8Array(16));
    const iv = env.crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(String(password), salt, PBKDF2_ITERATIONS);
    const plainBytes = new TextEncoder().encode(JSON.stringify(stateObj));
    const cipherBuf = await env.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBytes);
    return {
      format: BACKUP_FORMAT,
      app: 'la-ban-z181',
      version: (typeof APP_VERSION !== 'undefined' ? APP_VERSION : 'v14.1'),
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iter: PBKDF2_ITERATIONS,
      createdAt: new Date().toISOString(),
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      ciphertext: bytesToBase64(new Uint8Array(cipherBuf))
    };
  }

  async function decryptBackupObject(envelope, password) {
    const env = getSubtle();
    if (!env) throw new Error('Web Crypto API không khả dụng trên ngữ cảnh không phải HTTPS.');
    if (!isEncryptedBackup(envelope)) throw new Error('Tệp không phải định dạng sao lưu mã hóa Z181.');
    if (!password) throw new Error('Vui lòng nhập mật khẩu để giải mã.');
    const salt = base64ToBytes(envelope.salt);
    const iv = base64ToBytes(envelope.iv);
    const cipherBytes = base64ToBytes(envelope.ciphertext);
    const key = await deriveAesKey(String(password), salt, envelope.iter);
    try {
      const plainBuf = await env.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherBytes);
      const text = new TextDecoder().decode(plainBuf);
      return JSON.parse(text);
    } catch (e) {
      throw new Error('Mật khẩu không đúng hoặc tệp sao lưu đã bị hỏng.');
    }
  }

  function isEncryptedBackup(obj) {
    return Boolean(obj && typeof obj === 'object' && obj.format === BACKUP_FORMAT && obj.salt && obj.iv && obj.ciphertext);
  }


  function evaluatePasswordStrength(password) {
    const p = String(password || '');
    if (p.length < 8) return { score: 1, label: 'Quá ngắn — cần tối thiểu 8 ký tự' };
    let pts = 1;
    if (p.length >= 12) pts++;
    if (/[A-Z]/.test(p) && /[a-z]/.test(p)) pts++;
    if (/[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p)) pts++;
    else if (/[0-9]/.test(p) || /[^A-Za-z0-9]/.test(p)) pts += 0.5;
    const score = Math.min(4, Math.max(2, Math.round(pts)));
    const labels = { 2: 'Trung bình (nên thêm số / ký tự đặc biệt)', 3: 'Mạnh (đạt chuẩn AES-256-GCM)', 4: 'Rất mạnh (khuyên dùng)' };
    return { score, label: labels[score] || 'Mạnh' };
  }

  const api = { encryptBackupObject, decryptBackupObject, isEncryptedBackup, evaluatePasswordStrength, hasCryptoSupport: () => Boolean(getSubtle()) };
  if (typeof window !== 'undefined') window.Z181CryptoBackup = api;
  if (typeof globalThis !== 'undefined') globalThis.Z181CryptoBackup = api;
})();
