import { NextResponse, type NextRequest } from "next/server";

import { env } from "@/lib/server/env";
import { updateSession } from "@/lib/supabase/middleware";

function isAuthorizedForAdmin(request: NextRequest) {
  const authorization = request.headers.get("authorization");

  if (!authorization?.startsWith("Basic ")) {
    return false;
  }

  try {
    const decoded = atob(authorization.replace("Basic ", ""));
    const [username, password] = decoded.split(":");
    return (
      username === env.adminBasicUser && password === env.adminBasicPassword
    );
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const response = await updateSession(request);

  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!isAuthorizedForAdmin(request)) {
      return new NextResponse("Admin auth required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Obito Admin"'
        }
      });
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
