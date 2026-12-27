import { YO_NUNCA } from "./data/frases";
import { YO_NUNCA_NAVIDAD } from "./data/navidad";
import { YO_NUNCA_CARNAVAL } from "./data/carnaval";

export type ContentPack = "habitual" | "mixto" | "navidad" | "mixto-carnaval" | "carnaval";
export const CONTENT_PACKS: readonly ContentPack[] = ["habitual", "mixto", "navidad", "mixto-carnaval", "carnaval"];

export function isContentPack(value: string | null): value is ContentPack {
  return CONTENT_PACKS.some(pack => pack === value);
}

export function createContentPacks<Regular, Christmas, Carnival>(
  regular: readonly Regular[],
  christmas: readonly Christmas[],
  carnaval: readonly Carnival[],
): Record<ContentPack, readonly (Regular | Christmas | Carnival)[]> {
  return {
    habitual: regular,
    mixto: [...regular, ...christmas],
    navidad: christmas,
    "mixto-carnaval": [...regular, ...carnaval],
    carnaval,
  };
}

export const YO_NUNCA_PACKS = createContentPacks(YO_NUNCA, YO_NUNCA_NAVIDAD, YO_NUNCA_CARNAVAL);
