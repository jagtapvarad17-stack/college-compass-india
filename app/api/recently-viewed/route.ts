import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const recentlyViewed = await prisma.recentlyViewed.findMany({
      where: { userId: authPayload.userId },
      include: {
        college: {
          include: {
            courses: true,
          },
        },
      },
      orderBy: { viewedAt: 'desc' },
      take: 10,
    });

    return NextResponse.json({ recentlyViewed }, { status: 200 });
  } catch (error) {
    console.error('Recently viewed GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch recently viewed colleges' }, { status: 500 });
  }
}
