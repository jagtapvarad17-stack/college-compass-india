import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { reviewSchema } from '@/lib/validations';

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
  // Round to 2 decimal places
  const roundedAvg = Math.round(avg * 100) / 100;

  await prisma.college.update({
    where: { id: collegeId },
    data: { rating: roundedAvg },
  });
}

export async function POST(req: NextRequest) {
  try {
    const authPayload = getUserFromRequest(req);
    if (!authPayload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const result = reviewSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: 'Invalid review data', errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { collegeId, rating, comment } = result.data;

    // Check if college exists
    const collegeExists = await prisma.college.findUnique({
      where: { id: collegeId },
    });

    if (!collegeExists) {
      return NextResponse.json({ message: 'College not found' }, { status: 404 });
    }

    // Check if user already reviewed this college (students can review a college once, or we can allow multiple reviews. Let's allow one review per student per college to keep it clean)
    const existingReview = await prisma.review.findFirst({
      where: {
        collegeId,
        userId: authPayload.userId,
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { message: 'You have already reviewed this college. You can edit or delete your review.' },
        { status: 400 }
      );
    }

    const review = await prisma.review.create({
      data: {
        collegeId,
        userId: authPayload.userId,
        rating,
        comment,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Recalculate rating
    await updateCollegeRating(collegeId);

    return NextResponse.json(
      { message: 'Review posted successfully', review },
      { status: 201 }
    );
  } catch (error) {
    console.error('Review POST error:', error);
    return NextResponse.json({ message: 'Failed to post review' }, { status: 500 });
  }
}
