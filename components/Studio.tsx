'use client';
import { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import Card from './Card';
import Share from './Share';
import { TEMPLATES, LIMITS, validateCard, type CardData, type TemplateId } from '@/lib/cards';

export default function Studio() {
  const [card, setCard] = useState<CardData>({ to: '', from: '', message: 'May your days be merry, your home be warm and your new year be bright.', template: 'evergreen' });
  const [state, setState] = useState<{ busy?: boolean; error?: string; url?: string }>({});
  const set = (k: keyof CardData, v: string) => { setCard({ ...card, [k]: v }); setState({}); };

  async function create(e: React.FormEvent) {
    e.preventDefault();
    const r = validateCard(card);
    if ('error' in r) return setState({ error: r.error });
    setState({ busy: true });
    try {
      const res = await fetch('/api/cards', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r.data) });
      const body = await res.json();
      setState(res.ok ? { url: `${location.origin}/c/${body.id}` } : { error: body.error });
    } catch { setState({ error: 'No connection. Check your network and try again.' }); }
  }
  const field = 'mt-1 w-full rounded border border-gold/40 bg-black/20 p-3 text-snow focus:outline focus:outline-2 focus:outline-gold';

  return (
    <MotionConfig reducedMotion="user">
      <section id="studio" className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
        <form onSubmit={create} noValidate className="space-y-4">
          <h2 className="font-display text-4xl text-gold">Write your card</h2>
          {(['to', 'from'] as const).map((k) => (
            <label key={k} className="block">{k === 'to' ? 'Their name' : 'Your name'}
              <input className={field} value={card[k]} maxLength={LIMITS[k]} onChange={(e) => set(k, e.target.value)} />
            </label>
          ))}
          <label className="block">Message
            <textarea className={field} rows={4} value={card.message} maxLength={LIMITS.message} onChange={(e) => set('message', e.target.value)} />
          </label>
          <fieldset><legend>Design</legend>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => (
                <label key={id} className="cursor-pointer text-center text-sm">
                  <input type="radio" name="template" className="peer sr-only" checked={card.template === id} onChange={() => set('template', id)} />
                  <span className="mb-1 block h-14 rounded ring-gold ring-offset-2 ring-offset-forest peer-checked:ring-2 peer-focus-visible:outline peer-focus-visible:outline-2" style={{ background: TEMPLATES[id].bg, borderBottom: `6px solid ${TEMPLATES[id].accent}` }} />
                  {TEMPLATES[id].name}
                </label>
              ))}
            </div>
          </fieldset>
          <button disabled={state.busy} className="w-full rounded-full bg-gold p-4 font-medium text-forest disabled:opacity-60">{state.busy ? 'Sealing your card…' : 'Create card'}</button>
          {state.error && <p role="alert" className="rounded bg-wine p-3">{state.error}</p>}
          <AnimatePresence>{state.url && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Share url={state.url} /></motion.div>}</AnimatePresence>
        </form>
        <div className="md:sticky md:top-6 md:self-start"><Card card={card} /></div>
      </section>
    </MotionConfig>
  );
}
