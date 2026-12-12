'use client';
import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Card from './Card';
import type { CardData } from '@/lib/cards';

export default function Reveal({ card }: { card: CardData }) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const opening = stage === 'opening';
  return (
    <MotionConfig reducedMotion="user">
      {stage === 'open' ? (
        <motion.div initial={{ opacity: 0, y: 60, rotateX: -25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.9 }} style={{ transformPerspective: 1000 }}>
          <Card card={card} />
        </motion.div>
      ) : (
        <div className="pt-24 text-center">
          <h1 className="mb-16 font-display text-4xl text-gold [overflow-wrap:anywhere]">A card for {card.to}</h1>
          <button onClick={() => { setStage('opening'); setTimeout(() => setStage('open'), 1900); }} disabled={opening} aria-label="Open your envelope" className="relative mx-auto block aspect-[3/2] w-full max-w-sm [perspective:900px]">
            <span className="absolute inset-0 rounded-md bg-[#3d0c16]" />
            <motion.span className="absolute inset-x-4 top-3 h-[85%] rounded bg-snow p-4 font-display text-2xl text-forest" animate={opening ? { y: '-55%' } : {}} transition={{ delay: 0.9, duration: 0.8 }} style={{ zIndex: 2 }}>Merry Christmas</motion.span>
            <span className="absolute inset-0 rounded-md bg-wine shadow-2xl [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" style={{ zIndex: 3 }} />
            <motion.span className="absolute inset-x-0 top-0 h-[58%] origin-top bg-[#751b2d] [clip-path:polygon(0_0,100%_0,50%_100%)]" animate={opening ? { rotateX: 180, zIndex: 1 } : { zIndex: 4 }} transition={{ duration: 0.8, zIndex: { delay: 0.4, duration: 0 } }} />
            {!opening && <span className="absolute left-1/2 top-[55%] z-10 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold font-display text-3xl text-wine shadow-lg">{[...card.from][0]}</span>}
          </button>
          <p className="mt-6" role="status">{opening ? 'Opening…' : 'Tap the seal to open'}</p>
        </div>
      )}
    </MotionConfig>
  );
}
