import crypto from 'node:crypto';

// Decision 8, without nanoid: no 0/O/1/I, so a code read aloud or typed from a printout can't be misread.
// 32 symbols ^ 8 chars is about 10^12 codes; the unique index on registrations.code backs it up.
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function generateRegistrationCode() {
  return Array.from({ length: 8 }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join('');
}
