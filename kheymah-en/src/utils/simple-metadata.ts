import type { Metadata } from "next";

export function simpleMetadata(title: string): Metadata {
  return {
    title: `${title} | Maryam Abadi Tent House`,
    robots: "noindex, nofollow",
  };
}
