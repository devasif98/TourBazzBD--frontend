import type { Language } from "@/lib/i18n/dictionary";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function formatDigits(
  value: number | string,
  lang: Language = "bn"
): string {
  const str = String(value);
  if (lang !== "bn") return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatNumber(value: number, lang: Language = "bn"): string {
  if (lang === "bn") {
    return value.toLocaleString("bn-BD");
  }
  return value.toLocaleString("en-US");
}

export function formatBdt(amount: number, lang: Language = "bn"): string {
  if (lang === "bn") {
    return `৳${amount.toLocaleString("bn-BD")}`;
  }
  return `৳${amount.toLocaleString("en-BD")}`;
}

export function formatTourDate(
  isoDate: string,
  lang: Language = "bn"
): string {
  if (!isoDate) return lang === "bn" ? "আলোচনা সাপেক্ষে" : "Flexible Date";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(
  isoTimestamp: string,
  lang: Language = "bn"
): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return isoTimestamp;
  return parsed.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function categoryLabel(
  category: "day-long" | "relax" | "adventure",
  lang: Language = "bn"
): string {
  if (lang === "bn") {
    if (category === "day-long") return "ডে লং ট্যুর";
    if (category === "adventure") return "ফুল অ্যাডভেঞ্চার";
    return "রিলাক্স ট্যুর";
  }
  if (category === "day-long") return "Day-Long Tour";
  if (category === "adventure") return "Full Adventure";
  return "Relax Tour";
}
