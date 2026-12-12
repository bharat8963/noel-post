import Link from 'next/link';
export default function NotFound() {
  return <main className="p-16 text-center"><h1 className="font-display text-4xl text-gold">No card at this address</h1><p className="mt-4">Check the link, or <Link href="/" className="underline">make a new card</Link>.</p></main>;
}
