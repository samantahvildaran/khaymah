import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Price Estimation");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
