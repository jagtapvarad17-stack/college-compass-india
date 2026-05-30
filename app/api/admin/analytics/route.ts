import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload || authPayload.role !== 'ADMIN') {
      return NextResponse.json({ message: 'Unauthorized. Admin access required' }, { status: 403 });
    }

    const totalUsers = await prisma.user.count();
    const totalColleges = await prisma.college.count();
    const totalReviews = await prisma.review.count();

    // Most viewed college
    const mostViewed = await prisma.college.findFirst({
      orderBy: { viewCount: 'desc' },
      select: { id: true, name: true, viewCount: true, city: true, state: true },
    });

    // Most saved college
    // Group SavedCollege by collegeId and order by count desc
    const savedCounts = await prisma.savedCollege.groupBy({
      by: ['collegeId'],
      _count: {
        collegeId: true,
      },
      orderBy: {
        _count: {
          collegeId: 'desc',
        },
      },
      take: 1,
    });

    let mostSaved = null;
    if (savedCounts.length > 0) {
      const college = await prisma.college.findUnique({
        where: { id: savedCounts[0].collegeId },
        select: { id: true, name: true, city: true, state: true },
      });
      if (college) {
        mostSaved = {
          ...college,
          count: savedCounts[0]._count.collegeId,
        };
      }
    }

    // Most compared college
    const comparedCounts = await prisma.comparisonCollege.groupBy({
      by: ['collegeId'],
      _count: {
        collegeId: true,
      },
      orderBy: {
        _count: {
          collegeId: 'desc',
        },
      },
      take: 1,
    });

    let mostCompared = null;
    if (comparedCounts.length > 0) {
      const college = await prisma.college.findUnique({
        where: { id: comparedCounts[0].collegeId },
        select: { id: true, name: true, city: true, state: true },
      });
      if (college) {
        mostCompared = {
          ...college,
          count: comparedCounts[0]._count.collegeId,
        };
      }
    }

    // Also get lists of users, colleges, and reviews for dashboard management
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });

    const reviews = await prisma.review.findMany({
      include: {
        user: { select: { name: true, email: true } },
        college: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      analytics: {
        totalUsers,
        totalColleges,
        totalReviews,
        mostViewed,
        mostSaved,
        mostCompared,
      },
      users,
      reviews,
    }, { status: 200 });
  } catch (error) {
    console.error('Admin analytics GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch admin analytics' }, { status: 500 });
  }
}
