import * as crypto from "crypto";

// Simple password hashing using crypto
export function hashPassword(password: string, salt?: string): string {
  const hashSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, hashSalt, 1000, 64, "sha512")
    .toString("hex");
  return `${hashSalt}:${hash}`;
}

export function verifyPassword(password: string, hash: string): boolean {
  const [salt, storedHash] = hash.split(":");
  const newHash = crypto
    .pbkdf2Sync(password, salt, 1000, 64, "sha512")
    .toString("hex");
  return newHash === storedHash;
}
