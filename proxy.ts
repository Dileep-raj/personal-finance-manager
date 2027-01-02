import { NextRequest, NextResponse } from "next/server";
import { getSessionUsername } from "@/lib/actions/session_check";

const publicRoutes = new Set(["/login", "/signup"]);
const protectedRoutes = new Set(["/transactions", "/dashboard", "/loans"]);

const proxy = async (req: NextRequest) => {
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.has(path);
    const isPublicRoute = publicRoutes.has(path);

    const username = await getSessionUsername();

    if (isProtectedRoute && !username) return NextResponse.redirect(new URL("/login", req.nextUrl))

    if (isPublicRoute && username) return NextResponse.redirect(new URL("/dashboard", req.nextUrl))

    return NextResponse.next();
}

export default proxy;

export const config = {
    matcher: ["/login", "/signup", "/transactions", "/dashboard", "/loans"],
}
