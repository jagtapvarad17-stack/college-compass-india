import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { collegeSchema } from '@/lib/validations';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Increment view count
    const college = await prisma.college.update({
      where: { id },
      data: {
        viewCount: {
          increment: 1,
        },
      },
      include: {
        courses: true,
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!college) {
      return NextResponse.json({ message: 'College not found' }, { status: 404 });
    }

    // Track recently viewed if user is logged in
    const userPayload = getUserFromRequest(req);
    if (userPayload) {
      await prisma.recentlyViewed.upsert({
        where: {
          userId_collegeId: {
            userId: userPayload.userId,
            collegeId: id,
          },
        },
        update: {
          viewedAt: new Date(),
        },
        create: {
          userId: userPayload.userId,
          collegeId: id,
        },
      });
    }

    return NextResponse.json({ college }, { status: 200 });
  } catch (error) {
    console.error('College detail GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch college details' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authPayload = getUserFromRequest(req);

    if (!authPayload || authPayload.role !== 'ADMIN') {
      return NextResponse.json({ message: 'Unauthorized. Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const result = collegeSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: 'Invalid college data', errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { courses, ...collegeData } = result.data;

    // Update college details
    // We'll update the college and recreate courses
    const updatedCollege = await prisma.$transaction(async (tx) => {
      // Delete old courses
      await tx.course.deleteMany({
        where: { collegeId: id },
      });

      // Update college
      return tx.college.update({
        where: { id },
        data: {
          ...collegeData,
          courses: courses && courses.length > 0 ? {
            create: courses,
          } : undefined,
        },
        include: {
          courses: true,
        },
      });
    });

    return NextResponse.json(
      { message: 'College updated successfully', college: updatedCollege },
      { status: 200 }
    );
  } catch (error) {
    console.error('College detail PUT error:', error);
    return NextResponse.json({ message: 'Failed to update college' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authPayload = getUserFromRequest(req);

    if (!authPayload || authPayload.role !== 'ADMIN') {
      return NextResponse.json({ message: 'Unauthorized. Admin access required' }, { status: 403 });
    }

    await prisma.college.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'College deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('College detail DELETE error:', error);
    return NextResponse.json({ message: 'Failed to delete college' }, { status: 500 });
  }
}
