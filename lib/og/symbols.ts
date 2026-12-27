/**
 * Symbols of the catalog (GameMeta.symbol) drawn as SVG paths for the share
 * images, so rendering never needs a remote font or emoji CDN at build time.
 * Outlines of ♠♥♦♣✕✹◠⇄↑→ come from DejaVu Sans Bold (Bitstream Vera / public
 * domain licence); ✋, ≈, ✎, ≠, ★ and ⊞ (gift box) are drawn by hand in a 100×100 box. A symbol made
 * only of characters in OG_FONT_CHARSET (e.g. «?» or «5») is drawn as text.
 */
export type SymbolShape = { width: number; height: number; paths: readonly string[] };

export const SYMBOL_SHAPES: Readonly<Record<string, SymbolShape>> = {
  "♠": { width: 1189, height: 1492, paths: ["M597 0Q691 167 907 443Q1144 721 1150 778Q1189 863 1189 943V983Q1189 1150 1027 1246Q974 1268 910 1268Q756 1268 661 1047H619V1059Q619 1342 702 1492H487V1486Q572 1335 572 1050L569 1047H531L484 1135Q399 1268 272 1268Q85 1268 9 1059L0 986V940Q0 757 187 554Q502 168 591 3L594 0Z"] }, // spade
  "♥": { width: 1473, height: 1492, paths: ["M370 0Q573 0 689 235Q731 328 733 377H736Q771 215 863 108Q971 0 1106 0Q1315 0 1441 224Q1473 307 1473 380Q1473 630 1265 857L736 1492H730L168 803Q0 598 0 380Q0 169 199 45Q283 0 370 0Z"] }, // heart
  "♦": { width: 1146, height: 1492, paths: ["M574 0 1077 653Q1146 738 1146 751L574 1492Q562 1484 0 751Q0 737 111 599Z"] }, // diamond
  "♣": { width: 1379, height: 1492, paths: ["M691 0Q905 0 1006 227Q1019 279 1022 335Q1022 452 902 612L842 672H845Q919 644 1003 644H1022Q1260 644 1356 846Q1379 912 1379 972Q1379 1177 1170 1281Q1130 1293 1059 1299Q817 1299 716 1025H713V1034Q713 1377 795 1486V1492H587L581 1486Q666 1358 666 1025V1022H663Q563 1299 318 1299Q127 1299 25 1098Q0 1030 0 972Q0 739 246 656Q312 644 363 644H372Q458 644 536 672H539V669Q455 598 426 529Q366 419 366 338V324Q366 123 581 19Q652 0 691 0Z"] }, // club
  "→": { width: 1500, height: 926, paths: ["M1500 393V533L1107 926L962 781L1160 583H0V343H1160L962 145L1107 0Z"] }, // right (pointing at someone)
  "✕": { width: 1198, height: 1197, paths: ["M740 599Q740 599 1197 1056L1055 1197L599 740Q599 740 142 1197L0 1056L457 599Q457 599 0 142L142 1L599 457Q599 457 1056 0L1198 141Z"] }, // cross
  "✹": { width: 1548, height: 1549, paths: ["M774 0 890 343 1161 104 1090 459 1445 388 1206 659 1548 774 1206 890 1445 1161 1090 1090 1161 1445 890 1206 774 1549 658 1206 387 1445 458 1090 103 1161 342 890 0 774 342 659 103 388 458 459 387 104 658 343Z"] }, // burst
  "◠": { width: 1563, height: 789, paths: ["M0 789Q0 339 391 113Q586 0 781 0Q977 0 1172 113Q1563 339 1563 789Q1563 789 1446 789Q1446 406 1113 214Q948 118 781 118Q615 118 450 214Q117 406 117 789Q117 789 0 789Z"] }, // arc
  "⇄": { width: 1516, height: 1526, paths: ["M1516 393V533L1123 926L978 781L1176 583H17V343H1176L978 145L1123 0ZM0 1133V993L393 600L538 745L340 943H1499V1183H340L538 1381L393 1526Z"] }, // swap
  "↑": { width: 926, height: 1500, paths: ["M393 0H533L926 393L781 538L583 340V1500H343V340L145 538L0 393Z"] }, // up
  // Raised hand: four fingers, thumb and palm.
  "✋": { width: 100, height: 100, paths: ["M30 26a6 6 0 0 1 12 0v30h-12z", "M43 12a6 6 0 0 1 12 0v44h-12z", "M56 16a6 6 0 0 1 12 0v40h-12z", "M69 28a6 6 0 0 1 12 0v34h-12z", "M30 50h51v18c0 17-11 30-27 30h-2c-11 0-19-6-24-15l-14-24a6 6 0 0 1 10-6l6 9z"] },
  // Almost equal (Dímelo sin decírmelo: say it another way): two waves.
  "≈": { width: 100, height: 100, paths: ["M8 36C22 20 36 22 50 34S78 48 92 32V44C78 60 64 58 50 46S22 32 8 48Z", "M8 64C22 48 36 50 50 62S78 76 92 60V72C78 88 64 86 50 74S22 60 8 76Z"] },
  // Pencil (Adivina el dibujo): tip, body and eraser along the diagonal.
  "✎": { width: 100, height: 100, paths: ["M6 94l9-27 18 18z", "M19 62l42-42 19 19-42 42z", "M65 16l8-8a7 7 0 0 1 10 0l9 9a7 7 0 0 1 0 10l-8 8z"] },
  // Closing quotation marks: two blocks with a curved tail.
  "❞": { width: 100, height: 100, paths: ["M8 16h35v34c0 18-11 30-28 33v-12c8-3 13-9 13-19H8z", "M57 16h35v34c0 18-11 30-28 33v-12c8-3 13-9 13-19H57z"] },
  // Not equal (Dos verdades y una mentira: one of the three is not like the others): two bars and a slash.
  "≠": { width: 100, height: 100, paths: ["M10 30h80v13h-80z", "M10 57h80v13h-80z", "M60 6h14l-34 88h-14z"] },
  // Star (Concurso de disfraces): five points.
  "★": { width: 100, height: 100, paths: ["M50.0 3.0L62.3 36.0L97.6 37.5L70.0 59.5L79.4 93.5L50.0 74.0L20.6 93.5L30.0 59.5L2.4 37.5L37.7 36.0Z"] },
  // Gift: lid and box split by the ribbon, with a two-loop bow.
  "⊞": { width: 100, height: 100, paths: ["M6 32h38v16h-38z", "M56 32h38v16h-38z", "M12 52h32v42h-32z", "M56 52h32v42h-32z", "M48 30c-8-14-26-20-30-10-3 7 8 11 30 10z", "M52 30c8-14 26-20 30-10 3 7-8 11-30 10z"] },
};
