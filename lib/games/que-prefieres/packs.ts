import { createContentPacks } from "../yo-nunca/packs";
import { QUE_PREFIERES } from "./data/dilemas";
import { QUE_PREFIERES_NAVIDAD } from "./data/navidad";

export const QUE_PREFIERES_PACKS = createContentPacks(QUE_PREFIERES, QUE_PREFIERES_NAVIDAD);
