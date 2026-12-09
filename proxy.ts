import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";

export const config = { matcher: "/admin/:path*" };

export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" };

  if (!password) return new NextResponse("Admin access is unavailable.", { status: 503, headers });

  const expected = Buffer.from(`Basic ${Buffer.from(`admin:${password}`).toString("base64")}`);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");

  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return new NextResponse("Authentication required.", {
      status: 401,
      headers: { ...headers, "WWW-Authenticate": 'Basic realm="Bitla Admin", charset="UTF-8"' },
    });
  }

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
  return response;
}
