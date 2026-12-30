/**
 * Story configuration for the AirPods Pro 3 scroll-driven canvas sequence.
 *
 * Visually verified against /public/images/hero/vmr-output-jpg-frames:
 * - Frame 001 (index 0):   Fully assembled AirPods Pro 3 earbud on pure black.
 * - Frame 030 (index 29):  Early disassembly (silicone ear tip separating).
 * - Frame 060 (index 59):  Mid-exploded view (mesh, shell, driver, circuitry).
 * - Frame 090 (index 89):  Wide exploded architectural view.
 * - Frame 120 (index 119): Peak exploded engineering composition.
 *
 * Scroll progression runs a complete cinematic arc:
 * Assembled (0-14%) -> Slow Disassembly (14-56%) -> Peak Exploded Hold (56-68%)
 * -> Smooth Reassembly (68-90%) -> Final Assembled Reveal (90-100%).
 */

export const FRAME_COUNT = 120;
export const FRAME_WIDTH = 1920;
export const FRAME_HEIGHT = 1080;
export const LAST_FRAME = FRAME_COUNT - 1;

export function frameSrc(index: number): string {
  const n = String(index + 1).padStart(3, "0");
  return `/images/hero/vmr-output-jpg-frames/ezgif-frame-${n}.jpg`;
}

const DISASSEMBLE_START = 0.14;
const DISASSEMBLE_END = 0.56;
const REASSEMBLE_START = 0.68;
const REASSEMBLE_END = 0.9;

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

const smooth = (t: number) => t * t * (3 - 2 * t);

const segment = (p: number, a: number, b: number) =>
  smooth(clamp((p - a) / (b - a)));

/**
 * Maps scroll progress (0..1) to a fractional frame index (0..119).
 * Advances from assembled -> exploded -> reassembled; scrolling up reverses smoothly.
 */
export function frameForProgress(p: number, reducedMotion: boolean): number {
  if (reducedMotion) {
    if (p < 0.18 || p >= 0.85) return 0;
    if (p < 0.4) return 45;
    if (p < 0.68) return LAST_FRAME;
    return 45;
  }

  if (p <= DISASSEMBLE_START) return 0;
  if (p <= DISASSEMBLE_END) {
    return segment(p, DISASSEMBLE_START, DISASSEMBLE_END) * LAST_FRAME;
  }
  if (p <= REASSEMBLE_START) return LAST_FRAME;
  if (p <= REASSEMBLE_END) {
    return (1 - segment(p, REASSEMBLE_START, REASSEMBLE_END)) * LAST_FRAME;
  }
  return 0;
}

export type ChapterId =
  | "overview"
  | "engineering"
  | "technology"
  | "experience"
  | "reveal";

export type ChapterAlign = "center" | "left" | "right";

export type Chapter = {
  id: ChapterId;
  eyebrow?: string;
  title: string;
  body: string;
  align: ChapterAlign;
  /** [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] in progress units. */
  range: [number, number, number, number];
  /** Anchor position (0..1) along the scroll track for navigation links. */
  anchorProgress: number;
  heading: "h1" | "h2";
};

export const CHAPTERS: Chapter[] = [
  {
    id: "overview",
    eyebrow: "AirPods Pro 3",
    title: "Sound, without limits.",
    body: "An extraordinary listening experience, designed around you.",
    align: "center",
    range: [-1, -1, 0.11, 0.16],
    anchorProgress: 0,
    heading: "h1",
  },
  {
    id: "engineering",
    title: "Every detail. Engineered.",
    body: "Precision, thoughtful design, and carefully considered components come together in an extraordinary compact form.",
    align: "left",
    range: [0.16, 0.22, 0.35, 0.41],
    anchorProgress: 0.28,
    heading: "h2",
  },
  {
    id: "technology",
    title: "Technology you can feel.",
    body: "Advanced audio engineering meets an exceptionally compact design, bringing together performance, comfort, and intelligent listening.",
    align: "right",
    range: [0.41, 0.47, 0.6, 0.66],
    anchorProgress: 0.53,
    heading: "h2",
  },
  {
    id: "experience",
    title: "Immerse yourself in every detail.",
    body: "From the quietest moments to the details within your favourite music, experience sound designed to bring you closer.",
    align: "left",
    range: [0.66, 0.71, 0.8, 0.85],
    anchorProgress: 0.75,
    heading: "h2",
  },
  {
    id: "reveal",
    eyebrow: "AirPods Pro 3",
    title: "Hear what matters.",
    body: "AirPods Pro 3. Designed for an extraordinary listening experience.",
    align: "center",
    range: [0.85, 0.9, 2, 2],
    anchorProgress: 0.93,
    heading: "h2",
  },
];

/** Opacity (0..1) and signed travel (-1..1) for a chapter at progress p. */
export function chapterState(
  p: number,
  [inA, inB, outA, outB]: Chapter["range"],
): { opacity: number; travel: number } {
  if (p < inA || p > outB) return { opacity: 0, travel: p < inA ? 1 : -1 };
  if (p < inB) {
    const t = smooth(clamp((p - inA) / (inB - inA)));
    return { opacity: t, travel: 1 - t };
  }
  if (p > outA) {
    const t = smooth(clamp((p - outA) / (outB - outA)));
    return { opacity: 1 - t, travel: -t };
  }
  return { opacity: 1, travel: 0 };
}
