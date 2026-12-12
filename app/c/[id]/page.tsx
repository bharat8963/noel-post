import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { getCard } from '@/lib/store';

type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const card = await getCard((await params).id);
  const title = card ? `A Christmas card for ${card.to}` : 'Card not found';
  return { title, description: card ? `${card.from} sent you a card. Open the envelope.` : undefined, robots: { index: false }, openGraph: { title } };
}
export default async function CardPage({ params }: P) {
  const card = await getCard((await params).id);
  if (!card) notFound();
  return (
    <main className="mx-auto max-w-md px-5 py-10">
      <Reveal card={card} />
      <Link href="/" className="mt-10 block text-center text-gold underline">Make your own card</Link>
    </main>
  );
}
