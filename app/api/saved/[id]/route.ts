import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: collegeId } = await params;
    const authPayload = getUserFromRequest(req);

    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await prisma.savedCollege.delete({
      where: {
        userId_collegeId: {
          userId: authPayload.userId,
          collegeId,
        },
      },
    });

    return NextResponse.json({ message: 'College removed from favorites' }, { status: 200 });
  } catch (error) {
    console.error('Saved college DELETE error:', error);
    return NextResponse.json({ message: 'Failed to remove saved college' }, { status: 500 });
  }
}
