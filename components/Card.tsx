import { TEMPLATES, type CardData } from '@/lib/cards';

export default function Card({ card }: { card: CardData }) {
  const t = TEMPLATES[card.template];
  return (
    <article aria-label="Christmas card" style={{ background: t.bg, color: t.ink }} className="relative mx-auto flex aspect-[5/7] w-full max-w-sm flex-col items-center overflow-hidden rounded-md p-7 text-center shadow-2xl">
      <div aria-hidden className="absolute inset-3 border" style={{ borderColor: t.accent }} />
      <svg aria-hidden viewBox="0 0 100 100" className="mt-2 h-1/4 shrink-0" fill={t.accent}>
        {t.motif === 'tree' && <path d="M50 6 68 34H60L76 58H66L84 82H55V94H45V82H16L34 58H24L40 34H32Z" />}
        {t.motif === 'star' && <path d="M50 4 58 40 96 50 58 60 50 96 42 60 4 50 42 40Z" />}
        {t.motif === 'bauble' && <><path d="M44 16h12v12H44z" /><circle cx="50" cy="60" r="33" /><path d="M20 52q30 16 60 0" stroke={t.bg} strokeWidth="4" fill="none" /></>}
      </svg>
      <h2 className="mt-3 font-display text-3xl italic" style={{ color: t.accent }}>{t.title}</h2>
      <p className="mt-3 break-words font-display text-xl [overflow-wrap:anywhere]">Dear {card.to || 'friend'},</p>
      <p className="my-auto w-full whitespace-pre-line text-sm leading-relaxed [overflow-wrap:anywhere]">{card.message || 'Your message will appear here.'}</p>
      <p className="font-display text-lg italic [overflow-wrap:anywhere]">With love, {card.from || 'you'}</p>
    </article>
  );
}
