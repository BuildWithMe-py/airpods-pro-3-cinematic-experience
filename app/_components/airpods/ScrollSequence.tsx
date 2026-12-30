"use client";

import { useEffect, useRef, useState } from "react";
import { FrameStore, refinementOrder } from "./frameStore";
import {
  CHAPTERS,
  FRAME_COUNT,
  FRAME_HEIGHT,
  FRAME_WIDTH,
  LAST_FRAME,
  chapterState,
  clamp,
  frameForProgress,
} from "./story";

/** Max frame distance across which adjacent loaded frames are cross-blended. */
const MAX_BLEND_GAP = 4;
/** Easing time constant (ms) for the rendered frame to catch up with scroll. */
const CATCH_UP_MS = 90;
/** Vertical travel (px) for chapter text transitions. */
const TEXT_TRAVEL = 20;
/**
 * Minimum decoded frames required before revealing the hero in full-motion mode
 * so initial scrubbing has evenly distributed keyframes ready immediately.
 */
const INITIAL_READY_FRAMES = 8;
/** Minimum decoded frames required in reduced-motion mode ([0, 45, LAST_FRAME]). */
const REDUCED_READY_FRAMES = 3;
/** Safety timeout (ms) to prevent stalling indefinitely on hung network sockets. */
const HERO_FALLBACK_TIMEOUT_MS = 10_000;

type HeroStageState = "loading" | "ready" | "fallback";

type Rect = { x: number; y: number; w: number; h: number };

/**
 * Product image rectangle in CSS pixels. "Contain" semantics with a constant
 * scale per viewport, framing the product in the upper-center focal zone so
 * bottom-left editorial typography stays cleanly separated across all 120 frames.
 */
function productRect(w: number, h: number): Rect {
  const landscape = w >= h;
  const short = landscape && h <= 520;
  const wide = landscape && !short && w >= 768;
  if (short) {
    const scale = Math.min((w * 0.54) / FRAME_WIDTH, (h * 0.72) / FRAME_HEIGHT);
    const dw = FRAME_WIDTH * scale;
    const dh = FRAME_HEIGHT * scale;
    return { x: w - dw - w * 0.03, y: h * 0.52 - dh / 2, w: dw, h: dh };
  }
  const heightShare = wide ? 0.6 : 0.46;
  const centerY = wide ? 0.39 : 0.34;
  const scale = Math.min((w * 0.94) / FRAME_WIDTH, (h * heightShare) / FRAME_HEIGHT);
  const dw = FRAME_WIDTH * scale;
  const dh = FRAME_HEIGHT * scale;
  return { x: (w - dw) / 2, y: h * centerY - dh / 2, w: dw, h: dh };
}

