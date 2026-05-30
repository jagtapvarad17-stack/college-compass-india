import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const comparison = await prisma.comparisonHistory.findFirst({
      where: {
        id,
        userId: authPayload.userId,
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
      return NextResponse.json({ message: 'Comparison not found' }, { status: 404 });
    }

    return NextResponse.json({ comparison }, { status: 200 });
  } catch (error) {
    console.error('Comparison GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch comparison' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { comparisonName } = await req.json();
    if (!comparisonName || comparisonName.trim() === '') {
      return NextResponse.json({ message: 'Comparison name is required' }, { status: 400 });
    }

    const comparison = await prisma.comparisonHistory.findFirst({
      where: {
        id,
        userId: authPayload.userId,
      },
    });

    if (!comparison) {
      return NextResponse.json({ message: 'Comparison not found or unauthorized' }, { status: 404 });
    }

    const updated = await prisma.comparisonHistory.update({
      where: { id },
      data: {
        comparisonName: comparisonName.trim(),
      },
    });

    return NextResponse.json({ message: 'Comparison renamed successfully', comparison: updated }, { status: 200 });
  } catch (error) {
    console.error('Comparison PUT error:', error);
    return NextResponse.json({ message: 'Failed to update comparison name' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const comparison = await prisma.comparisonHistory.findFirst({
      where: {
        id,
        userId: authPayload.userId,
      },
    });

    if (!comparison) {
      return NextResponse.json({ message: 'Comparison not found or unauthorized' }, { status: 404 });
    }

    await prisma.comparisonHistory.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Comparison deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Comparison DELETE error:', error);
    return NextResponse.json({ message: 'Failed to delete comparison' }, { status: 500 });
  }
}
