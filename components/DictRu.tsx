"use client";
import dict from "@/data/ru.json";
import { I18n } from "@/lib/i18n";
export default function DictRu({ children }: { children: React.ReactNode }) { return <I18n lang="ru" dict={dict}>{children}</I18n>; }
