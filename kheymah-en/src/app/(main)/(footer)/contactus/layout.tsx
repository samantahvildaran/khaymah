import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Contact Us");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
