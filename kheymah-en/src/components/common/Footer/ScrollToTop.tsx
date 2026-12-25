// components/scrollToTop.tsx
"use client";
import React, { useEffect, useState } from "react";
import { SlArrowUp } from "react-icons/sl";

const ScrollToTop: React.FC = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight / 2) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 left-4 rounded-full flex items-center justify-center bg-gray-800 text-white w-11 h-11 cursor-pointer shadow-lg hover:bg-gray-700 transition-colors duration-300 z-50"
          aria-label="Scroll to top"
        >
          <SlArrowUp />
        </button>
      )}
    </>
  );
};

export default ScrollToTop;
