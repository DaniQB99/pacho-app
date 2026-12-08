export interface TrackGeometry {
  top: number;
  height: number;
  viewport: number;
  offset?: number;
}

export declare function clamp01(value: number): number;
export declare function trackProgress(geometry: TrackGeometry): number;
export declare function stepIndex(progress: number, steps: number): number;
export declare function frameIndex(progress: number, frames: number): number;
export declare function videoTime(progress: number, duration: number): number;
export declare function stepScrollTarget(args: {
  sectionTop: number;
  height: number;
  viewport: number;
  offset?: number;
  step: number;
  steps: number;
}): number;
