import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("تماس با ما");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
