import { he } from "@/lib/locales/he";

export function useTranslation() {
  const dir = typeof document !== "undefined" ? document.dir : "rtl";
  
  return {
    t: he,
    locale: "he",
    dir,
  };
}
