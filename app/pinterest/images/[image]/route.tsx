import { PIN_IMAGE_DIR, PINS } from "@/lib/pins";
import { pinterestCardResponse } from "@/lib/og/pinterest-card";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PINS.map(pin => ({ image: pin.image.slice(PIN_IMAGE_DIR.length) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const pin = PINS.find(candidate => candidate.image === PIN_IMAGE_DIR + image);
  if (!pin) return new Response("Not found", { status: 404 });
  return pinterestCardResponse(pin);
}
