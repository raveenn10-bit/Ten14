import type { Metadata } from "next";
import Page from "@/components/MenuPage";
export const metadata: Metadata = { title: "Food menu", description: "All 265 dishes at Ten4Teen, Unawatuna, with prices: rice and curry, kottu, sizzlers, tacos, pizza, roti and drinks." };
export default function Route() { return <Page />; }
