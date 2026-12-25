import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("واحد نصب و برپایی");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