export default function ScrollSequence() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [stageState, setStageState] = useState<HeroStageState>("loading");

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;

    // Lighter memory footprint on small or low-memory devices: every other frame.
    const nav = navigator as Navigator & { deviceMemory?: number };
    const constrained =
      window.matchMedia("(max-width: 767px)").matches ||
      (nav.deviceMemory !== undefined && nav.deviceMemory <= 4);
    const stride = constrained ? 2 : 1;
    const allIndices: number[] = [];
    for (let i = 0; i < FRAME_COUNT; i += stride) allIndices.push(i);
    if (allIndices[allIndices.length - 1] !== LAST_FRAME) allIndices.push(LAST_FRAME);

    let rafId = 0;
    let scrollIdleTimer = 0;
    let fallbackTimer = 0;
    let lastTime = 0;
    let current = -1;
    let lastDrawn = -1;
    let lastProgress = -1;
    let dirty = true;
    let revealed = false;
    let currentStageState: HeroStageState = "loading";
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let rect: Rect = { x: 0, y: 0, w: 0, h: 0 };

    const store = new FrameStore(FRAME_COUNT, constrained ? 4 : 6, () => {
      dirty = true;
      updateLoader();
      checkHeroReadiness();
      schedule();
    });

    const getInitialTarget = () => {
      const requested = store.requestedCount;
      const desired = reduced ? REDUCED_READY_FRAMES : INITIAL_READY_FRAMES;
      return requested > 0 ? Math.min(desired, requested) : desired;
    };

    const loadFrames = () => {
      if (reduced) {
        store.enqueue([0, 45, LAST_FRAME], REDUCED_READY_FRAMES);
      } else {
        store.enqueue(refinementOrder(allIndices), INITIAL_READY_FRAMES);
      }
    };

    function revealHero(nextState: "ready" | "fallback") {
      if (revealed) {
        if (nextState === "ready" && currentStageState === "fallback") {
          currentStageState = "ready";
          setStageState("ready");
        }
        return;
      }

      revealed = true;
      window.clearTimeout(fallbackTimer);

      // Paint the current frame and sync chapter state before fading out the skeleton
      // so there is never a blank canvas flash on reveal.
      const p = readProgress();
      const target = frameForProgress(p, reduced);
      current = target;
      updateChapters(p);
      lastProgress = p;
      if (nextState === "ready" && draw(current)) {
        dirty = false;
        lastDrawn = current;
      }

      currentStageState = nextState;
      setStageState(nextState);
    }

    function checkHeroReadiness() {
      if (revealed) {
        if (currentStageState === "fallback" && store.loaded > 0) {
          const p = readProgress();
          const target = frameForProgress(p, reduced);
          current = target;
          if (draw(current)) {
            dirty = false;
            lastDrawn = current;
          }
          revealHero("ready");
        }
        return;
      }

      // Always wait for frame 0 (first hero frame) to either decode or fail.
      if (!store.isSettled(0)) return;

      const target = getInitialTarget();
      const total = store.requestedCount;

      if (store.loaded >= target) {
        revealHero("ready");
        return;
      }

      // Partial failures: once the initial batch has settled and at least one
      // frame is decoded, reveal without stalling the user.
      if (store.failed > 0 && store.settledCount >= target && store.loaded > 0) {
        revealHero("ready");
        return;
      }

      // Total failure or all frames settled: exit loading state gracefully.
      if (
        (total > 0 && store.settledCount >= total) ||
        (store.loaded === 0 && store.failed >= target)
      ) {
        revealHero(store.loaded > 0 ? "ready" : "fallback");
      }
    }

    function updateLoader() {
      const el = loaderRef.current;
      const total = store.requestedCount || 1;
      const settled = store.settledCount;
      const done = settled >= total;
      if (el) {
        el.style.transform = `scaleX(${settled / total})`;
        el.style.opacity = done ? "0" : "1";
      }
    }

    function resize() {
      const bounds = stage!.getBoundingClientRect();
      cssW = Math.max(1, Math.round(bounds.width));
      cssH = Math.max(1, Math.round(bounds.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssH * dpr);
      if (canvas!.width !== pw || canvas!.height !== ph) {
        canvas!.width = pw;
        canvas!.height = ph;
      }
      rect = productRect(cssW, cssH);
      dirty = true;
      schedule();
    }

    function readProgress() {
      const scrollable = track!.offsetHeight - stage!.offsetHeight;
      if (scrollable <= 0) return 0;
      return clamp(-track!.getBoundingClientRect().top / scrollable);
    }

    function edgeGradient(x0: number, y0: number, x1: number, y1: number) {
      const g = ctx!.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      return g;
    }

    function draw(frame: number): boolean {
      const c = ctx!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.globalAlpha = 1;
      c.fillStyle = "#000000";
      c.fillRect(0, 0, cssW, cssH);

      // Bracket the fractional frame between the nearest loaded frames.
      const lo = store.below(Math.floor(frame));
      const hi = store.above(Math.ceil(frame));
      let a = lo;
      let b = -1;
      let t = 0;
      if (lo === -1) {
        a = hi;
      } else if (hi !== -1 && hi !== lo) {
        if (hi - lo <= MAX_BLEND_GAP) {
          b = hi;
          t = (frame - lo) / (hi - lo);
        } else if (hi - frame < frame - lo) {
          a = hi;
        }
      }
      const imgA = a === -1 ? null : store.get(a);
      if (!imgA) return false;

      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = "high";
      c.drawImage(imgA, rect.x, rect.y, rect.w, rect.h);
      const imgB = b === -1 ? null : store.get(b);
      if (imgB && t > 0.01) {
        c.globalAlpha = t;
        c.drawImage(imgB, rect.x, rect.y, rect.w, rect.h);
        c.globalAlpha = 1;
      }

      // Feather frame edges into pure black so the studio frame is seamless.
      const fx = rect.w * 0.07;
      const fy = rect.h * 0.1;
      const right = rect.x + rect.w;
      const bottom = rect.y + rect.h;
      c.fillStyle = edgeGradient(rect.x, 0, rect.x + fx, 0);
      c.fillRect(rect.x - 1, rect.y - 1, fx + 1, rect.h + 2);
      c.fillStyle = edgeGradient(right, 0, right - fx, 0);
      c.fillRect(right - fx, rect.y - 1, fx + 1, rect.h + 2);
      c.fillStyle = edgeGradient(0, rect.y, 0, rect.y + fy);
      c.fillRect(rect.x - 1, rect.y - 1, rect.w + 2, fy + 1);
      c.fillStyle = edgeGradient(0, bottom, 0, bottom - fy);
      c.fillRect(rect.x - 1, bottom - fy, rect.w + 2, fy + 1);

      // Softly blend the empty bottom-right studio corner into pure black.
      const cx = rect.x + rect.w * 0.915;
      const cy = rect.y + rect.h * 0.85;
      const cr = Math.max(rect.w * 0.08, rect.h * 0.14);
      const cornerGrad = c.createRadialGradient(cx, cy, cr * 0.35, cx, cy, cr);
      cornerGrad.addColorStop(0, "rgba(0,0,0,1)");
      cornerGrad.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = cornerGrad;
      c.fillRect(cx - cr, cy - cr, cr * 2, cr * 2);
      return true;
    }

    function updateChapters(p: number) {
      CHAPTERS.forEach((chapter, i) => {
        const el = chapterRefs.current[i];
        if (!el) return;
        const { opacity, travel } = chapterState(p, chapter.range);
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = opacity <= 0.001 ? "hidden" : "visible";
        el.style.transform = reduced
          ? "none"
          : `translate3d(0, ${(travel * TEXT_TRAVEL).toFixed(2)}px, 0)`;
      });
    }

    function tick(now: number) {
      rafId = 0;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;

      const p = readProgress();
      const target = frameForProgress(p, reduced);
      if (current < 0 || reduced) {
        current = target;
      } else {
        current += (target - current) * (1 - Math.exp(-dt / CATCH_UP_MS));
        if (Math.abs(target - current) < 0.02) current = target;
      }

      if (dirty || Math.abs(current - lastDrawn) > 0.001) {
        if (draw(current)) dirty = false;
        lastDrawn = current;
      }
      if (p !== lastProgress) {
        updateChapters(p);
        lastProgress = p;
      }

      if (current !== target) schedule();
      else lastTime = 0;
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    const onScroll = () => {
      if (!reduced) {
        if (stage.dataset.scrolling !== "true") {
          stage.dataset.scrolling = "true";
        }
        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = window.setTimeout(() => {
          delete stage.dataset.scrolling;
        }, 220);
      }
      schedule();
    };

    const onReducedChange = () => {
      reduced = reducedQuery.matches;
      if (reduced) {
        window.clearTimeout(scrollIdleTimer);
        delete stage.dataset.scrolling;
      } else {
        loadFrames();
      }
      lastProgress = -1;
      dirty = true;
      schedule();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    reducedQuery.addEventListener("change", onReducedChange);

    fallbackTimer = window.setTimeout(() => {
      if (!revealed) {
        revealHero(store.loaded > 0 ? "ready" : "fallback");
      }
    }, HERO_FALLBACK_TIMEOUT_MS);

    resize();
    loadFrames();
    updateLoader();
    checkHeroReadiness();

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(scrollIdleTimer);
      window.clearTimeout(fallbackTimer);
      delete stage.dataset.scrolling;
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      reducedQuery.removeEventListener("change", onReducedChange);
      store.destroy();
    };
  }, []);

  return (
    <section
      ref={trackRef}
      id="overview"
      aria-label="AirPods Pro 3 Interactive Product Showcase"
      className="scroll-track relative bg-black"
    >
      {/* Scroll anchors targeting each storytelling chapter inside the sticky sequence */}
      {CHAPTERS.filter((c) => c.id !== "overview").map((chapter) => (
        <div
          key={chapter.id}
          id={chapter.id}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 h-px w-px chapter-anchor--${chapter.id}`}
        />
      ))}

      <div
        ref={stageRef}
        className="hero-stage sticky top-0 h-svh w-full overflow-hidden bg-black"
        data-hero-state={stageState}
        aria-busy={stageState === "loading"}
      >
        <span className="sr-only" role="status" aria-live="polite">
          {stageState === "loading" ? "Loading AirPods Pro 3 showcase" : ""}
        </span>

        {/* Minimal neutral-grey skeleton shown until critical hero frames are decoded */}
        <div className="hero-skeleton" aria-hidden="true">
          <div className="hero-skeleton-nav">
            <div className="mx-auto flex h-full w-full max-w-[1280px] items-center px-6 md:px-12">
              <span className="skeleton-block hero-skeleton-nav-brand" />
            </div>
          </div>

          <div className="hero-skeleton-media">
            <div className="skeleton-block hero-skeleton-frame" />
          </div>

          <div className="chapter chapter--visible">
            <div className="chapter-inner">
              <div className="chapter-head hero-skeleton-copy">
                <span className="skeleton-block hero-skeleton-eyebrow" />
                <span className="skeleton-block hero-skeleton-title-1" />
                <span className="skeleton-block hero-skeleton-title-2" />
                <span className="skeleton-block hero-skeleton-body-1" />
                <span className="skeleton-block hero-skeleton-body-2" />
              </div>

              <div className="chapter-foot">
                <span className="skeleton-block hero-skeleton-cue" />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-media-layer">
          <div className="hero-product-float">
            <div className="hero-product-tilt">
              <canvas
                ref={canvasRef}
                className="absolute inset-0 block h-full w-full"
                role="img"
                aria-label="AirPods Pro 3 transitioning from a fully assembled earbud into an exploded view of its internal engineering and smoothly reassembling."
              />
            </div>
          </div>
        </div>

        <div
          ref={loaderRef}
          className="absolute inset-x-0 top-12 z-20 h-px origin-left scale-x-0 bg-white/30 transition-opacity duration-700"
          aria-hidden="true"
        />

        <div className="hero-chapters-layer">
          {CHAPTERS.map((chapter, i) => {
            const Heading = chapter.heading;
            const initial = chapterState(0, chapter.range).opacity;
            const isOverview = chapter.id === "overview";
            const alignClass =
              chapter.align === "left"
                ? " chapter--left"
                : chapter.align === "right"
                  ? " chapter--right"
                  : "";

            return (
              <div
                key={chapter.id}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
                className={`chapter${alignClass}${initial > 0 ? " chapter--visible" : " chapter--hidden"}`}
              >
                <div className="chapter-inner">
                  <header className="chapter-head">
                    {chapter.eyebrow ? (
                      <p className="section-label">{chapter.eyebrow}</p>
                    ) : null}
                    <Heading className="display-title chapter-title">
                      {chapter.title}
                    </Heading>
                    <p className="chapter-subtitle">{chapter.body}</p>
                  </header>

                  {isOverview ? (
                    <div className="chapter-foot">
                      <span className="scroll-cue" aria-hidden="true">
                        <span className="scroll-cue-line" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
