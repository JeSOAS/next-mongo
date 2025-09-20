import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Category from '@/models/Category';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const categories = await Category.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(categories, { status: 200 });
  } catch (err) {
    console.error('[GET /api/category]', err);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const created = await Category.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('[POST /api/category]', err);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}