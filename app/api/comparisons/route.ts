import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const comparisons = await prisma.comparisonHistory.findMany({
      where: { userId: authPayload.userId },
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
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ comparisons }, { status: 200 });
  } catch (error) {
    console.error('Comparisons GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch comparisons' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { comparisonName, collegeIds } = await req.json();

    if (!comparisonName || !collegeIds || !Array.isArray(collegeIds) || collegeIds.length === 0) {
      return NextResponse.json(
        { message: 'Comparison name and a non-empty list of college IDs are required' },
        { status: 400 }
      );
    }

    // Limit to max 3 colleges for comparison
    if (collegeIds.length > 3) {
      return NextResponse.json({ message: 'You can compare up to 3 colleges only' }, { status: 400 });
    }

    const comparison = await prisma.$transaction(async (tx) => {
      // Create comparison history
      const history = await tx.comparisonHistory.create({
        data: {
          userId: authPayload.userId,
          comparisonName,
        },
      });

      // Link colleges
      const comparisonCollegesData = collegeIds.map((collegeId: string) => ({
        comparisonHistoryId: history.id,
        collegeId,
      }));

      await tx.comparisonCollege.createMany({
        data: comparisonCollegesData,
      });

      return tx.comparisonHistory.findUnique({
        where: { id: history.id },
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
    });

    return NextResponse.json(
      { message: 'Comparison saved successfully', comparison },
      { status: 201 }
    );
  } catch (error) {
    console.error('Comparisons POST error:', error);
    return NextResponse.json({ message: 'Failed to save comparison' }, { status: 500 });
  }
}
