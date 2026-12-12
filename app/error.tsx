'use client';
export default function Error({ reset }: { reset: () => void }) {
  return <main className="p-16 text-center"><h1 className="font-display text-4xl text-gold">This page didn’t load</h1><button onClick={reset} className="mt-6 rounded-full border border-gold px-6 py-3">Try again</button></main>;
}
