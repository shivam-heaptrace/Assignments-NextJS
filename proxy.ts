import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const token = requestHeaders.get("Authorization");

  if (token !== null && parseInt(token.split(" ")[1]) === 123456) {
    console.log("Authorization", token);
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: "/admin",
};
