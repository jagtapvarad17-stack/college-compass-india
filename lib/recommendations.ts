import { prisma } from './prisma';

export async function getRecommendationsForUser(userId: string) {
  // Get user's recently viewed colleges (up to 5)
  const recentlyViewed = await prisma.recentlyViewed.findMany({
    where: { userId },
    include: {
      college: {
        include: {
          courses: true,
        },
      },
    },
    orderBy: { viewedAt: 'desc' },
    take: 5,
  });

  // Get all colleges to calculate recommendations
  const allColleges = await prisma.college.findMany({
    include: {
      courses: true,
    },
  });

  if (recentlyViewed.length === 0) {
    // If no recently viewed colleges, return top colleges by rating
    return allColleges
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);
  }

  // Calculate user profile based on recently viewed
  const viewedStates = new Set<string>();
  const viewedCourses = new Set<string>();
  let totalFees = 0;
  let viewedCount = 0;

  recentlyViewed.forEach((rv) => {
    if (rv.college) {
      viewedStates.add(rv.college.state);
      rv.college.courses.forEach((c) => viewedCourses.add(c.courseName));
      totalFees += rv.college.fees;
      viewedCount++;
    }
  });

  const avgFees = viewedCount > 0 ? totalFees / viewedCount : 0;
  const viewedCollegeIds = new Set(recentlyViewed.map((rv) => rv.collegeId));

  // Score all colleges
  const scoredColleges = allColleges
    .filter((college) => !viewedCollegeIds.has(college.id)) // Don't recommend already recently viewed colleges
    .map((college) => {
      let score = 0;

      // Same state: +3
      if (viewedStates.has(college.state)) {
        score += 3;
      }

      // Overlapping courses: +2
      const hasOverlappingCourse = college.courses.some((c) => viewedCourses.has(c.courseName));
      if (hasOverlappingCourse) {
        score += 2;
      }

      // Fees within +-30% of average: +1
      if (avgFees > 0) {
        const diffPercent = Math.abs(college.fees - avgFees) / avgFees;
        if (diffPercent <= 0.3) {
          score += 1;
        }
      }

      // Rating above 3.5: +1 per 0.5 rating
      if (college.rating > 3.5) {
        score += Math.floor((college.rating - 3.5) / 0.5);
      }

      return { college, score };
    });

  // Sort by score desc, then by rating desc
  scoredColleges.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.college.rating - a.college.rating;
  });

  return scoredColleges.slice(0, 6).map((sc) => sc.college);
}
