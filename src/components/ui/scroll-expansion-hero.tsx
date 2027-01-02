"use client";

import {
  useEffect,
  useRef,
  useState,
  ReactNode,
  TouchEvent,
  WheelEvent,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollExpandContent } from "@/components/ui/scroll-expansion-content";

// Remembers, for this browser tab, that the video has finished expanding.
const EXPANDED_KEY = "hero-media-expanded";

// A finger travels far more pixels than a mouse wheel: it takes about 250 px of
// swiping to expand the video, and 165 px to close it.
const TOUCH_EXPAND = 0.004;
const TOUCH_COLLAPSE = 0.006;

// Momentum that continues a swipe after the finger lifts. The braking is close
// to iOS: speed halves every thirteen frames, so a glide lasts about half a
// second.
const MOMENTUM_FRICTION = 0.95;
const MOMENTUM_MIN_START = 0.15; // px/ms: anything below is a slow drag
const MOMENTUM_MIN_STOP = 0.02;
const FRAME_MS = 16;

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  mediaSrcMobile?: string;
  posterSrc?: string;
  posterSrcMobile?: string;
  bgImageSrc: string;
  mediaAlt?: string;
  bgAlt?: string;
  title?: string;
  subtitle?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = "video",
  mediaSrc,
  mediaSrcMobile,
  posterSrc,
  posterSrcMobile,
  bgImageSrc,
  mediaAlt,
  bgAlt,
  title,
  subtitle,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Only the event handlers read these values, never the display. As refs
  // instead of state, the six listeners attach once; as state, they were removed
  // and added back dozens of times per second during a swipe.
  const progressRef = useRef<number>(0);
  const expandedRef = useRef<boolean>(false);
  const touchStartRef = useRef<number>(0);
  // True once we have blocked a swipe. The browser never takes scrolling back in
  // the middle of a gesture, so we scroll ourselves until the finger lifts.
  const touchClaimedRef = useRef<boolean>(false);
  // Finger speed in pixels per millisecond, and the last position used to compute
  // it. The browser adds no momentum to a gesture we blocked, so we add it.
  const velocityRef = useRef<number>(0);
  const lastTouchRef = useRef<{ y: number; t: number }>({ y: 0, t: 0 });
  const momentumRef = useRef<number>(0);

  // Restart the animation if the media type changes along the way
  const [prevMediaType, setPrevMediaType] = useState(mediaType);
  if (prevMediaType !== mediaType) {
    setPrevMediaType(mediaType);
    setScrollProgress(0);
    setShowContent(false);
  }

  // Refs can't be written during render, so they are synced afterwards.
  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    expandedRef.current = false;
  }, [mediaType]);

  useEffect(() => {
    // The only place that changes "expanded", so the tab's memory always matches
    // what is on screen.
    const setExpanded = (value: boolean) => {
      expandedRef.current = value;
      if (value) sessionStorage.setItem(EXPANDED_KEY, "1");
      else sessionStorage.removeItem(EXPANDED_KEY);
    };

    const advanceProgress = (delta: number) => {
      const newProgress = Math.min(Math.max(progressRef.current + delta, 0), 1);
      progressRef.current = newProgress;
      setScrollProgress(newProgress);

      if (newProgress >= 1) {
        setExpanded(true);
        setShowContent(true);
      } else if (newProgress < 0.75) {
        setShowContent(false);
      }
    };

    const stopMomentum = () => {
      if (momentumRef.current) {
        cancelAnimationFrame(momentumRef.current);
        momentumRef.current = 0;
      }
    };

    // Continues the gesture after the finger lifts, braking on every frame. The
    // glide expands the video first, then scrolls the page: a quick flick does
    // both in one motion.
    const startMomentum = (initialVelocity: number) => {
      let velocity = initialVelocity;

      const step = () => {
        velocity *= MOMENTUM_FRICTION;
        if (Math.abs(velocity) < MOMENTUM_MIN_STOP) {
          momentumRef.current = 0;
          return;
        }

        const distance = velocity * FRAME_MS;

        if (expandedRef.current) {
          const before = window.scrollY;
          window.scrollBy({ top: distance, behavior: "instant" });
          // Top or bottom of the page reached: nothing left to push.
          if (window.scrollY === before) {
            momentumRef.current = 0;
            return;
          }
        } else {
          advanceProgress(
            distance * (distance < 0 ? TOUCH_COLLAPSE : TOUCH_EXPAND)
          );
        }

        momentumRef.current = requestAnimationFrame(step);
      };

      momentumRef.current = requestAnimationFrame(step);
    };

    const handleWheel = (e: WheelEvent) => {
      stopMomentum();
      if (expandedRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        setExpanded(false);
        e.preventDefault();
      } else if (!expandedRef.current) {
        e.preventDefault();
        advanceProgress(e.deltaY * 0.0035);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      // Touching the screen stops a glide, like everywhere else.
      stopMomentum();
      touchStartRef.current = e.touches[0].clientY;
      touchClaimedRef.current = false;
      velocityRef.current = 0;
      lastTouchRef.current = { y: e.touches[0].clientY, t: e.timeStamp };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartRef.current) return;

      const touchY = e.touches[0].clientY;
      const deltaY = touchStartRef.current - touchY;

      // Smoothed so one jerk doesn't distort it, but weighted toward the last
      // moments: the end of a swipe decides its momentum. After 100 ms without
      // movement, the finger had stopped.
      const elapsed = e.timeStamp - lastTouchRef.current.t;
      if (elapsed > 0 && elapsed < 100) {
        const instant = (lastTouchRef.current.y - touchY) / elapsed;
        velocityRef.current = velocityRef.current * 0.3 + instant * 0.7;
      } else if (elapsed >= 100) {
        velocityRef.current = 0;
      }
      lastTouchRef.current = { y: touchY, t: e.timeStamp };

      if (expandedRef.current && deltaY < -20 && window.scrollY <= 5) {
        setExpanded(false);
        e.preventDefault();
        return;
      }

      if (!expandedRef.current) {
        e.preventDefault();
        touchClaimedRef.current = true;
        advanceProgress(deltaY * (deltaY < 0 ? TOUCH_COLLAPSE : TOUCH_EXPAND));
        touchStartRef.current = touchY;
        return;
      }

      // The video just finished expanding but the finger is still down: turn the
      // rest of the swipe into page scrolling, or a second swipe would be needed.
      if (touchClaimedRef.current) {
        e.preventDefault();
        window.scrollBy({ top: deltaY, behavior: "instant" });
        touchStartRef.current = touchY;
      }
    };

    const handleTouchEnd = (): void => {
      const claimed = touchClaimedRef.current;
      const velocity = velocityRef.current;

      touchStartRef.current = 0;
      touchClaimedRef.current = false;
      velocityRef.current = 0;

      // Only for gestures we blocked: the browser already adds its own momentum
      // to the others.
      if (claimed && Math.abs(velocity) >= MOMENTUM_MIN_START) {
        startMomentum(velocity);
      }
    };

    const handleScroll = (): void => {
      if (!expandedRef.current) {
        // "instant" overrides the smooth scrolling set for the whole site
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    // Without this, the scroll lock would also block the keyboard (arrows, space)
    // and the rest of the page would be out of reach.
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
          target.isContentEditable)
      ) {
        return;
      }

      const deltas: Record<string, number> = {
        ArrowDown: 0.15,
        PageDown: 0.3,
        " ": e.shiftKey ? -0.3 : 0.3,
        ArrowUp: -0.15,
        PageUp: -0.3,
      };
      const delta = deltas[e.key];
      if (delta === undefined) return;

      stopMomentum();

      if (expandedRef.current) {
        if (delta < 0 && window.scrollY <= 5) {
          setExpanded(false);
          e.preventDefault();
        }
        return;
      }

      e.preventDefault();
      advanceProgress(delta);
    };

    window.addEventListener("wheel", handleWheel as unknown as EventListener, {
      passive: false,
    });
    window.addEventListener("scroll", handleScroll as EventListener);
    window.addEventListener(
      "touchstart",
      handleTouchStart as unknown as EventListener,
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      handleTouchMove as unknown as EventListener,
      { passive: false }
    );
    window.addEventListener("touchend", handleTouchEnd as EventListener);
    window.addEventListener("keydown", handleKeyDown as EventListener);

    return () => {
      stopMomentum();
      window.removeEventListener(
        "wheel",
        handleWheel as unknown as EventListener
      );
      window.removeEventListener("scroll", handleScroll as EventListener);
      window.removeEventListener(
        "touchstart",
        handleTouchStart as unknown as EventListener
      );
      window.removeEventListener(
        "touchmove",
        handleTouchMove as unknown as EventListener
      );
      window.removeEventListener("touchend", handleTouchEnd as EventListener);
      window.removeEventListener("keydown", handleKeyDown as EventListener);
    };
  }, []);

  // On reload, a visitor below the top had necessarily finished the animation, so
  // it is restored as finished and they stay where the browser put them. At the
  // top, "not started" and "half expanded" look the same: starting over is fine.
  useEffect(() => {
    // The browser must restore the position: that is how we know whether the
    // animation had finished.
    history.scrollRestoration = "auto";

    const wasExpanded = sessionStorage.getItem(EXPANDED_KEY) === "1";

    if (!wasExpanded || window.scrollY === 0) {
      sessionStorage.removeItem(EXPANDED_KEY);
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    // Refs first: they unlock scrolling right away, otherwise the first scroll
    // event would send us back to the top before the display updates.
    progressRef.current = 1;
    expandedRef.current = true;

    const frame = requestAnimationFrame(() => {
      setScrollProgress(1);
      setShowContent(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const checkIfMobile = (): void => {
      setIsMobileState(window.innerWidth < 768);
      setMounted(true);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const mediaWidth =
    (isMobileState ? 300 : 700) + scrollProgress * (isMobileState ? 650 : 850);
  const mediaHeight =
    (isMobileState ? 400 : 580) + scrollProgress * (isMobileState ? 200 : 220);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  // On mobile, use the vertical video and its poster when provided.
  const activeMediaSrc =
    isMobileState && mediaSrcMobile ? mediaSrcMobile : mediaSrc;
  const activePosterSrc =
    isMobileState && posterSrcMobile ? posterSrcMobile : posterSrc;

  // The title splits into two lines that slide apart. A "\n" in the title sets
  // the split; otherwise it is first word / rest.
  const [titleStart = "", titleEnd = ""] = title
    ? title.includes("\n")
      ? title.split("\n")
      : [title.split(" ")[0], title.split(" ").slice(1).join(" ")]
    : [];

  return (
    <div
      ref={sectionRef}
      // clip, not hidden: overflow-x:hidden forces overflow-y to "auto", which
      // turned this block into a second scroll container.
      className="transition-colors duration-700 ease-in-out overflow-x-clip"
    >
      <section className="relative flex flex-col items-center justify-start min-h-[calc(100dvh-4rem-76px-var(--demo-line,0px))] md:min-h-[calc(100dvh-72px-var(--demo-line,0px))]">
        <div className="relative w-full flex flex-col items-center min-h-[calc(100dvh-4rem-76px-var(--demo-line,0px))] md:min-h-[calc(100dvh-72px-var(--demo-line,0px))]">
          <motion.div
            className="absolute inset-x-0 top-0 z-0 h-[calc(100dvh-4rem-76px-var(--demo-line,0px))] md:h-[calc(100dvh-72px-var(--demo-line,0px))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <Image
              src={bgImageSrc}
              alt={bgAlt ?? ""}
              width={1920}
              height={1080}
              className="h-full w-full object-cover object-[center_30%]"
              preload
            />
            <div className="absolute inset-0 bg-ink/30" />
          </motion.div>

          <div className="container mx-auto flex flex-col items-center justify-start relative z-10">
            <div className="flex flex-col items-center justify-center w-full relative h-[calc(100dvh-4rem-76px-var(--demo-line,0px))] md:h-[calc(100dvh-72px-var(--demo-line,0px))]">
              <div
                className="absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-none rounded-2xl w-[300px] h-[calc(400px-var(--demo-line,0px))] md:w-[700px] md:h-[calc(580px-var(--demo-line,0px))]"
                style={{
                  width: scrollProgress === 0 ? undefined : `${mediaWidth}px`,
                  height:
                    scrollProgress === 0
                      ? undefined
                      : `calc(${mediaHeight}px - var(--demo-line, 0px))`,
                  maxWidth: "95vw",
                  maxHeight: "calc(80vh - var(--demo-line, 0px))",
                  boxShadow: "0px 0px 50px rgba(42, 26, 38, 0.3)",
                  backgroundColor: "#000",
                }}
              >
                {mediaType === "video" ? (
                  mediaSrc.includes("youtube.com") ? (
                    <div className="relative w-full h-full pointer-events-none">
                      <iframe
                        width="100%"
                        height="100%"
                        src={
                          mediaSrc.includes("embed")
                            ? mediaSrc +
                              (mediaSrc.includes("?") ? "&" : "?") +
                              "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                            : mediaSrc.replace("watch?v=", "embed/") +
                              "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=" +
                              mediaSrc.split("v=")[1]
                        }
                        className="w-full h-full rounded-2xl"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <div
                        className="absolute inset-0 z-10"
                        style={{ pointerEvents: "none" }}
                      ></div>

                      <motion.div
                        className="absolute inset-0 bg-ink/30 rounded-2xl"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full pointer-events-none">
                      <video
                        key={mounted ? activeMediaSrc : "loading"}
                        src={mounted ? activeMediaSrc : undefined}
                        poster={mounted ? activePosterSrc : undefined}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover rounded-2xl"
                        controls={false}
                        disablePictureInPicture
                        disableRemotePlayback
                      />
                      <div
                        className="absolute inset-0 z-10"
                        style={{ pointerEvents: "none" }}
                      ></div>

                      <motion.div
                        className="absolute inset-0 bg-ink/30 rounded-2xl"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  )
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={mediaSrc}
                      alt={mediaAlt ?? title ?? ""}
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover rounded-2xl"
                      preload
                    />

                    <motion.div
                      className="absolute inset-0 bg-ink/50 rounded-2xl"
                      initial={{ opacity: 0.6 }}
                      animate={{ opacity: 0.6 - scrollProgress * 0.45 }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                )}

                <div className="flex flex-col items-center text-center relative z-10 mt-4 transition-none">
                  {subtitle && (
                    <p
                      className="text-lg font-medium text-paper/90 md:text-xl"
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {subtitle}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-paper/70"
                      style={{ transform: `translateX(${textTranslateX}vw)` }}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`flex items-center justify-center text-center gap-4 w-full px-5 relative z-10 transition-none flex-col md:px-8 ${
                  textBlend ? "mix-blend-difference" : "mix-blend-normal"
                }`}
              >
                {title && (
                  <h1 className="flex flex-col items-center gap-2 text-4xl font-bold leading-[1.05] text-paper drop-shadow-[0_2px_12px_rgba(42,26,38,0.45)] transition-none md:gap-4 md:text-5xl lg:text-[60px]">
                    <motion.span
                      className="block max-w-full text-balance transition-none"
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {titleStart}
                    </motion.span>
                    <motion.span
                      className="block max-w-full text-balance text-center transition-none"
                      style={{ transform: `translateX(${textTranslateX}vw)` }}
                    >
                      {titleEnd}
                    </motion.span>
                  </h1>
                )}
              </div>
            </div>

            <ScrollExpandContent show={showContent}>
              {children}
            </ScrollExpandContent>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
