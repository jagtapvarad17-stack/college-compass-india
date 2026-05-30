import { NextRequest, NextResponse } from 'next/server';
import { getRecommendationsForUser } from '@/lib/recommendations';
import { getUserFromRequest } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);

    let recommendedColleges;
    if (authPayload) {
      recommendedColleges = await getRecommendationsForUser(authPayload.userId);
    } else {
      // Fallback for guest users: get top 6 rated colleges
      recommendedColleges = await prisma.college.findMany({
        take: 6,
        orderBy: {
          rating: 'desc',
        },
        include: {
          courses: true,
        },
      });
    }

    return NextResponse.json({ colleges: recommendedColleges }, { status: 200 });
  } catch (error) {
    console.error('Recommended GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch recommendations' }, { status: 500 });
  }
}
