#!/usr/bin/env node

import crypto from 'crypto';

/**
 * Generate a secure JWT secret
 * @param {number} length - Length of the secret in bytes (default: 64)
 * @returns {string} - Base64 encoded secret
 */
function generateJWTSecret(length = 64) {
  const secret = crypto.randomBytes(length).toString('base64');
  return secret;
}

/**
 * Generate a hex-encoded JWT secret
 * @param {number} length - Length of the secret in bytes (default: 64)
 * @returns {string} - Hex encoded secret
 */
function generateJWTSecretHex(length = 64) {
  const secret = crypto.randomBytes(length).toString('hex');
  return secret;
}

// Parse command line arguments
const args = process.argv.slice(2);
const format = args.includes('--hex') ? 'hex' : 'base64';
const lengthArg = args.find(arg => arg.startsWith('--length='));
const length = lengthArg ? parseInt(lengthArg.split('=')[1]) : 64;

// Generate the secret
const secret = format === 'hex' ? generateJWTSecretHex(length) : generateJWTSecret(length);

console.log('🔐 Generated JWT Secret:');
console.log('========================');
console.log(secret);
console.log('========================');
console.log(`Format: ${format.toUpperCase()}`);
console.log(`Length: ${length} bytes`);
console.log('');
console.log('💡 Usage in your .env file:');
console.log(`JWT_SECRET=${secret}`);
console.log('');
console.log('💡 Usage in your Node.js app:');
console.log('const jwt = require(\'jsonwebtoken\');');
console.log('const token = jwt.sign(payload, process.env.JWT_SECRET);');