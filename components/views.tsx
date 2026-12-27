import type { ComponentType } from "react";
import About from "./AboutPage";
import Find from "./FindPage";
import Gallery from "./GalleryPage";
import Home from "./Home";
import Menu from "./MenuPage";
import Reserve from "./ReservePage";
/** Page by path, for the German and Russian routes. */
export const views: Record<string, ComponentType> = { "": Home, menu: Menu, gallery: Gallery, about: About, reserve: Reserve, "find-us": Find };
