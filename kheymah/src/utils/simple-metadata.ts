import type { Metadata } from "next";

export function simpleMetadata(title: string): Metadata {
  return {
    title: `${title} | خیمه سرای مریم‌آبادی`,
    robots: "noindex, nofollow",
  };
}
