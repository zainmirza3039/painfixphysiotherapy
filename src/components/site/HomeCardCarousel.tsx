import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, type ReactNode } from "react";

type HomeCardCarouselProps = {
  children: ReactNode;
  label: string;
  pauseLabel: string;
  className?: string;
  direction?: "ltr" | "rtl";
};

const AUTOPLAY_INTERVAL_MS = 6500;

export function HomeCardCarousel({
  children,
  label,
  pauseLabel,
  className = "",
  direction = "ltr",
}: HomeCardCarouselProps) {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    direction,
    dragThreshold: 4,
    loop: true,
    skipSnaps: false,
    slidesToScroll: 1,
  });
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.15,
    });

    observer.observe(emblaApi.rootNode());

    return () => observer.disconnect();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const handlePointerDown = () => setIsDragging(true);
    const handlePointerUp = () => setIsDragging(false);

    emblaApi.on("pointerDown", handlePointerDown);
    emblaApi.on("pointerUp", handlePointerUp);

    return () => {
      emblaApi.off("pointerDown", handlePointerDown);
      emblaApi.off("pointerUp", handlePointerUp);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isPaused || isDragging || !isInView || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [emblaApi, isDragging, isInView, isPaused, prefersReducedMotion]);

  return (
    <div
      className={`painfix-card-slider ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="painfix-card-slider__viewport" dir={direction} ref={viewportRef}>
        <div className="painfix-card-slider__container">{children}</div>
      </div>
      <div className="painfix-card-slider__controls">
        <div className="painfix-card-slider__navigation">
          <button
            type="button"
            className="painfix-card-slider__arrow"
            aria-label={`Show previous ${pauseLabel}`}
            onClick={() => emblaApi?.scrollPrev()}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="painfix-card-slider__arrow"
            aria-label={`Show next ${pauseLabel}`}
            onClick={() => emblaApi?.scrollNext()}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <button
          type="button"
          className="painfix-card-slider__toggle"
          aria-label={
            prefersReducedMotion
              ? "Automatic carousel movement disabled by reduced motion preference"
              : isPaused
                ? `Play automatic ${pauseLabel} carousel`
                : `Pause automatic ${pauseLabel} carousel`
          }
          aria-pressed={isPaused || prefersReducedMotion}
          disabled={prefersReducedMotion}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused || prefersReducedMotion ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{prefersReducedMotion ? "Motion off" : isPaused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </div>
  );
}
