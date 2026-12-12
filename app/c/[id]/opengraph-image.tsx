import { ImageResponse } from 'next/og';
import { getCard } from '@/lib/store';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const card = await getCard((await params).id);
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0b2b20', border: '24px solid #5e1423', color: '#e6cf9a' }}>
      <div style={{ display: 'flex', fontSize: 88 }}>Merry Christmas</div>
      <div style={{ display: 'flex', fontSize: 40, marginTop: 30, color: '#f7f3ea' }}>{card ? `A sealed card for ${card.to}` : 'Noel Post'}</div>
    </div>, size);
}
