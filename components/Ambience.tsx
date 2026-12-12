'use client';
import { useEffect, useRef, useState } from 'react';

export default function Ambience() {
  const ref = useRef<HTMLCanvasElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const flakes = Array.from({ length: innerWidth < 640 ? 60 : 140 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + 0.5 }));
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    let raf = 0;
    const draw = (now: number) => {
      x.clearRect(0, 0, c.width, c.height);
      x.fillStyle = 'rgba(255,255,255,.7)';
      for (const f of flakes) {
        f.y = (f.y + f.r * 0.00035) % 1;
        x.beginPath(); x.arc(f.x * c.width + Math.sin(now / 1500 + f.r * 9) * 12, f.y * c.height, f.r, 0, 7); x.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    size(); addEventListener('resize', size); raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  // Jingle Bells (1857, public domain), synthesised so there is no audio file to load
  useEffect(() => {
    if (!on) return;
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const notes = [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0];
    let i = 0;
    const timer = setInterval(() => {
      const f = notes[i++ % notes.length];
      if (!f) return;
      const o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime;
      o.frequency.value = f; v.gain.setValueAtTime(0.07, t); v.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(v).connect(ctx.destination); o.start(t); o.stop(t + 0.6);
    }, 280);
    return () => clearInterval(timer);
  }, [on]);

  return (
    <>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-20" />
      <div aria-hidden className="flex justify-between px-2 pt-2">
        {Array.from({ length: 14 }, (_, i) => <span key={i} className="bulb" style={{ animationDelay: `${(i % 4) * 0.5}s`, marginTop: i % 2 ? 10 : 0 }} />)}
      </div>
      <button onClick={() => setOn(!on)} aria-pressed={on} className="fixed bottom-4 right-4 z-30 rounded-full border border-gold bg-forest px-4 py-2 text-sm text-gold">{on ? 'Stop music' : 'Play music'}</button>
    </>
  );
}
