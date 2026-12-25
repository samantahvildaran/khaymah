import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("مشاوره قبل از انجام");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
