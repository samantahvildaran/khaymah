import { simpleMetadata } from "@/utils/simple-metadata";
export const metadata = simpleMetadata("Sales Department Contact Number");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <section>{children}</section>;
}
