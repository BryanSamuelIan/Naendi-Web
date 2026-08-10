import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale } from "@/lib/messages";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/locale/[lang]">,
) {
  const { lang } = await ctx.params;

  // Only follow the referer when it points back at this site.
  const referer = request.headers.get("referer");
  let back = "/";
  if (referer) {
    try {
      const url = new URL(referer);
      if (url.origin === new URL(request.url).origin) back = url.pathname + url.search;
    } catch {
      /* malformed referer -> home */
    }
  }

  const res = NextResponse.redirect(new URL(back, request.url));
  if (isLocale(lang)) {
    res.cookies.set(LOCALE_COOKIE, lang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return res;
}
