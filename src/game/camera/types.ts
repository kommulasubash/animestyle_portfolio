export interface CameraConfig {
  fov: number;
  near: number;
  far: number;
  offset: [number, number, number];
  lookAtOffset: [number, number, number];
  smoothTime: number;
}
