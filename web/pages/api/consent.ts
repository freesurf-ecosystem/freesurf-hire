import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, getSupabaseSecretKey } from '../../src/lib/supabaseEnv';

type ConsentResponse = {
  success?: boolean;
  error?: string;
};

function getSupabaseAdminClient() {
  const secretKey = getSupabaseSecretKey();

  if (!SUPABASE_URL || !secretKey) {
    throw new Error('Server-side Supabase credentials are not configured');
  }

  return createClient(SUPABASE_URL, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Derive the client IP server-side. Never trust a client-supplied value — the
 * whole point of this record is that it can't be forged.
 */
function getClientIp(req: NextApiRequest): string | null {
  const cfIp = req.headers['cf-connecting-ip'];
  if (typeof cfIp === 'string' && cfIp.trim()) return cfIp.trim();

  const forwarded = req.headers['x-forwarded-for'];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof first === 'string' && first.trim()) {
    return first.split(',')[0].trim();
  }

  return req.socket?.remoteAddress ?? null;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ConsentResponse>,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { context, contractorId, termsVersion, sessionId, records, metadata } = req.body ?? {};

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const userAgent = req.headers['user-agent'];

    // Newer shape: several typed records at once (contractor signup, quote
    // requests). The subject is the signed-in account when a valid access token
    // is sent (verified here, never taken from the body), else an anonymous
    // session id.
    if (Array.isArray(records)) {
      const allowedTypes = new Set(['terms_of_use', 'tcpa_sms_calls']);
      const clean = records.filter(
        (r: any) => r && allowedTypes.has(r.type) && typeof r.version === 'string',
      );
      if (!context || clean.length === 0) {
        return res.status(400).json({ error: 'context and at least one record are required' });
      }

      let subject: string | null = null;
      const auth = req.headers.authorization;
      if (typeof auth === 'string' && auth.startsWith('Bearer ')) {
        const { data } = await supabaseAdmin.auth.getUser(auth.slice(7));
        if (data?.user) subject = data.user.id;
      }
      if (!subject) subject = `anon:${sessionId ? String(sessionId).slice(0, 100) : Date.now()}`;

      const extra = metadata && typeof metadata === 'object' ? metadata : {};
      const { error } = await supabaseAdmin.from('consents').insert(
        clean.map((r: any) => ({
          user_id: subject,
          type: r.type,
          version: r.version,
          context: String(context),
          ip: getClientIp(req),
          user_agent: typeof userAgent === 'string' ? userAgent : null,
          // The exact wording shown, so it can be reproduced later.
          metadata: { ...extra, text: typeof r.text === 'string' ? r.text.slice(0, 2000) : null },
        })),
      );
      if (error) throw error;
      return res.status(200).json({ success: true });
    }

    if (!context || !termsVersion) {
      return res.status(400).json({ error: 'context and termsVersion are required' });
    }

    // Shared consent ledger across the ecosystem. `user_id` is the subject:
    // an anonymous session id for visitors who are not signed in.
    const { error } = await supabaseAdmin.from('consents').insert({
      user_id: sessionId ? String(sessionId) : `anon-${Date.now()}`,
      type: 'terms_of_use',
      version: String(termsVersion),
      context: String(context),
      ip: getClientIp(req),
      user_agent: typeof userAgent === 'string' ? userAgent : null,
      metadata: contractorId ? { contractor_id: String(contractorId) } : null,
    });

    if (error) throw error;

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('[API] Failed to record terms acceptance:', error);
    return res.status(500).json({ error: 'Could not record acceptance' });
  }
}
