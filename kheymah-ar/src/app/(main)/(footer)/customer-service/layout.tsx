import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("خدمات مشتریان");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
