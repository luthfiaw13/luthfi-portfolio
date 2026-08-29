import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export default function InfiniteCarousel({
  children,
  className = "",
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  fadeClassName = "from-white",
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  const onSelect = useCallback((api) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect(emblaApi);

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect(emblaApi);
    });

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const showControls = scrollSnaps.length > 1;

  return (
    <div className={`relative ${className}`}>
      {/* viewport */}
      <div
        className="overflow-hidden focus:outline-none"
        ref={emblaRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={prevLabel.replace("Previous ", "")}
        onKeyDown={handleKeyDown}
      >
        {/* track */}
        <div className="flex -ml-4 py-2 sm:py-3">{children}</div>
      </div>

      {/* edge fades — hint that more content is scrollable */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r sm:w-12 ${fadeClassName} to-transparent`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l sm:w-12 ${fadeClassName} to-transparent`}
        aria-hidden="true"
      />

      {showControls && (
        <>
          {/* prev button */}
          <button
            type="button"
            onClick={scrollPrev}
            aria-label={prevLabel}
            className="
              group/nav
              absolute
              left-0
              top-1/2
              z-20
              -translate-y-1/2
              -translate-x-1/2
              sm:-translate-x-1/3
              inline-flex
              h-9
              w-9
              sm:h-11
              sm:w-11
              items-center
              justify-center
              rounded-full
              border
              border-slate-200
              bg-white/95
              text-navy-900
              shadow-md
              backdrop-blur
              transition
              duration-200
              hover:-translate-x-[calc(50%+2px)]
              hover:border-brand-300
              hover:text-brand-600
              hover:shadow-lg
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-brand-500
              active:scale-95
            "
          >
            <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover/nav:-translate-x-0.5" />
          </button>

          {/* next button */}
          <button
            type="button"
            onClick={scrollNext}
            aria-label={nextLabel}
            className="
              group/nav
              absolute
              right-0
              top-1/2
              z-20
              -translate-y-1/2
              translate-x-1/2
              sm:translate-x-1/3
              inline-flex
              h-9
              w-9
              sm:h-11
              sm:w-11
              items-center
              justify-center
              rounded-full
              border
              border-slate-200
              bg-white/95
              text-navy-900
              shadow-md
              backdrop-blur
              transition
              duration-200
              hover:translate-x-[calc(50%+2px)]
              hover:border-brand-300
              hover:text-brand-600
              hover:shadow-lg
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-brand-500
              active:scale-95
            "
          >
            <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover/nav:translate-x-0.5" />
          </button>

          {/* pagination dots */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === selectedIndex}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${
                  index === selectedIndex
                    ? "w-6 bg-brand-600"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
