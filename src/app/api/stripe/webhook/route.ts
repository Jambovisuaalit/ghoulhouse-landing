import { createHmac, timingSafeEqual } from 'node:crypto';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const link = 'plink_1UqzvoFYPWiG45DiMkTf7k6b';
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response('Not configured', {status:503});
  const raw = await req.text();
  const header = req.headers.get('stripe-signature') || '';
  const parts = header.split(',').map(p=>p.trim().split('='));
  const t = parts.find(p=>p[0]==='t')?.[1] || '';
  if (!/^\d+$/.test(t) || Math.abs(Date.now()/1000-Number(t))>300) return new Response('Invalid signature',{status:400});
  const expected = createHmac('sha256',secret).update(t+'.'+raw).digest();
  const valid = parts.filter(p=>p[0]==='v1').some(p=>/^[a-f0-9]{64}$/i.test(p[1]||'') && timingSafeEqual(expected,Buffer.from(p[1],'hex')));
  if (!valid) return new Response('Invalid signature',{status:400});
  let event;
  try {event=JSON.parse(raw)} catch {return new Response('Invalid payload',{status:400})}
  if (event.livemode !== true) return new Response('Wrong mode',{status:400});
  if (!['checkout.session.completed','checkout.session.async_payment_succeeded','checkout.session.async_payment_failed'].includes(event.type)) return new Response('Ignored',{status:200});
  const session=event.data?.object;
  if (!session || session.payment_link!==link) return new Response('Ignored',{status:200});
  if (event.type==='checkout.session.async_payment_failed' || session.payment_status!=='paid') return new Response('No fulfillment',{status:200});
  if (session.mode!=='subscription' || session.currency!=='eur' || session.amount_subtotal!==75000 || !session.subscription || !session.id || !event.id) return new Response('Unexpected checkout',{status:422});
  // Fail closed until durable idempotent fulfillment is configured.
  return new Response('Fulfillment not configured',{status:503});
}
