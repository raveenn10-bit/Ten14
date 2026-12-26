"use client";
import { A } from "./Shell";
import Stretch from "./Stretch";
import { place } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-g">
        <p className="foot-lead">Come hungry. Bring people who can’t agree.</p>
        <ul>
          <li><A href="/menu">Food menu</A></li><li><A href="/reserve">Reserve a table</A></li><li><A href="/gallery">Gallery</A></li><li><A href="/about">About</A></li><li><A href="/find-us">Find us</A></li>
        </ul>
        <address>
          54A Yaddehimulla Road<br />Unawatuna, Galle 80600<br /><a href={place.tel}>{place.phone}</a><br /><a href={place.maps} target="_blank" rel="noopener">Open in Google Maps</a>
        </address>
      </div>
      <Stretch as="div" lines={["Ten4Teen"]} mode="scrub" className="foot-w" />
      <div className="foot-n">
        <p>Food photos are illustrative. Prices are Uber Eats prices from 26 December 2026 and may differ at the restaurant.</p>
        <p>Website concept by Harsh Apex Digital Solutions</p>
      </div>
    </footer>
  );
}
