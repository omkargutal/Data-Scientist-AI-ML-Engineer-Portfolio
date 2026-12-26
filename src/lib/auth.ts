import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string) => createHash('sha256').update(value).digest();

// The browser sends the passcode URL-encoded, so any characters are safe in a header.
// Access is refused when ADMIN_PASSCODE is not set.
export function isAuthorized(req: Request): boolean {
  const expected = process.env.ADMIN_PASSCODE;
  const received = req.headers.get('x-admin-passcode');
  if (!expected || !received) return false;
  return timingSafeEqual(digest(received), digest(encodeURIComponent(expected)));
}
