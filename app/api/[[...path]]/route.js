import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME || 'nivoram';

let cached = global._mongo;
if (!cached) cached = global._mongo = { client: null, promise: null };

async function getDb() {
  if (cached.client) return cached.client.db(DB_NAME);
  if (!cached.promise) {
    cached.promise = MongoClient.connect(MONGO_URL).then((c) => { cached.client = c; return c; });
  }
  await cached.promise;
  return cached.client.db(DB_NAME);
}

function json(data, status = 200) {
  return NextResponse.json(data, { status });
}

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/');
  try {
    if (path === '' || path === 'health') {
      return json({ ok: true, service: 'Nivoram API', message: 'Nivoram API is running' });
    }
    return json({ error: 'Not found' }, 404);
  } catch (e) {
    return json({ error: 'Server error', detail: String(e) }, 500);
  }
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/');
  let body = {};
  try { body = await request.json(); } catch { body = {}; }

  try {
    const db = await getDb();

    if (path === 'newsletter') {
      const email = (body.email || '').trim().toLowerCase();
      if (!email || !email.includes('@')) return json({ error: 'A valid email is required' }, 400);
      const doc = { id: uuidv4(), email, createdAt: new Date().toISOString() };
      await db.collection('newsletter').updateOne({ email }, { $setOnInsert: doc }, { upsert: true });
      return json({ ok: true, message: 'Subscribed', id: doc.id });
    }

    if (path === 'contact') {
      const { name = '', email = '', phone = '', message = '' } = body;
      if (!name || !message) return json({ error: 'Name and message are required' }, 400);
      const doc = { id: uuidv4(), name, email, phone, message, createdAt: new Date().toISOString() };
      await db.collection('contact_messages').insertOne(doc);
      return json({ ok: true, message: 'Message received', id: doc.id });
    }

    if (path === 'orders') {
      // Order intent capture (payment integration to be added later).
      const { items = [], customer = {}, currency = 'INR', totalINR = 0 } = body;
      if (!items.length) return json({ error: 'Cart is empty' }, 400);
      const doc = { id: uuidv4(), items, customer, currency, totalINR, status: 'pending', createdAt: new Date().toISOString() };
      await db.collection('orders').insertOne(doc);
      return json({ ok: true, message: 'Order captured', orderId: doc.id });
    }

    return json({ error: 'Not found' }, 404);
  } catch (e) {
    return json({ error: 'Server error', detail: String(e) }, 500);
  }
}
