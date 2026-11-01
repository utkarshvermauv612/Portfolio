import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhone(phone: string): string {
  return phone.replace(/\s+/g, " ").trim();
}

export function absoluteUrl(path: string, base?: string): string {
  if (path.startsWith("http")) return path;
  const b = base ?? (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
  return `${b.replace(/\/$/, "")}${path.startsWith("/") ? path : "/" + path}`;
}