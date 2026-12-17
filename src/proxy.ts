import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// `/` redirects by cookie, then Accept-Language, falling back to `/en`.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
