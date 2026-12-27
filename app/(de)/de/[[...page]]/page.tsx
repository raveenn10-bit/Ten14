import { notFound } from "next/navigation";
import { pageMeta, slugs } from "@/lib/seo";
import { views } from "@/components/views";

type P = { params: Promise<{ page?: string[] }> };
const slug = async (p: P) => ((await p.params).page ?? []).join("/");
export const generateStaticParams = () => slugs.map((s) => ({ page: s ? [s] : [] }));
export const generateMetadata = async (p: P) => pageMeta("de", await slug(p));
export default async function Route(p: P) {
  const View = views[await slug(p)];
  if (!View) notFound();
  return <View />;
}
