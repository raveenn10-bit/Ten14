import type { Metadata } from "next";
import Page from "@/components/ReservePage";
export const metadata: Metadata = { title: "Reserve a table", description: "Plan a table at Ten4Teen, Unawatuna, and call to confirm." };
export default function Route() { return <Page />; }
