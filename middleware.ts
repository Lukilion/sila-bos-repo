// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-key-shah-alami"
);

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-tenant-id", "tenant-shah-alami");
  requestHeaders.set("x-user-role", "ADMIN");
  requestHeaders.set("x-user-id", "user-admin");

  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      if (payload.tenantId) {
        requestHeaders.set("x-tenant-id", payload.tenantId as string);
      }
      if (payload.role) {
        requestHeaders.set("x-user-role", payload.role as string);
      }
      if (payload.sub) {
        requestHeaders.set("x-user-id", payload.sub as string);
      }
    } catch {
      // Continue with default headers if token is invalid or expired
    }
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
