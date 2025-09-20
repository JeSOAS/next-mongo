import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    // adjust populate fields to match your schema
    const products = await Product.find().populate('category').sort({ createdAt: -1 }).lean();
    return NextResponse.json(products, { status: 200 });
  } catch (err) {
    console.error('[GET /api/product]', err);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const created = await Product.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('[POST /api/product]', err);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
