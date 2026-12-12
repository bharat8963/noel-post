import { validateCard } from '@/lib/cards';
import { saveCard } from '@/lib/store';

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 4000) return Response.json({ error: 'That card is too large.' }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }
  const r = validateCard(body);
  if ('error' in r) return Response.json(r, { status: 400 });
  try { return Response.json({ id: await saveCard(r.data) }, { status: 201 }); }
  catch (e) { console.error(e); return Response.json({ error: 'We couldn’t save your card. Try again in a moment.' }, { status: 500 }); }
}
