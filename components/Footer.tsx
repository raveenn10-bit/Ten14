"use client";
import { A } from "./Shell";
import Stretch from "./Stretch";
import Festoon from "./Festoon";
import { place } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="foot">
      <Festoon />
      <div className="foot-g">
        <div><img className="foot-l" src="/logo.webp" alt="Ten4teen Kitchen and Bar, Unawatuna" width="260" height="260" loading="lazy" /><p className="foot-lead">Come hungry. Bring people who can’t agree.</p></div>
        <ul>
          <li><A href="/menu">Food menu</A></li><li><A href="/reserve">Reserve a table</A></li><li><A href="/gallery">Gallery</A></li><li><A href="/about">About</A></li><li><A href="/find-us">Find us</A></li>
        </ul>
        <address>
          54A Yaddehimulla Road<br />Unawatuna, Galle 80600<br /><a href={place.tel}>{place.phone}</a><br /><a href={place.maps} target="_blank" rel="noopener">Open in Google Maps</a>
        </address>
      </div>
      <Stretch as="div" lines={["Ten4teen"]} mode="scrub" className="foot-w" />
      <div className="foot-n">
        <p>Restaurant photos are Ten4teen’s own, from Google Maps. Beach and coast photos show the Unawatuna area. Dish photos are illustrative. Prices are Uber Eats prices from 26 December 2026 and may differ at the restaurant.</p>
        <p>Website concept by Harsh Apex Digital Solutions</p>
      </div>
    </footer>
  );
}
