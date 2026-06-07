import type { VercelRequest, VercelResponse } from '@vercel/node';
import { TarotEngine } from './TarotEngine';

const tarot = new TarotEngine();

export default function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const reading = tarot.getPastPresentFuture();
    res.status(200).json(reading);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
}
