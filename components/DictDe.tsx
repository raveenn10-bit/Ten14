"use client";
import dict from "@/data/de.json";
import { I18n } from "@/lib/i18n";
export default function DictDe({ children }: { children: React.ReactNode }) { return <I18n lang="de" dict={dict}>{children}</I18n>; }
