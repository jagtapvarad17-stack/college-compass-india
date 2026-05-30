import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/comparisons/shared?token=<shareToken>
// Public endpoint - no auth required. Fetches a shared comparison by its share token.
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        { message: 'Share token is required' },
        { status: 400 }
      );
    }

    const comparison = await prisma.comparisonHistory.findUnique({
      where: { shareToken: token },
      include: {
        colleges: {
          include: {
            college: {
              include: {
                courses: true,
                reviews: {
                  include: {
                    user: {
                      select: { id: true, name: true },
                    },
                  },
                  orderBy: { createdAt: 'desc' },
                  take: 5,
                },
              },
            },
          },
        },
        user: {
          select: { id: true, name: true },
        },
      },
    });

    if (!comparison) {
      return NextResponse.json(
        { message: 'Shared comparison not found or link has expired' },
        { status: 404 }
      );
    }

    return NextResponse.json({ comparison }, { status: 200 });
  } catch (error) {
    console.error('Shared comparison GET error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch shared comparison' },
      { status: 500 }
    );
  }
}
