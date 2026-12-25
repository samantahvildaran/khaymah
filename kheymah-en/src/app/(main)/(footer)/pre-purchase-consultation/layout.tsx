import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Pre-Execution Consultation");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
