export const TEMPLATES = {
  evergreen: { name: 'Evergreen', bg: '#0f3a2a', ink: '#f7f3ea', accent: '#e6cf9a', motif: 'tree', title: 'Merry Christmas' },
  velvet: { name: 'Velvet', bg: '#5e1423', ink: '#fbeee4', accent: '#f0d39b', motif: 'bauble', title: 'Season’s Greetings' },
  starlight: { name: 'Starlight', bg: '#0d1c33', ink: '#eef2fb', accent: '#f4dfa4', motif: 'star', title: 'Joy to You' },
  ivory: { name: 'Ivory', bg: '#f3ead6', ink: '#173b2d', accent: '#7a5a16', motif: 'tree', title: 'Warmest Wishes' },
} as const;
export type TemplateId = keyof typeof TEMPLATES;
export type CardData = { to: string; from: string; message: string; template: TemplateId };
export const LIMITS = { to: 40, from: 40, message: 280 };

export function validateCard(input: unknown): { data: CardData } | { error: string } {
  const o = (input ?? {}) as Record<string, unknown>;
  const out = {} as Record<string, string>;
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = typeof o[key] === 'string' ? (o[key] as string).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').trim() : '';
    if (!v) return { error: `Add ${key === 'to' ? 'the recipient’s name' : key === 'from' ? 'your name' : 'a message'}.` };
    if ([...v].length > max) return { error: `Keep “${key}” under ${max} characters.` };
    out[key] = v;
  }
  if (typeof o.template !== 'string' || !Object.hasOwn(TEMPLATES, o.template)) return { error: 'Choose a card design.' };
  return { data: { ...out, template: o.template } as CardData };
}
