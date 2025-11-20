// pages/api/compoff.js
import dbConnect from '../../lib/mongoose';
import CompOff from '../../models/CompOff';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, msg: 'compoff API is reachable (GET)' });
  }

  if (req.method === 'POST') {
    try {
      await dbConnect();
      const payload = req.body || {};

      // basic validation
      if (!payload.organizationCode || !payload.tenantCode) {
        return res.status(422).json({ message: 'organizationCode and tenantCode are required' });
      }

      const saved = await CompOff.create(payload);
      return res.status(201).json({ message: 'Saved', id: saved._id, doc: saved });
    } catch (err) {
      console.error('API error:', err);
      return res.status(500).json({ message: 'Server error', error: err.message, stack: err.stack });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
