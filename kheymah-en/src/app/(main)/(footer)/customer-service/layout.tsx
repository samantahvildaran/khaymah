import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Customer Service");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
