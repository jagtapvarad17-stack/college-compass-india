import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const reviewSchema = z.object({
  collegeId: z.string().min(1, 'College ID is required'),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, 'Comment must be at least 10 characters'),
});

export const courseSchema = z.object({
  courseName: z.string().min(2, 'Course name must be at least 2 characters'),
  duration: z.string().min(1, 'Duration is required'),
  fees: z.number().nonnegative('Fees must be a positive number'),
});

export const collegeSchema = z.object({
  name: z.string().min(2, 'College name must be at least 2 characters'),
  image: z.string().url('Please enter a valid image URL'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  fees: z.number().nonnegative('Average fees must be a positive number'),
  rating: z.number().min(0).max(5).optional().default(0),
  nirfRanking: z.number().nullable().optional(),
  naacGrade: z.string().nullable().optional(),
  averagePackage: z.number().nonnegative('Average package must be positive'),
  highestPackage: z.number().nonnegative('Highest package must be positive'),
  placementPercentage: z.number().min(0).max(100, 'Placement percentage must be between 0 and 100'),
  facilities: z.array(z.string()).min(1, 'Select at least one facility'),
  courses: z.array(courseSchema).optional(),
});
