import Root, { Shell } from "@/components/Root";
import { layoutMeta } from "@/lib/seo";
export { viewport } from "@/lib/seo";
export const metadata = layoutMeta("en");
export default function Layout({ children }: { children: React.ReactNode }) { return <Root lang="en"><Shell>{children}</Shell></Root>; }
