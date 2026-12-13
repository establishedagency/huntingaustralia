"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** The header menu is a checkbox. Uncheck it when the route changes so it does not cover the next page. */
export function CloseNavOnNavigate() {
  const pathname = usePathname();
  useEffect(() => {
    const menu = document.getElementById("menu");
    if (menu instanceof HTMLInputElement) menu.checked = false;
  }, [pathname]);
  return null;
}
