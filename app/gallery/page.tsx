import type { Metadata } from "next";
import Page from "@/components/GalleryPage";
export const metadata: Metadata = { title: "Gallery", description: "Dishes from the Ten4Teen menu, up close." };
export default function Route() { return <Page />; }
