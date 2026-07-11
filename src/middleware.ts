import {NextRequest, NextResponse} from "next/server";
import {NextURL} from "next/dist/server/web/next-url";

const protectedRoutes = ["/dashboards","/products","/orders"];

export function middleware(request: NextRequest){
   const {pathname} = request.nextUrl;

   const token = request.cookies.get("auth_token")?.value;

   const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

   if (isProtectedRoute && !token){
       const loginUrl = new NextURL("/login", request.url);
       loginUrl.searchParams.set("next", pathname);
       return NextResponse.redirect(loginUrl);
   }
    if (pathname.startsWith("/login") && token){
        return NextResponse.redirect(new URL("/dashboard", request.url))
    }

   return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/products/:path*","/orders/:path*", "/login"],
}