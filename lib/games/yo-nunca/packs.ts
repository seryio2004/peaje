import { YO_NUNCA } from "./data/frases";
import { YO_NUNCA_NAVIDAD } from "./data/navidad";

export type ContentPack = "habitual" | "mixto" | "navidad";

export function createContentPacks<Regular, Christmas>(
  regular: readonly Regular[],
  christmas: readonly Christmas[],
): Record<ContentPack, readonly (Regular | Christmas)[]> {
  return {
    habitual: regular,
    mixto: [...regular, ...christmas],
    navidad: christmas,
  };
}

export const YO_NUNCA_PACKS = createContentPacks(YO_NUNCA, YO_NUNCA_NAVIDAD);
