import type { Metadata } from "next";
import { getToolGroups } from "@/features/content/repository";
import { ToolGroups } from "@/features/tools/ToolGroups";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { shareImage, shareTags } from "@/lib/share";
export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const description = t.uses.intro;
  return { title: t.meta.uses, description, ...shareTags({ title: t.uses.title, description, image: shareImage("/share/tools.jpg", t.uses.title), locale }) };
}
export default async function UsesPage() {
  const [groups, t] = await Promise.all([getToolGroups(), getDictionary()]);
  return <><header className="page-intro margin-grid"><h1>{t.uses.title}<span>.</span></h1><div><p>{t.uses.intro}</p></div></header><ToolGroups groups={groups} empty={t.uses.empty} /></>;
}
