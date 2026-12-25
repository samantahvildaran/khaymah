import type { Metadata } from "next";

export function simpleMetadata(title: string): Metadata {
  return {
    title: `${title} | خيمة سراي مريم‌آبادي`,
    robots: "noindex, nofollow",
  };
}
