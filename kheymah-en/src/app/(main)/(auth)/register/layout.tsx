import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("ثبت نام");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
