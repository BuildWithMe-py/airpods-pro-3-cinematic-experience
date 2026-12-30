import { frameSrc } from "./story";

export type FrameStatus = "idle" | "loading" | "ready" | "failed";

/**
 * Loads frames progressively (coarse-to-fine) with bounded concurrency so the
 * sequence becomes scrubbable quickly and never floods the network or memory.
 * A frame is only marked "ready" after it has successfully loaded and decoded.
 */
export class FrameStore {
  private readonly images: (HTMLImageElement | null)[];
  private readonly statuses: FrameStatus[];
  private readonly requested = new Set<number>();
  private readonly highPriority = new Set<number>();
  private queue: number[] = [];
  private active = 0;
  private destroyed = false;
  loaded = 0;
  failed = 0;

  constructor(
    count: number,
    private readonly concurrency: number,
    private readonly onSettle: (index: number, ok: boolean) => void,
  ) {
    this.images = new Array<HTMLImageElement | null>(count).fill(null);
    this.statuses = new Array<FrameStatus>(count).fill("idle");
  }

  get(index: number): HTMLImageElement | null {
    return this.images[index] ?? null;
  }

  statusOf(index: number): FrameStatus {
    return this.statuses[index] ?? "idle";
  }

  has(index: number): boolean {
    return this.statuses[index] === "ready";
  }

  isSettled(index: number): boolean {
    const state = this.statuses[index];
    return state === "ready" || state === "failed";
  }

  get requestedCount(): number {
    return this.requested.size;
  }

  get settledCount(): number {
    return this.loaded + this.failed;
  }

  enqueue(indices: number[], priorityCount = 0): void {
    let prioritized = 0;
    for (const i of indices) {
      if (this.requested.has(i)) continue;
      this.requested.add(i);
      this.statuses[i] = "loading";
      if (prioritized < priorityCount) {
        this.highPriority.add(i);
        prioritized++;
      }
      this.queue.push(i);
    }
    this.pump();
  }

  /** Nearest loaded frame at or below `from` (or -1). */
  below(from: number): number {
    for (let i = Math.min(from, this.images.length - 1); i >= 0; i--) {
      if (this.images[i]) return i;
    }
    return -1;
  }

  /** Nearest loaded frame at or above `from` (or -1). */
  above(from: number): number {
    for (let i = Math.max(from, 0); i < this.images.length; i++) {
      if (this.images[i]) return i;
    }
    return -1;
  }

  destroy(): void {
    this.destroyed = true;
    this.queue = [];
  }

  private pump(): void {
    while (!this.destroyed && this.active < this.concurrency && this.queue.length) {
      const index = this.queue.shift()!;
      this.active++;
      this.fetch(index);
    }
  }

  private fetch(index: number): void {
    const img = new Image();
    img.decoding = "async";
    if (this.highPriority.has(index) && "fetchPriority" in img) {
      img.fetchPriority = "high";
    }

    let settled = false;
    const isImageUsable = () =>
      img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;

    const settle = (ok: boolean) => {
      if (settled) return;
      settled = true;
      this.active--;
      if (this.destroyed) return;
      if (ok && isImageUsable()) {
        this.images[index] = img;
        this.statuses[index] = "ready";
        this.loaded++;
        this.onSettle(index, true);
      } else {
        this.statuses[index] = "failed";
        this.failed++;
        this.onSettle(index, false);
      }
      this.pump();
    };

    img.src = frameSrc(index);

    // decode() resolves once the image is loaded *and* decoded, so drawing it
    // later never stalls the main thread. It rejects on network/decode errors.
    if (typeof img.decode === "function") {
      img.decode().then(
        () => settle(true),
        () => settle(isImageUsable()),
      );
    } else if (img.complete) {
      settle(isImageUsable());
    } else {
      img.addEventListener("load", () => settle(true), { once: true });
      img.addEventListener("error", () => settle(false), { once: true });
    }
  }
}

/** Orders indices so evenly spaced key frames load first, then gaps fill in. */
export function refinementOrder(indices: number[]): number[] {
  const out: number[] = [];
  const seen = new Set<number>();
  const push = (i: number | undefined) => {
    if (i === undefined || seen.has(i)) return;
    seen.add(i);
    out.push(i);
  };
  push(indices[0]);
  push(indices[indices.length - 1]);
  for (let step = 32; step >= 1; step /= 2) {
    for (let k = 0; k < indices.length; k += step) push(indices[k]);
  }
  return out;
}
