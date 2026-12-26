"use client";
import Stretch from "./Stretch";
import { A } from "./Shell";
import { place } from "@/lib/menu";
export default function FindPage() {
  return (
    <div className="find">
      <section className="ph" style={{ background: "#8fd3c8" }}><Stretch as="h1" lines={["Yaddehimulla", "Road, 54A"]} hero /></section>
      <section className="find-g">
        <div className="map"><iframe title="Map of Ten4Teen Restaurant, Unawatuna" src="https://www.google.com/maps?q=Ten4teen+Restaurant+Unawatuna&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        <dl>
          <div><dt>Address</dt><dd>{place.address}</dd></div>
          <div><dt>Phone</dt><dd><a href={place.tel}>{place.phone}</a></dd></div>
          <div><dt>Hours</dt><dd>10 am to 10 pm daily, as listed on Google. Call to check on holidays.</dd></div>
          <div><dt>Delivery</dt><dd><a href={place.uber} target="_blank" rel="noopener">Order on Uber Eats</a></dd></div>
          <div className="row"><a className="btn" href={place.maps} target="_blank" rel="noopener">Get directions</a><A className="btn line" href="/reserve">Reserve a table</A></div>
        </dl>
      </section>
    </div>
  );
}
