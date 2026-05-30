import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    const comparison = await prisma.comparisonHistory.findUnique({
      where: {
        shareToken: token,
      },
      include: {
        colleges: {
          include: {
            college: {
              include: {
                courses: true,
              },
            },
          },
        },
      },
    });

    if (!comparison) {
      return NextResponse.json({ message: 'Shared comparison not found' }, { status: 404 });
    }

    return NextResponse.json({ comparison }, { status: 200 });
  } catch (error) {
    console.error('Shared comparison GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch shared comparison' }, { status: 500 });
  }
}
