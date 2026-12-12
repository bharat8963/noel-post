'use client';
import { useState } from 'react';

export default function Share({ url }: { url: string }) {
  const [note, setNote] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(url); setNote('Link copied'); }
    catch { setNote('Select the link above to copy it'); }
  }
  async function share() {
    if (!navigator.share) return copy();
    try { await navigator.share({ title: 'A Christmas card for you', url }); } catch { /* sheet dismissed */ }
  }
  const btn = 'flex-1 rounded-full border border-gold p-3 text-gold';
  return (
    <div className="space-y-3 rounded-lg bg-black/25 p-4">
      <p>Your card is ready.</p>
      <input readOnly aria-label="Card link" value={url} onFocus={(e) => e.target.select()} className="w-full rounded bg-black/30 p-2 text-sm" />
      <div className="flex gap-2"><button type="button" className={btn} onClick={copy}>Copy link</button><button type="button" className={btn} onClick={share}>Share</button></div>
      <a className="block text-center underline" href={url}>Open card</a>
      <p role="status" className="text-sm text-gold">{note}</p>
    </div>
  );
}
