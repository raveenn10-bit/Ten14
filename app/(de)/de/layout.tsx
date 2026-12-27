import DictDe from "@/components/DictDe";
import Root, { Shell } from "@/components/Root";
import { layoutMeta } from "@/lib/seo";
export { viewport } from "@/lib/seo";
export const metadata = layoutMeta("de");
export default function Layout({ children }: { children: React.ReactNode }) { return <Root lang="de"><DictDe><Shell>{children}</Shell></DictDe></Root>; }
