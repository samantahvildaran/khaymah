import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Partnership and Supply Opportunities");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
