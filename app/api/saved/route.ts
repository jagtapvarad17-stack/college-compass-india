import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const savedColleges = await prisma.savedCollege.findMany({
      where: { userId: authPayload.userId },
      include: {
        college: {
          include: {
            courses: true,
            _count: {
              select: { reviews: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ savedColleges }, { status: 200 });
  } catch (error) {
    console.error('Saved colleges GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch saved colleges' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { collegeId } = await req.json();
    if (!collegeId) {
      return NextResponse.json({ message: 'College ID is required' }, { status: 400 });
    }

    // Check if already saved
    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId: authPayload.userId,
          collegeId,
        },
      },
    });

    if (existing) {
      // If already saved, unsave it (toggle off)
      await prisma.savedCollege.delete({
        where: {
          userId_collegeId: {
            userId: authPayload.userId,
            collegeId,
          },
        },
      });
      return NextResponse.json({ saved: false, message: 'College removed from favorites' }, { status: 200 });
    } else {
      // If not saved, save it (toggle on)
      await prisma.savedCollege.create({
        data: {
          userId: authPayload.userId,
          collegeId,
        },
      });
      return NextResponse.json({ saved: true, message: 'College saved to favorites' }, { status: 201 });
    }
  } catch (error) {
    console.error('Saved colleges POST error:', error);
    return NextResponse.json({ message: 'Failed to toggle saved college' }, { status: 500 });
  }
}
