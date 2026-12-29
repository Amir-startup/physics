import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth, isNeonAuthConfigured } from "@/lib/auth/server";

const neonProxy = auth.middleware({
  loginUrl: "/auth/sign-in",
  publicRoutes: ["/", "/images"],
});

export default function proxy(request: NextRequest) {
  if (!isNeonAuthConfigured) {
    return NextResponse.next();
  }
  return neonProxy(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest\\.webmanifest|sw\\.js|icon-.*\\.png|apple-touch-icon\\.png|images/).*)",
  ],
};
