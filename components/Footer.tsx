"use client";
import { A } from "./Shell";
import { place } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-g">
        <div className="foot-b"><img className="foot-l" src="/logo.webp" alt="Ten4teen Kitchen and Bar, Unawatuna" width="260" height="260" loading="lazy" /><p>Come hungry. Bring people who can’t agree.</p></div>
        <ul>
          <li><A href="/menu">Food menu</A></li><li><A href="/reserve">Reserve a table</A></li><li><A href="/gallery">Gallery</A></li><li><A href="/about">About</A></li><li><A href="/find-us">Find us</A></li>
        </ul>
        <address>
          54A Yaddehimulla Road<br />Unawatuna, Galle 80600<br /><a href={place.maps} target="_blank" rel="noopener">Open in Google Maps</a>
        </address>
        <div className="foot-o"><p>Open daily, 10 am to 10 pm</p><a href={place.tel}>{place.phone}</a><a href={place.uber} target="_blank" rel="noopener">Order on Uber Eats</a></div>
      </div>
      <div className="foot-n">
        <p>Restaurant photos are Ten4teen’s own, from Google Maps. Beach and coast photos show the Unawatuna area. Dish photos are illustrative. Prices are Uber Eats prices from 26 December 2026 and may differ at the restaurant.</p>
        <p>Website concept by Harsh Apex Digital Solutions</p>
      </div>
    </footer>
  );
}
