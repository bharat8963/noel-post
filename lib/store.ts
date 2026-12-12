import 'server-only';
import { randomBytes } from 'crypto';
import { createClient } from '@supabase/supabase-js';
import type { CardData } from './cards';

const g = globalThis as unknown as { mem?: Map<string, CardData> };
function db() {
  const url = process.env.SUPABASE_URL;
  // Supabase's newer secret key is preferred; keep the legacy variable for
  // backwards compatibility with existing deployments.
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && key) {
    return createClient(url, key, { auth: { persistSession: false } }).from('cards');
  }

  // Local development can run without a Supabase project. Cards are held only
  // in this Node process and disappear when it restarts; do not use for deploys.
  if (!url && !key && process.env.NODE_ENV === 'development') return null;
  if (process.env.ALLOW_MEMORY_STORE === '1') return null;

  throw new Error(
    'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY (or the legacy SUPABASE_SERVICE_ROLE_KEY). For local-only testing, run with NODE_ENV=development or set ALLOW_MEMORY_STORE=1.'
  );
}
export async function saveCard(c: CardData) {
  const id = randomBytes(9).toString('base64url');
  const t = db();
  if (!t) (g.mem ??= new Map()).set(id, c);
  else {
    const { error } = await t.insert({ id, recipient: c.to, sender: c.from, message: c.message, template: c.template });
    if (error) throw error;
  }
  return id;
}
export async function getCard(id: string): Promise<CardData | null> {
  if (!/^[\w-]{12}$/.test(id)) return null;
  const t = db();
  if (!t) return g.mem?.get(id) ?? null;
  const { data, error } = await t.select('recipient,sender,message,template').eq('id', id).maybeSingle();
  if (error) throw error;
  return data && { to: data.recipient, from: data.sender, message: data.message, template: data.template };
}
