export interface SceneParticle {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

// Hand-authored, not randomized — a scattering of soft motes with varied
// position/size/timing so the drift reads as organic rather than a synced
// pattern (see .animate-scene-particle / @keyframes scene-particle-drift in
// globals.css). Kept few and faint on purpose: "soft particles," not a
// weather effect. Shared by the homepage hero and each destination's
// cinematic scene (components/tours/CinematicScene.tsx) so both draw from
// the same authored set rather than duplicating magic numbers.
export const SCENE_PARTICLES: SceneParticle[] = [
  { left: "12%", top: "70%", size: 4, duration: 18, delay: 0, driftX: 14, opacity: 0.35 },
  { left: "78%", top: "60%", size: 3, duration: 22, delay: 3, driftX: -10, opacity: 0.3 },
  { left: "35%", top: "80%", size: 5, duration: 20, delay: 6, driftX: 18, opacity: 0.4 },
  { left: "60%", top: "75%", size: 3, duration: 16, delay: 2, driftX: -14, opacity: 0.32 },
  { left: "20%", top: "55%", size: 4, duration: 24, delay: 9, driftX: 10, opacity: 0.28 },
  { left: "85%", top: "40%", size: 3, duration: 19, delay: 5, driftX: -16, opacity: 0.3 },
  { left: "50%", top: "85%", size: 4, duration: 21, delay: 8, driftX: 12, opacity: 0.35 },
];
