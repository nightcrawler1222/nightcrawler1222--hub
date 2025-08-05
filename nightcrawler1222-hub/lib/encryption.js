// lib/encryption.js
import sodium from 'libsodium-wrappers';

// Initialize Sodium
export async function initSodium() {
  await sodium.ready;
  return sodium;
}

// Generate a random encryption key
export async function generateKey() {
  await sodium.ready;
  return sodium.crypto_secretbox_keygen();
}

// Encrypt a message
export async function encryptMessage(message, key) {
  await sodium.ready;
  const nonce = sodium.randombytes_buf(24); // 24-byte nonce
  const encrypted = sodium.crypto_secretbox(
    new TextEncoder().encode(message),
    nonce,
    key
  );
  return {
    ciphertext: btoa(String.fromCharCode(...encrypted)),
    nonce: btoa(String.fromCharCode(...nonce))
  };
}

// Decrypt a message
export async function decryptMessage(ciphertext, nonce, key) {
  await sodium.ready;
  try {
    const data = Uint8Array.from(atob(ciphertext), c => c.charCodeAt(0));
    const no = Uint8Array.from(atob(nonce), c => c.charCodeAt(0));
    const decrypted = sodium.crypto_secretbox_open(data, no, key);
    return new TextDecoder().decode(decrypted);
  } catch (e) {
    return "⚠️ Failed to decrypt";
  }
}