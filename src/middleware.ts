
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { auth } from '@/lib/firebase-admin';

// This is the fix: Instruct Next.js to use the Node.js runtime for this middleware.
export const runtime = 'nodejs';

async function verifyToken(token: string) {
    try {
        await auth.verifyIdToken(token);
        return true;
    } catch (error) {
        console.error("Token verification failed:", error);
        return false;
    }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const userTokenCookie = request.cookies.get('firebase-auth-token')

  // Define public routes that don't require authentication
  const publicRoutes = ['/login'];

  const isPublicRoute = publicRoutes.includes(pathname);

  if (!userTokenCookie && !isPublicRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }
  
  if (userTokenCookie) {
    const isValidToken = await verifyToken(userTokenCookie.value);

    if (!isValidToken && !isPublicRoute) {
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        const response = NextResponse.redirect(url);
        // Clear the invalid cookie
        response.cookies.delete('firebase-auth-token');
        return response;
    }

    if (isValidToken && isPublicRoute) {
        const url = request.nextUrl.clone()
        url.pathname = '/dashboard'
        return NextResponse.redirect(url);
    }
  }
  
  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
