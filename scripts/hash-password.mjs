#!/usr/bin/env node
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "YourStrongPasswordHere"');
  process.exit(1);
}

if (password.length < 12) {
  console.warn(
    "Warning: Admin password is under 12 characters. A strong unique password (16+ chars) is recommended."
  );
}

const salt = await bcrypt.genSalt(12);
const hash = await bcrypt.hash(password, salt);
console.log(hash);
