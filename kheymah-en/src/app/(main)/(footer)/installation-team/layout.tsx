import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Installation Department");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
