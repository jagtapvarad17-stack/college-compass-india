import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

async function updateCollegeRating(collegeId: string) {
  const reviews = await prisma.review.findMany({
    where: { collegeId },
    select: { rating: true },
  });

  if (reviews.length === 0) {
    await prisma.college.update({
      where: { id: collegeId },
      data: { rating: 0 },
    });
    return;
  }

  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const roundedAvg = Math.round(avg * 100) / 100;

  await prisma.college.update({
    where: { id: collegeId },
    data: { rating: roundedAvg },
  });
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

    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return NextResponse.json({ message: 'Review not found' }, { status: 404 });
    }

    // Must be the author or an admin
    if (review.userId !== authPayload.userId && authPayload.role !== 'ADMIN') {
      return NextResponse.json({ message: 'Unauthorized to delete this review' }, { status: 403 });
    }

    await prisma.review.delete({
      where: { id },
    });

    // Update college average rating
    await updateCollegeRating(review.collegeId);

    return NextResponse.json({ message: 'Review deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Review DELETE error:', error);
    return NextResponse.json({ message: 'Failed to delete review' }, { status: 500 });
  }
}
