import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Define protected pages
  const protectedPages = ['/dashboard', '/saved', '/saved-comparisons', '/admin'];
  const isProtectedPage = protectedPages.some((page) => pathname.startsWith(page));

  // Define authentication pages (redirect to dashboard if already logged in)
  const authPages = ['/login', '/register'];
  const isAuthPage = authPages.some((page) => pathname.startsWith(page));

  // If page is protected and there is no token, redirect to login
  if (isProtectedPage && !token) {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(url);
  }

  // If page is auth page (login/register) and user is already logged in, redirect to dashboard
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/saved/:path*',
    '/saved-comparisons/:path*',
    '/admin/:path*',
    '/login',
    '/register',
  ],
};
