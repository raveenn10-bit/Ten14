import Page from "@/components/AboutPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("en", "about");
export default function Route() { return <Page />; }
