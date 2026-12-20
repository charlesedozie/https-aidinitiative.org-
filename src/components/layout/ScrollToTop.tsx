
"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";

export function ScrollToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  // Automatically scroll to top when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  // Show button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="
        fixed bottom-6 left-6 z-[9999]
        flex h-12 w-12 items-center justify-center
        rounded-full bg-green-700 text-white
        shadow-lg transition-all duration-300
        hover:bg-green-800 hover:-translate-y-1
        focus:outline-none focus:ring-2
        focus:ring-green-500 focus:ring-offset-2 cursor-pointer
      "
    >
      <ChevronUp size={24} strokeWidth={2.5} />
    </button>
  );
}