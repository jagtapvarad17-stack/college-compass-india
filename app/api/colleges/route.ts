import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';
import { collegeSchema } from '@/lib/validations';
import { Prisma } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // Pagination
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '12', 10);
    const skip = (page - 1) * limit;

    // Filters
    const query = searchParams.get('q') || '';
    const state = searchParams.get('state') || '';
    const city = searchParams.get('city') || '';
    const course = searchParams.get('course') || '';
    const minFees = searchParams.get('minFees') ? parseInt(searchParams.get('minFees')!, 10) : null;
    const maxFees = searchParams.get('maxFees') ? parseInt(searchParams.get('maxFees')!, 10) : null;
    const minRating = searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : null;
    const maxRanking = searchParams.get('maxRanking') ? parseInt(searchParams.get('maxRanking')!, 10) : null;
    const naacGrade = searchParams.get('naacGrade') || '';

    // Sorting
    const sortBy = searchParams.get('sortBy') || ''; // 'rating' | 'fees' | 'placement' | 'ranking'

    // Build query where clause
    const where: Prisma.CollegeWhereInput = {};

    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { city: { contains: query, mode: 'insensitive' } },
        { state: { contains: query, mode: 'insensitive' } },
      ];
    }

    if (state) {
      where.state = { equals: state, mode: 'insensitive' };
    }

    if (city) {
      where.city = { equals: city, mode: 'insensitive' };
    }

    if (minFees !== null || maxFees !== null) {
      where.fees = {};
      if (minFees !== null) where.fees.gte = minFees;
      if (maxFees !== null) where.fees.lte = maxFees;
    }

    if (minRating !== null) {
      where.rating = { gte: minRating };
    }

    if (maxRanking !== null) {
      where.nirfRanking = { lte: maxRanking, not: null };
    }

    if (naacGrade) {
      where.naacGrade = { equals: naacGrade, mode: 'insensitive' };
    }

    if (course) {
      where.courses = {
        some: {
          courseName: { contains: course, mode: 'insensitive' },
        },
      };
    }

    // Build orderBy
    let orderBy: Prisma.CollegeOrderByWithRelationInput = { createdAt: 'desc' };
    if (sortBy === 'rating') {
      orderBy = { rating: 'desc' };
    } else if (sortBy === 'fees') {
      orderBy = { fees: 'asc' };
    } else if (sortBy === 'placement') {
      orderBy = { averagePackage: 'desc' };
    } else if (sortBy === 'ranking') {
      // Smallest NIRF rank first, and put null rankings at the end
      orderBy = { nirfRanking: 'asc' };
    }

    // Fetch total count for pagination metadata
    const total = await prisma.college.count({ where });

    // Fetch colleges
    const colleges = await prisma.college.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        courses: true,
        _count: {
          select: { reviews: true },
        },
      },
    });

    return NextResponse.json({
      colleges,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Colleges GET error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch colleges' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const payload = getUserFromRequest(req);
    if (!payload || payload.role !== 'ADMIN') {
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

    const college = await prisma.college.create({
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

    return NextResponse.json(
      { message: 'College created successfully', college },
      { status: 201 }
    );
  } catch (error) {
    console.error('Colleges POST error:', error);
    return NextResponse.json(
      { message: 'Failed to create college' },
      { status: 500 }
    );
  }
}
