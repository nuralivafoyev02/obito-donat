"use client";

import { useEffect, useState } from "react";

export function useKeyboardOpen() {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) {
      return;
    }

    const visualViewport = window.visualViewport;

    const onResize = () => {
      const heightDelta = window.innerHeight - visualViewport.height;
      setKeyboardOpen(heightDelta > 140);
    };

    onResize();
    visualViewport.addEventListener("resize", onResize);
    visualViewport.addEventListener("scroll", onResize);

    return () => {
      visualViewport.removeEventListener("resize", onResize);
      visualViewport.removeEventListener("scroll", onResize);
    };
  }, []);

  return keyboardOpen;
}
