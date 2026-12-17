import type { VercelRequest, VercelResponse } from '@vercel/node';

// The visitor's country from Vercel's edge (ISO code, e.g. "TR"). Used only to
// pick the first language for a visitor who has not chosen one. No IP is kept.
export default function handler(req: VercelRequest, res: VercelResponse) {
  const header = req.headers['x-vercel-ip-country'];
  const country = (Array.isArray(header) ? header[0] : header)?.toUpperCase() ?? null;
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'x-vercel-ip-country');
  return res.status(200).json({ country });
}
