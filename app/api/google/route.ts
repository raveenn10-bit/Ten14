import { place } from "@/lib/menu";

export const revalidate = 600;

type Author = { displayName?: string; uri?: string };
/** Reviews and photos straight from the restaurant's Google listing. Needs GOOGLE_PLACES_API_KEY (Places API, New). */
export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return Response.json(null);
  const base = "https://places.googleapis.com/v1/";
  const r = await fetch(`${base}places/${place.placeId}?languageCode=en`, {
    headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews,photos" }, next: { revalidate: 600 },
  });
  if (!r.ok) return Response.json(null);
  const d = await r.json();
  const photos = await Promise.all((d.photos || []).slice(0, 8).map(async (p: { name: string; authorAttributions?: Author[]; googleMapsUri?: string }) => {
    const m = await fetch(`${base}${p.name}/media?maxWidthPx=1200&skipHttpRedirect=true`, { headers: { "X-Goog-Api-Key": key }, next: { revalidate: 600 } });
    if (!m.ok) return null;
    return { src: (await m.json()).photoUri, by: p.authorAttributions?.[0]?.displayName || "Google user", url: p.googleMapsUri || place.maps };
  }));
  return Response.json({
    rating: d.rating, count: d.userRatingCount, photos: photos.filter(Boolean),
    reviews: (d.reviews || []).map((v: { rating: number; relativePublishTimeDescription: string; text?: { text: string }; authorAttribution?: Author; googleMapsUri?: string }) => ({
      name: v.authorAttribution?.displayName || "Google user", when: v.relativePublishTimeDescription, stars: v.rating, text: v.text?.text || "", url: v.googleMapsUri || place.maps,
    })).filter((v: { text: string }) => v.text),
  });
}
