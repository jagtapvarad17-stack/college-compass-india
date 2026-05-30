import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';

    if (!query || query.length < 2) {
      return NextResponse.json({ suggestions: [] }, { status: 200 });
    }

    const colleges = await prisma.college.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { city: { contains: query, mode: 'insensitive' } },
          { state: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        name: true,
        city: true,
        state: true,
      },
      take: 8,
    });

    return NextResponse.json({ suggestions: colleges }, { status: 200 });
  } catch (error) {
    console.error('Suggestions GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch suggestions' }, { status: 500 });
  }
}
