"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function MetricsNavigation() {
  const pathname = usePathname();
  useEffect(() => { window.peajeMetrics?.page(); }, [pathname]);
  return null;
}
