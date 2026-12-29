import { NextResponse } from "next/server";
import { auth, isNeonAuthConfigured } from "@/lib/auth/server";

const neonHandlers = auth.handler();

type AuthRouteContext = {
  params: Promise<{ path: string[] }>;
};

function missingConfigResponse() {
  return NextResponse.json(
    {
      error: {
        code: "NEON_AUTH_NOT_CONFIGURED",
        message:
          "Не задан NEON_AUTH_BASE_URL в .env.local. Скопируйте Auth URL из Neon Console -> Auth -> Configuration.",
      },
    },
    { status: 503 }
  );
}

export async function GET(request: Request, context: AuthRouteContext) {
  if (!isNeonAuthConfigured) return missingConfigResponse();
  return neonHandlers.GET(request, context);
}

export async function POST(request: Request, context: AuthRouteContext) {
  if (!isNeonAuthConfigured) return missingConfigResponse();
  return neonHandlers.POST(request, context);
}

export async function PUT(request: Request, context: AuthRouteContext) {
  if (!isNeonAuthConfigured) return missingConfigResponse();
  return neonHandlers.PUT(request, context);
}

export async function DELETE(request: Request, context: AuthRouteContext) {
  if (!isNeonAuthConfigured) return missingConfigResponse();
  return neonHandlers.DELETE(request, context);
}

export async function PATCH(request: Request, context: AuthRouteContext) {
  if (!isNeonAuthConfigured) return missingConfigResponse();
  return neonHandlers.PATCH(request, context);
}
