import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("فرصت همکاری و تامین کالا");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
