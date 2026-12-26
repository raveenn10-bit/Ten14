import type { Metadata } from "next";
import Page from "@/components/GalleryPage";
export const metadata: Metadata = { title: "Gallery", description: "Dishes from the Ten4teen menu, up close." };
export default function Route() { return <Page />; }
