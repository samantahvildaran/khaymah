import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("مشاوره قبل از اجرا");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
