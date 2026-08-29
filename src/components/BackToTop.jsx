import { useEffect, useState } from "react";
import { ChevronUpIcon } from "./Icons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 560);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`
      fixed
      bottom-6
      right-5
      z-40
      inline-flex
      h-11
      w-11
      items-center
      justify-center
      rounded-full
      border
      border-slate-200
      bg-white/95
      text-navy-900
      shadow-lg
      backdrop-blur
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:border-brand-300
      hover:text-brand-600
      focus-visible:outline
      focus-visible:outline-2
      focus-visible:outline-offset-2
      focus-visible:outline-brand-500
      sm:bottom-8
      sm:right-8
      ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}
      `}
    >
      <ChevronUpIcon className="h-5 w-5" />
    </a>
  );
}
