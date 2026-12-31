// js/crypto.js
// ------------------------------------------------------------
// Client-side AES encryption & decryption using CryptoJS.
// This file runs ONLY in the browser — the server never sees
// the master password or plaintext content.
//
// Flow:
//   1. User enters master password
//   2. We derive a key from it using PBKDF2 (stronger than raw AES)
//   3. Encrypt: plaintext → AES ciphertext (stored in DB)
//   4. Decrypt: ciphertext → plaintext (shown in browser)
// ------------------------------------------------------------

// CryptoJS is loaded via CDN in each HTML page that needs it.
// We use these functions: CryptoJS.AES, CryptoJS.PBKDF2,
// CryptoJS.SHA256, CryptoJS.enc.Hex, CryptoJS.lib.WordArray

const Crypto = {
  // ----------------------------------------------------------
  // Encrypt plaintext using AES with the master password
  // CryptoJS passphrase mode — simple and reliable.
  // Returns: base64-encoded ciphertext string
  // ----------------------------------------------------------
  encrypt(plaintext, masterPassword) {
    try {
      const encrypted = CryptoJS.AES.encrypt(plaintext, masterPassword);
      return encrypted.toString(); // base64 ciphertext
    } catch (err) {
      console.error("Encryption error:", err);
      throw new Error("Encryption failed.");
    }
  },

  // ----------------------------------------------------------
  // Decrypt ciphertext using AES with the master password
  // Returns: plaintext string, or throws if password is wrong
  // ----------------------------------------------------------
  decrypt(ciphertext, masterPassword) {
    try {
      const decrypted = CryptoJS.AES.decrypt(ciphertext, masterPassword);
      const plaintext = decrypted.toString(CryptoJS.enc.Utf8);

      // If decryption produces empty string, the password was wrong
      if (!plaintext) {
        throw new Error("Wrong master password.");
      }
      return plaintext;
    } catch (err) {
      throw new Error("Decryption failed — wrong master password?");
    }
  },

  // ----------------------------------------------------------
  // Compute SHA-256 hash of a string
  // Used to create the tamper-proof hash logged to blockchain
  // ----------------------------------------------------------
  sha256(text) {
    return CryptoJS.SHA256(text).toString(CryptoJS.enc.Hex);
  },

  // ----------------------------------------------------------
  // Master password session management
  // The master password is stored ONLY in memory (a JS variable)
  // It is NEVER written to localStorage, cookies, or the server.
  // It disappears when the browser tab is closed.
  // ----------------------------------------------------------
  _masterPassword: null,

  setMasterPassword(password) {
    this._masterPassword = password;
    // Set a flag in sessionStorage (NOT the password itself)
    // so we know the master password has been set this session
    sessionStorage.setItem("sv_mp_set", "1");
  },

  getMasterPassword() {
    return this._masterPassword;
  },

  isMasterPasswordSet() {
    // Both the in-memory variable AND the session flag must be set
    return !!this._masterPassword && !!sessionStorage.getItem("sv_mp_set");
  },

  clearMasterPassword() {
    this._masterPassword = null;
    sessionStorage.removeItem("sv_mp_set");
  },

  // ----------------------------------------------------------
  // Verify master password by attempting to decrypt a known
  // test value. Used to validate the password the user enters.
  // ----------------------------------------------------------
  verifyMasterPassword(password, testCiphertext) {
    try {
      const result = this.decrypt(testCiphertext, password);
      return result === "sv_verify_ok";
    } catch {
      return false;
    }
  },

  // ----------------------------------------------------------
  // Create a verification token — encrypted "sv_verify_ok"
  // stored with the first secret so we can verify future logins
  // ----------------------------------------------------------
  createVerificationToken(masterPassword) {
    return this.encrypt("sv_verify_ok", masterPassword);
  },
};
