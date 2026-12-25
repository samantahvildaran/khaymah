import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Pre-Implementation Advice");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
