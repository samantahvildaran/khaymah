import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("خدمات پس از فروش");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
