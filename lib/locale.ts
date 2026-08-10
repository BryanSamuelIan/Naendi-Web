import { cookies } from "next/headers";
import { LOCALE_COOKIE, isLocale, messages, type Locale } from "./messages";

/** Replaces Laravel's SetLocale middleware: session -> cookie, default 'en'. */
export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : "en";
}

export async function getMessages() {
  const locale = await getLocale();
  return { locale, t: messages[locale] };
}
