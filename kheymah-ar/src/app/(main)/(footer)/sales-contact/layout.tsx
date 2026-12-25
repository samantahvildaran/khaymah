import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("شماره تماس واحد فروش");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
