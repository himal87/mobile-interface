import { CONSTANTS, type FighterState, type SkeletonPose, type Vec2 } from './types';

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec(a: Vec2, b: Vec2, t: number): Vec2 {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function lerpPose(a: SkeletonPose, b: SkeletonPose, t: number): SkeletonPose {
  const k = Math.max(0, Math.min(1, t));
  return {
    hip: lerpVec(a.hip, b.hip, k),
    chest: lerpVec(a.chest, b.chest, k),
    neck: lerpVec(a.neck, b.neck, k),
    head: lerpVec(a.head, b.head, k),
    fShoulder: lerpVec(a.fShoulder, b.fShoulder, k),
    fElbow: lerpVec(a.fElbow, b.fElbow, k),
    fHand: lerpVec(a.fHand, b.fHand, k),
    bShoulder: lerpVec(a.bShoulder, b.bShoulder, k),
    bElbow: lerpVec(a.bElbow, b.bElbow, k),
    bHand: lerpVec(a.bHand, b.bHand, k),
    fKnee: lerpVec(a.fKnee, b.fKnee, k),
    fFoot: lerpVec(a.fFoot, b.fFoot, k),
    bKnee: lerpVec(a.bKnee, b.bKnee, k),
    bFoot: lerpVec(a.bFoot, b.bFoot, k),
    spinY: lerp(a.spinY ?? 0, b.spinY ?? 0, k),
    bodyAngle: lerp(a.bodyAngle ?? 0, b.bodyAngle ?? 0, k),
  };
}

interface Keyframe {
  t: number; // 0..1
  pose: SkeletonPose;
}

function sampleKeyframes(frames: Keyframe[], t: number, ease = true): SkeletonPose {
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 0; i < frames.length - 1; i++) {
    const cur = frames[i];
    const next = frames[i + 1];
    if (clamped >= cur.t && clamped <= next.t) {
      const span = Math.max(0.0001, next.t - cur.t);
      const raw = (clamped - cur.t) / span;
      return lerpPose(cur.pose, next.pose, ease ? smoothstep(raw) : raw);
    }
  }
  return frames[frames.length - 1].pose;
}

/**
 * Classic athletic stick-figure proportions (feet at y = 0, head center near y = -118).
 * Facing RIGHT (+X).
 */
const STANCE: SkeletonPose = {
  hip: { x: 0, y: -58 },
  chest: { x: 3, y: -82 },
  neck: { x: 5, y: -102 },
  head: { x: 6, y: -119 },
  fShoulder: { x: 7, y: -98 },
  fElbow: { x: 22, y: -82 },
  fHand: { x: 35, y: -97 },
  bShoulder: { x: 1, y: -98 },
  bElbow: { x: -11, y: -81 },
  bHand: { x: 14, y: -92 },
  fKnee: { x: 15, y: -29 },
  fFoot: { x: 19, y: 0 },
  bKnee: { x: -14, y: -29 },
  bFoot: { x: -20, y: 0 },
};

const QUICK_PUNCH_FRAMES: Keyframe[] = [
  { t: 0.0, pose: STANCE },
  // Anticipation: slight shoulder pull back
  {
    t: 0.24,
    pose: {
      hip: { x: -2, y: -57 },
      chest: { x: 0, y: -81 },
      neck: { x: 2, y: -101 },
      head: { x: 3, y: -118 },
      fShoulder: { x: 4, y: -97 },
      fElbow: { x: 8, y: -83 },
      fHand: { x: 20, y: -96 },
      bShoulder: { x: -2, y: -97 },
      bElbow: { x: -15, y: -82 },
      bHand: { x: 9, y: -94 },
      fKnee: { x: 16, y: -29 },
      fFoot: { x: 20, y: 0 },
      bKnee: { x: -14, y: -29 },
      bFoot: { x: -21, y: 0 },
    },
  },
  // Full snap jab extension
  {
    t: 0.44,
    pose: {
      hip: { x: 6, y: -56 },
      chest: { x: 12, y: -80 },
      neck: { x: 16, y: -99 },
      head: { x: 17, y: -116 },
      fShoulder: { x: 20, y: -96 },
      fElbow: { x: 45, y: -96 },
      fHand: { x: 72, y: -97 },
      bShoulder: { x: 9, y: -96 },
      bElbow: { x: -6, y: -82 },
      bHand: { x: 14, y: -92 },
      fKnee: { x: 22, y: -28 },
      fFoot: { x: 26, y: 0 },
      bKnee: { x: -11, y: -28 },
      bFoot: { x: -20, y: 0 },
    },
  },
  { t: 0.65, pose: {
      hip: { x: 5, y: -56 },
      chest: { x: 10, y: -80 },
      neck: { x: 13, y: -99 },
      head: { x: 14, y: -116 },
      fShoulder: { x: 17, y: -96 },
      fElbow: { x: 40, y: -95 },
      fHand: { x: 64, y: -96 },
      bShoulder: { x: 7, y: -96 },
      bElbow: { x: -7, y: -82 },
      bHand: { x: 14, y: -92 },
      fKnee: { x: 20, y: -28 },
      fFoot: { x: 24, y: 0 },
      bKnee: { x: -12, y: -28 },
      bFoot: { x: -20, y: 0 },
    }
  },
  { t: 1.0, pose: STANCE },
];

const HEAVY_PUNCH_FRAMES: Keyframe[] = [
  { t: 0.0, pose: STANCE },
  // Deep coil wind-up: torso twists back, rear fist cocked far back
  {
    t: 0.30,
    pose: {
      hip: { x: -8, y: -52 },
      chest: { x: -12, y: -76 },
      neck: { x: -13, y: -95 },
      head: { x: -12, y: -112 },
      fShoulder: { x: -6, y: -92 },
      fElbow: { x: 12, y: -84 },
      fHand: { x: 26, y: -94 },
      bShoulder: { x: -18, y: -92 },
      bElbow: { x: -37, y: -82 },
      bHand: { x: -46, y: -94 },
      fKnee: { x: 10, y: -26 },
      fFoot: { x: 17, y: 0 },
      bKnee: { x: -20, y: -26 },
      bFoot: { x: -29, y: 0 },
    },
  },
  // Explosive lunging cross / haymaker
  {
    t: 0.48,
    pose: {
      hip: { x: 14, y: -52 },
      chest: { x: 26, y: -74 },
      neck: { x: 33, y: -92 },
      head: { x: 35, y: -108 },
      fShoulder: { x: 25, y: -90 },
      fElbow: { x: 8, y: -76 },
      fHand: { x: 14, y: -90 },
      bShoulder: { x: 36, y: -91 },
      bElbow: { x: 64, y: -93 },
      bHand: { x: 92, y: -95 },
      fKnee: { x: 33, y: -27 },
      fFoot: { x: 36, y: 0 },
      bKnee: { x: -6, y: -25 },
      bFoot: { x: -24, y: 0 },
    },
  },
  // Follow-through hold
  {
    t: 0.68,
    pose: {
      hip: { x: 12, y: -53 },
      chest: { x: 23, y: -75 },
      neck: { x: 29, y: -94 },
      head: { x: 31, y: -110 },
      fShoulder: { x: 22, y: -91 },
      fElbow: { x: 8, y: -77 },
      fHand: { x: 16, y: -91 },
      bShoulder: { x: 32, y: -92 },
      bElbow: { x: 58, y: -90 },
      bHand: { x: 82, y: -88 },
      fKnee: { x: 30, y: -27 },
      fFoot: { x: 34, y: 0 },
      bKnee: { x: -8, y: -26 },
      bFoot: { x: -23, y: 0 },
    },
  },
  { t: 1.0, pose: STANCE },
];

const NORMAL_KICK_FRAMES: Keyframe[] = [
  { t: 0.0, pose: STANCE },
  // Chamber knee up
  {
    t: 0.26,
    pose: {
      hip: { x: -4, y: -59 },
      chest: { x: -9, y: -82 },
      neck: { x: -12, y: -101 },
      head: { x: -12, y: -118 },
      fShoulder: { x: -9, y: -98 },
      fElbow: { x: 6, y: -82 },
      fHand: { x: 19, y: -96 },
      bShoulder: { x: -14, y: -98 },
      bElbow: { x: -26, y: -82 },
      bHand: { x: -14, y: -92 },
      fKnee: { x: 22, y: -54 },
      fFoot: { x: 10, y: -26 },
      bKnee: { x: -9, y: -29 },
      bFoot: { x: -11, y: 0 },
    },
  },
  // Crisp snapping mid-high kick extension
  {
    t: 0.48,
    pose: {
      hip: { x: -2, y: -58 },
      chest: { x: -15, y: -80 },
      neck: { x: -22, y: -98 },
      head: { x: -24, y: -115 },
      fShoulder: { x: -18, y: -95 },
      fElbow: { x: -4, y: -79 },
      fHand: { x: 12, y: -90 },
      bShoulder: { x: -25, y: -95 },
      bElbow: { x: -39, y: -82 },
      bHand: { x: -35, y: -96 },
      fKnee: { x: 35, y: -64 },
      fFoot: { x: 74, y: -74 },
      bKnee: { x: -9, y: -29 },
      bFoot: { x: -11, y: 0 },
    },
  },
  // Chamber retract
  {
    t: 0.74,
    pose: {
      hip: { x: -3, y: -58 },
      chest: { x: -8, y: -81 },
      neck: { x: -10, y: -100 },
      head: { x: -10, y: -117 },
      fShoulder: { x: -7, y: -97 },
      fElbow: { x: 8, y: -82 },
      fHand: { x: 22, y: -95 },
      bShoulder: { x: -12, y: -97 },
      bElbow: { x: -24, y: -82 },
      bHand: { x: -10, y: -92 },
      fKnee: { x: 20, y: -48 },
      fFoot: { x: 14, y: -18 },
      bKnee: { x: -10, y: -29 },
      bFoot: { x: -13, y: 0 },
    },
  },
  { t: 1.0, pose: STANCE },
];

const HEAVY_KICK_FRAMES: Keyframe[] = [
  { t: 0.0, pose: STANCE },
  // Deep hip coil & lean back
  {
    t: 0.30,
    pose: {
      hip: { x: -10, y: -53 },
      chest: { x: -22, y: -74 },
      neck: { x: -29, y: -91 },
      head: { x: -32, y: -108 },
      fShoulder: { x: -24, y: -88 },
      fElbow: { x: -10, y: -74 },
      fHand: { x: 6, y: -86 },
      bShoulder: { x: -32, y: -88 },
      bElbow: { x: -46, y: -75 },
      bHand: { x: -50, y: -90 },
      fKnee: { x: 4, y: -26 },
      fFoot: { x: 5, y: 0 },
      bKnee: { x: -18, y: -46 },
      bFoot: { x: -32, y: -26 },
    },
  },
  // Powerful high thrust / roundhouse power kick
  {
    t: 0.50,
    pose: {
      hip: { x: 4, y: -58 },
      chest: { x: -18, y: -77 },
      neck: { x: -30, y: -93 },
      head: { x: -35, y: -108 },
      fShoulder: { x: -25, y: -90 },
      fElbow: { x: -14, y: -72 },
      fHand: { x: 2, y: -80 },
      bShoulder: { x: -34, y: -90 },
      bElbow: { x: -50, y: -78 },
      bHand: { x: -58, y: -93 },
      fKnee: { x: -4, y: -29 },
      fFoot: { x: -6, y: 0 },
      bKnee: { x: 44, y: -76 },
      bFoot: { x: 88, y: -96 },
    },
  },
  // Hold follow-through
  {
    t: 0.68,
    pose: {
      hip: { x: 2, y: -57 },
      chest: { x: -15, y: -77 },
      neck: { x: -25, y: -94 },
      head: { x: -29, y: -110 },
      fShoulder: { x: -20, y: -91 },
      fElbow: { x: -8, y: -75 },
      fHand: { x: 10, y: -84 },
      bShoulder: { x: -28, y: -91 },
      bElbow: { x: -42, y: -78 },
      bHand: { x: -46, y: -92 },
      fKnee: { x: -4, y: -29 },
      fFoot: { x: -6, y: 0 },
      bKnee: { x: 38, y: -68 },
      bFoot: { x: 72, y: -82 },
    },
  },
  { t: 1.0, pose: STANCE },
];

/**
 * 10-Stage Genuine Animated Tornado Kick:
 * 1. Prep crouch & coil (0.00 -> 0.14)
 * 2. Explosive jump lift-off (0.14 -> 0.24)
 * 3. Rising body rotation begins (0.24 -> 0.34, spinY 0 -> PI*0.65)
 * 4. Supporting leg folds tightly under body while kicking leg chambers & sweeps (0.34 -> 0.45, spinY -> PI*1.2)
 * 5-6. Full 360 rotation peak + kicking leg whips out forcefully at opponent (0.45 -> 0.56, spinY -> PI*1.75)
 * 7. Contact & sweeping arc extension (0.56 -> 0.68, spinY -> PI*2.0)
 * 8. Complete 360 rotation follow-through (0.68 -> 0.78)
 * 9. Kicking leg retracts, preparing for landing (0.78 -> 0.88)
 * 10. Natural cushioned landing squat -> stance (0.88 -> 1.00)
 */
const TORNADO_KICK_FRAMES: Keyframe[] = [
  // Stage 1: Deep athletic crouch & wind-up coil
  {
    t: 0.0,
    pose: STANCE,
  },
  {
    t: 0.13,
    pose: {
      hip: { x: -6, y: -42 },
      chest: { x: -10, y: -65 },
      neck: { x: -10, y: -84 },
      head: { x: -9, y: -101 },
      fShoulder: { x: -4, y: -81 },
      fElbow: { x: 14, y: -70 },
      fHand: { x: 24, y: -82 },
      bShoulder: { x: -16, y: -81 },
      bElbow: { x: -30, y: -68 },
      bHand: { x: -24, y: -80 },
      fKnee: { x: 22, y: -22 },
      fFoot: { x: 16, y: 0 },
      bKnee: { x: -20, y: -22 },
      bFoot: { x: -26, y: 0 },
      spinY: -0.35,
    },
  },
  // Stage 2: Launch jump off floor
  {
    t: 0.23,
    pose: {
      hip: { x: 0, y: -64 },
      chest: { x: 2, y: -88 },
      neck: { x: 4, y: -107 },
      head: { x: 5, y: -124 },
      fShoulder: { x: 9, y: -103 },
      fElbow: { x: 24, y: -98 },
      fHand: { x: 32, y: -112 },
      bShoulder: { x: -2, y: -103 },
      bElbow: { x: -18, y: -96 },
      bHand: { x: -24, y: -110 },
      fKnee: { x: 16, y: -42 },
      fFoot: { x: 6, y: -18 },
      bKnee: { x: -6, y: -34 },
      bFoot: { x: -12, y: -4 },
      spinY: Math.PI * 0.35,
    },
  },
  // Stage 3-4: Mid-air body rotating, supporting leg folded tightly, kicking knee chambered high
  {
    t: 0.36,
    pose: {
      hip: { x: 0, y: -68 },
      chest: { x: -4, y: -91 },
      neck: { x: -6, y: -109 },
      head: { x: -7, y: -125 },
      fShoulder: { x: 2, y: -105 },
      fElbow: { x: 20, y: -95 },
      fHand: { x: 16, y: -108 },
      bShoulder: { x: -14, y: -105 },
      bElbow: { x: -28, y: -94 },
      bHand: { x: -20, y: -106 },
      // Supporting (back) leg folded tightly beneath hip
      bKnee: { x: -16, y: -48 },
      bFoot: { x: -4, y: -36 },
      // Kicking (front) leg chambered high ready to whip
      fKnee: { x: 26, y: -66 },
      fFoot: { x: 12, y: -46 },
      spinY: Math.PI * 1.05,
    },
  },
  // Stage 5-6: Peak 360 rotation — kicking leg whips out forcefully at full extension!
  {
    t: 0.52,
    pose: {
      hip: { x: 6, y: -68 },
      chest: { x: -14, y: -88 },
      neck: { x: -26, y: -103 },
      head: { x: -32, y: -118 },
      fShoulder: { x: -20, y: -100 },
      fElbow: { x: -6, y: -84 },
      fHand: { x: 10, y: -94 },
      bShoulder: { x: -32, y: -100 },
      bElbow: { x: -48, y: -88 },
      bHand: { x: -56, y: -102 },
      // Supporting leg tucked tightly in the air
      bKnee: { x: -14, y: -46 },
      bFoot: { x: -22, y: -26 },
      // Kicking leg fully extended at maximum reach!
      fKnee: { x: 48, y: -76 },
      fFoot: { x: 96, y: -88 },
      spinY: Math.PI * 1.72,
    },
  },
  // Stage 7: Impact sweep follow-through completing 360 degrees
  {
    t: 0.68,
    pose: {
      hip: { x: 4, y: -66 },
      chest: { x: -10, y: -87 },
      neck: { x: -18, y: -104 },
      head: { x: -22, y: -120 },
      fShoulder: { x: -12, y: -100 },
      fElbow: { x: 6, y: -86 },
      fHand: { x: 20, y: -96 },
      bShoulder: { x: -22, y: -100 },
      bElbow: { x: -36, y: -86 },
      bHand: { x: -30, y: -98 },
      bKnee: { x: -14, y: -42 },
      bFoot: { x: -18, y: -18 },
      fKnee: { x: 42, y: -66 },
      fFoot: { x: 82, y: -68 },
      spinY: Math.PI * 2.0,
    },
  },
  // Stage 8-9: Kicking leg retracts, preparing for descent
  {
    t: 0.82,
    pose: {
      hip: { x: 2, y: -60 },
      chest: { x: 2, y: -84 },
      neck: { x: 3, y: -103 },
      head: { x: 4, y: -120 },
      fShoulder: { x: 8, y: -99 },
      fElbow: { x: 22, y: -84 },
      fHand: { x: 32, y: -98 },
      bShoulder: { x: -2, y: -99 },
      bElbow: { x: -16, y: -84 },
      bHand: { x: 6, y: -94 },
      fKnee: { x: 18, y: -36 },
      fFoot: { x: 20, y: -8 },
      bKnee: { x: -14, y: -32 },
      bFoot: { x: -18, y: -4 },
      spinY: Math.PI * 2.0,
    },
  },
  // Stage 10a: Cushioned landing squat
  {
    t: 0.91,
    pose: {
      hip: { x: 2, y: -46 },
      chest: { x: 6, y: -70 },
      neck: { x: 8, y: -89 },
      head: { x: 9, y: -106 },
      fShoulder: { x: 11, y: -85 },
      fElbow: { x: 25, y: -72 },
      fHand: { x: 36, y: -86 },
      bShoulder: { x: 3, y: -85 },
      bElbow: { x: -11, y: -72 },
      bHand: { x: 14, y: -82 },
      fKnee: { x: 22, y: -22 },
      fFoot: { x: 22, y: 0 },
      bKnee: { x: -16, y: -22 },
      bFoot: { x: -22, y: 0 },
      spinY: Math.PI * 2.0,
    },
  },
  // Stage 10b: Recover to fighting stance
  {
    t: 1.0,
    pose: { ...STANCE, spinY: Math.PI * 2.0 },
  },
];

const BLOCK_POSE: SkeletonPose = {
  hip: { x: -4, y: -52 },
  chest: { x: -2, y: -75 },
  neck: { x: 0, y: -94 },
  head: { x: 1, y: -110 },
  fShoulder: { x: 3, y: -91 },
  fElbow: { x: 18, y: -88 },
  fHand: { x: 18, y: -112 },
  bShoulder: { x: -4, y: -91 },
  bElbow: { x: 12, y: -84 },
  bHand: { x: 15, y: -107 },
  fKnee: { x: 16, y: -26 },
  fFoot: { x: 20, y: 0 },
  bKnee: { x: -17, y: -26 },
  bFoot: { x: -24, y: 0 },
};

const DODGE_POSE: SkeletonPose = {
  hip: { x: -10, y: -44 },
  chest: { x: 6, y: -62 },
  neck: { x: 18, y: -75 },
  head: { x: 26, y: -88 },
  fShoulder: { x: 16, y: -73 },
  fElbow: { x: 2, y: -60 },
  fHand: { x: -16, y: -64 },
  bShoulder: { x: 12, y: -74 },
  bElbow: { x: -4, y: -64 },
  bHand: { x: -22, y: -70 },
  fKnee: { x: 20, y: -22 },
  fFoot: { x: 24, y: 0 },
  bKnee: { x: -22, y: -22 },
  bFoot: { x: -34, y: 0 },
};

const HITSTUN_POSE: SkeletonPose = {
  hip: { x: -6, y: -56 },
  chest: { x: -15, y: -78 },
  neck: { x: -22, y: -96 },
  head: { x: -29, y: -110 },
  fShoulder: { x: -18, y: -93 },
  fElbow: { x: -2, y: -82 },
  fHand: { x: 12, y: -96 },
  bShoulder: { x: -24, y: -93 },
  bElbow: { x: -40, y: -80 },
  bHand: { x: -48, y: -92 },
  fKnee: { x: 12, y: -28 },
  fFoot: { x: 18, y: 0 },
  bKnee: { x: -16, y: -28 },
  bFoot: { x: -24, y: 0 },
};

const LAND_POSE: SkeletonPose = {
  hip: { x: 0, y: -44 },
  chest: { x: 5, y: -67 },
  neck: { x: 8, y: -86 },
  head: { x: 10, y: -103 },
  fShoulder: { x: 10, y: -83 },
  fElbow: { x: 25, y: -69 },
  fHand: { x: 35, y: -84 },
  bShoulder: { x: 2, y: -83 },
  bElbow: { x: -12, y: -70 },
  bHand: { x: 10, y: -80 },
  fKnee: { x: 22, y: -21 },
  fFoot: { x: 22, y: 0 },
  bKnee: { x: -18, y: -21 },
  bFoot: { x: -22, y: 0 },
};

const KO_FLY_POSE: SkeletonPose = {
  hip: { x: 0, y: 0 },
  chest: { x: -18, y: -12 },
  neck: { x: -34, y: -20 },
  head: { x: -50, y: -26 },
  fShoulder: { x: -30, y: -18 },
  fElbow: { x: -16, y: -38 },
  fHand: { x: 4, y: -46 },
  bShoulder: { x: -32, y: -16 },
  bElbow: { x: -44, y: 8 },
  bHand: { x: -30, y: 26 },
  fKnee: { x: 24, y: -10 },
  fFoot: { x: 48, y: -4 },
  bKnee: { x: 18, y: 18 },
  bFoot: { x: 40, y: 30 },
};

const KO_GROUND_POSE: SkeletonPose = {
  hip: { x: 0, y: -10 },
  chest: { x: -22, y: -10 },
  neck: { x: -42, y: -10 },
  head: { x: -58, y: -14 },
  fShoulder: { x: -38, y: -10 },
  fElbow: { x: -24, y: -16 },
  fHand: { x: -8, y: -8 },
  bShoulder: { x: -40, y: -10 },
  bElbow: { x: -56, y: -6 },
  bHand: { x: -72, y: -8 },
  fKnee: { x: 26, y: -14 },
  fFoot: { x: 52, y: -7 },
  bKnee: { x: 22, y: -8 },
  bFoot: { x: 46, y: -6 },
};

const VICTORY_POSE: SkeletonPose = {
  hip: { x: 0, y: -60 },
  chest: { x: 1, y: -84 },
  neck: { x: 2, y: -104 },
  head: { x: 2, y: -122 },
  fShoulder: { x: 7, y: -100 },
  fElbow: { x: 24, y: -118 },
  fHand: { x: 30, y: -142 },
  bShoulder: { x: -5, y: -100 },
  bElbow: { x: -22, y: -116 },
  bHand: { x: -28, y: -140 },
  fKnee: { x: 14, y: -30 },
  fFoot: { x: 18, y: 0 },
  bKnee: { x: -14, y: -30 },
  bFoot: { x: -18, y: 0 },
};

/**
 * Compute target pose for a fighter's current state and progress.
 */
export function computeTargetPose(
  state: FighterState,
  stateTime: number,
  stateDuration: number,
  animClock: number,
  vy: number,
  bodyAngle: number
): SkeletonPose {
  const progress = stateDuration > 0 ? Math.min(1, stateTime / stateDuration) : 0;

  switch (state) {
    case 'idle': {
      const bob = Math.sin(animClock * 5.2) * 3.0;
      const sway = Math.cos(animClock * 2.6) * 2.2;
      return {
        ...STANCE,
        hip: { x: STANCE.hip.x + sway * 0.5, y: STANCE.hip.y + bob },
        chest: { x: STANCE.chest.x + sway * 0.7, y: STANCE.chest.y + bob },
        neck: { x: STANCE.neck.x + sway, y: STANCE.neck.y + bob },
        head: { x: STANCE.head.x + sway, y: STANCE.head.y + bob },
        fShoulder: { x: STANCE.fShoulder.x + sway, y: STANCE.fShoulder.y + bob },
        fElbow: { x: STANCE.fElbow.x + sway, y: STANCE.fElbow.y + bob * 1.2 },
        fHand: { x: STANCE.fHand.x + sway * 1.2, y: STANCE.fHand.y + bob * 1.3 },
        bShoulder: { x: STANCE.bShoulder.x + sway, y: STANCE.bShoulder.y + bob },
        bElbow: { x: STANCE.bElbow.x + sway, y: STANCE.bElbow.y + bob * 1.2 },
        bHand: { x: STANCE.bHand.x + sway * 1.2, y: STANCE.bHand.y + bob * 1.3 },
        fKnee: { x: STANCE.fKnee.x + sway * 0.3, y: STANCE.fKnee.y + bob * 0.4 },
        bKnee: { x: STANCE.bKnee.x + sway * 0.3, y: STANCE.bKnee.y + bob * 0.4 },
      };
    }

    case 'walk':
    case 'run': {
      const isRun = state === 'run';
      const freq = isRun ? 13.5 : 10.5;
      const phase = animClock * freq;
      const stride = isRun ? 28 : 22;
      const lift = isRun ? 16 : 11;
      const lean = isRun ? 12 : 6;
      const bounce = Math.abs(Math.sin(phase)) * (isRun ? 6 : 3.5);

      const fPhase = Math.sin(phase);
      const bPhase = Math.sin(phase + Math.PI);
      const fLift = Math.max(0, Math.cos(phase)) * lift;
      const bLift = Math.max(0, Math.cos(phase + Math.PI)) * lift;

      return {
        hip: { x: 0, y: -57 - bounce },
        chest: { x: lean * 0.6, y: -81 - bounce },
        neck: { x: lean, y: -100 - bounce },
        head: { x: lean + 2, y: -117 - bounce },
        fShoulder: { x: lean + 3, y: -96 - bounce },
        fElbow: { x: lean + 8 + bPhase * 14, y: -79 - bounce },
        fHand: { x: lean + 22 + bPhase * 20, y: -92 - bounce + bPhase * 5 },
        bShoulder: { x: lean - 3, y: -96 - bounce },
        bElbow: { x: lean - 4 + fPhase * 14, y: -79 - bounce },
        bHand: { x: lean + 10 + fPhase * 20, y: -90 - bounce + fPhase * 5 },
        fKnee: { x: fPhase * stride * 0.7 + 8, y: -29 - fLift * 0.9 - bounce * 0.4 },
        fFoot: { x: fPhase * stride, y: -fLift },
        bKnee: { x: bPhase * stride * 0.7 + 8, y: -29 - bLift * 0.9 - bounce * 0.4 },
        bFoot: { x: bPhase * stride, y: -bLift },
      };
    }

    case 'jump': {
      // Smoothly shift from rising tuck to falling reach based on vertical velocity
      const riseT = Math.max(0, Math.min(1, (-vy + 250) / 900));
      const rising: SkeletonPose = {
        hip: { x: 0, y: -62 },
        chest: { x: 4, y: -86 },
        neck: { x: 7, y: -105 },
        head: { x: 8, y: -122 },
        fShoulder: { x: 10, y: -101 },
        fElbow: { x: 25, y: -92 },
        fHand: { x: 34, y: -110 },
        bShoulder: { x: 2, y: -101 },
        bElbow: { x: -14, y: -90 },
        bHand: { x: -18, y: -106 },
        fKnee: { x: 24, y: -44 },
        fFoot: { x: 12, y: -22 },
        bKnee: { x: -12, y: -38 },
        bFoot: { x: -20, y: -14 },
      };
      const falling: SkeletonPose = {
        hip: { x: 0, y: -58 },
        chest: { x: 4, y: -82 },
        neck: { x: 6, y: -101 },
        head: { x: 7, y: -118 },
        fShoulder: { x: 9, y: -97 },
        fElbow: { x: 26, y: -102 },
        fHand: { x: 36, y: -116 },
        bShoulder: { x: 1, y: -97 },
        bElbow: { x: -16, y: -100 },
        bHand: { x: -24, y: -114 },
        fKnee: { x: 16, y: -32 },
        fFoot: { x: 20, y: -4 },
        bKnee: { x: -14, y: -30 },
        bFoot: { x: -18, y: -2 },
      };
      return lerpPose(falling, rising, riseT);
    }

    case 'land':
      return lerpPose(LAND_POSE, STANCE, smoothstep(progress));

    case 'quickPunch':
      return sampleKeyframes(QUICK_PUNCH_FRAMES, progress);

    case 'heavyPunch':
      return sampleKeyframes(HEAVY_PUNCH_FRAMES, progress);

    case 'normalKick':
      return sampleKeyframes(NORMAL_KICK_FRAMES, progress);

    case 'heavyKick':
      return sampleKeyframes(HEAVY_KICK_FRAMES, progress);

    case 'tornadoKick':
      return sampleKeyframes(TORNADO_KICK_FRAMES, progress, true);

    case 'dodge':
      return DODGE_POSE;

    case 'block':
      return BLOCK_POSE;

    case 'hitstun':
      return HITSTUN_POSE;

    case 'koNormal':
      return lerpPose(HITSTUN_POSE, KO_GROUND_POSE, smoothstep(progress));

    case 'koCinematicFly':
    case 'koCinematicFall':
      return { ...KO_FLY_POSE, bodyAngle };

    case 'koGround':
      return KO_GROUND_POSE;

    case 'victory': {
      const pump = Math.sin(animClock * 6.5) * 4;
      return {
        ...VICTORY_POSE,
        fHand: { x: VICTORY_POSE.fHand.x, y: VICTORY_POSE.fHand.y + pump },
        bHand: { x: VICTORY_POSE.bHand.x, y: VICTORY_POSE.bHand.y - pump },
      };
    }
  }
}

/**
 * Transform a local skeleton joint to world coordinates, applying facing, spinY foreshortening,
 * and optional bodyAngle (used during physics KO tumbling).
 */
export function transformJoint(
  joint: Vec2,
  x: number,
  y: number,
  facing: 1 | -1,
  spinY = 0,
  bodyAngle = 0
): Vec2 {
  const cosSpin = Math.cos(spinY);
  // Subtle 3D foreshortening of X during 360-degree Tornado Kick spin while keeping limb legible
  const spunX = joint.x * (Math.abs(cosSpin) < 0.25 ? (cosSpin >= 0 ? 0.25 : -0.25) : cosSpin);
  const lx = spunX * facing;
  const ly = joint.y;

  if (bodyAngle !== 0) {
    // Rotate around torso/hip pivot (~y = -58) when tumbling through the air
    const pivotY = -58;
    const rx = lx;
    const ry = ly - pivotY;
    const c = Math.cos(bodyAngle);
    const s = Math.sin(bodyAngle);
    return {
      x: x + rx * c - ry * s,
      y: y + pivotY + rx * s + ry * c,
    };
  }

  return { x: x + lx, y: y + ly };
}

export function getWorldJoint(
  pose: SkeletonPose,
  limb: 'fHand' | 'bHand' | 'fFoot' | 'bFoot' | 'head' | 'chest' | 'hip',
  x: number,
  y: number,
  facing: 1 | -1
): Vec2 {
  return transformJoint(pose[limb], x, y, facing, pose.spinY ?? 0, pose.bodyAngle ?? 0);
}

/**
 * Renders the classic, simple, solid stick-figure fighter with:
 * - Completely round solid head
 * - Thick, solid, smoothly connected rounded limbs and joints
 * - Subtle depth darkening on back limbs so motion reads effortlessly
 * - Zero armor, zero mechanical parts, zero facial features
 */
export function drawStickman(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  pose: SkeletonPose,
  primaryColor: string,
  backLimbColor: string,
  alpha = 1,
  hitFlash = 0,
  isBlocking = false
): void {
  const spinY = pose.spinY ?? 0;
  const bodyAngle = pose.bodyAngle ?? 0;
  const p = (v: Vec2) => transformJoint(v, x, y, facing, spinY, bodyAngle);

  const hip = p(pose.hip);
  const chest = p(pose.chest);
  const neck = p(pose.neck);
  const head = p(pose.head);
  const fShoulder = p(pose.fShoulder);
  const fElbow = p(pose.fElbow);
  const fHand = p(pose.fHand);
  const bShoulder = p(pose.bShoulder);
  const bElbow = p(pose.bElbow);
  const bHand = p(pose.bHand);
  const fKnee = p(pose.fKnee);
  const fFoot = p(pose.fFoot);
  const bKnee = p(pose.bKnee);
  const bFoot = p(pose.bFoot);

  const mainCol = hitFlash > 0 ? '#ffffff' : primaryColor;
  const backCol = hitFlash > 0 ? '#f0f0f0' : backLimbColor;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Determine depth order based on spinY so limbs cross over naturally during 360° Tornado Kick
  const frontIsNear = Math.cos(spinY) >= 0;

  const drawLimb = (a: Vec2, b: Vec2, c: Vec2, color: string, width: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(c.x, c.y);
    ctx.stroke();
  };

  // 1. Far limbs (drawn behind torso)
  if (frontIsNear) {
    drawLimb(hip, bKnee, bFoot, backCol, CONSTANTS.LIMB_WIDTH);
    drawLimb(bShoulder, bElbow, bHand, backCol, CONSTANTS.LIMB_WIDTH * 0.94);
  } else {
    drawLimb(hip, fKnee, fFoot, backCol, CONSTANTS.LIMB_WIDTH);
    drawLimb(fShoulder, fElbow, fHand, backCol, CONSTANTS.LIMB_WIDTH * 0.94);
  }

  // 2. Smoothly connected solid torso (hip -> chest -> neck)
  ctx.strokeStyle = mainCol;
  ctx.lineWidth = CONSTANTS.TORSO_WIDTH;
  ctx.beginPath();
  ctx.moveTo(hip.x, hip.y);
  ctx.quadraticCurveTo(chest.x, chest.y, neck.x, neck.y);
  ctx.stroke();

  // 3. Completely round solid head
  ctx.fillStyle = mainCol;
  ctx.beginPath();
  ctx.arc(head.x, head.y, CONSTANTS.HEAD_RADIUS, 0, Math.PI * 2);
  ctx.fill();

  // 4. Near limbs (drawn in front of torso)
  if (frontIsNear) {
    drawLimb(hip, fKnee, fFoot, mainCol, CONSTANTS.LIMB_WIDTH);
    drawLimb(fShoulder, fElbow, fHand, mainCol, CONSTANTS.LIMB_WIDTH * 0.94);
  } else {
    drawLimb(hip, bKnee, bFoot, mainCol, CONSTANTS.LIMB_WIDTH);
    drawLimb(bShoulder, bElbow, bHand, mainCol, CONSTANTS.LIMB_WIDTH * 0.94);
  }

  // Subtle defensive guard arc when actively blocking
  if (isBlocking && alpha > 0.8) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    const arcX = neck.x + facing * 24;
    const arcY = neck.y + 8;
    const startA = facing === 1 ? -0.95 : Math.PI - 0.95;
    const endA = facing === 1 ? 0.95 : Math.PI + 0.95;
    ctx.arc(arcX, arcY, 34, startA, endA);
    ctx.stroke();
  }

  ctx.restore();
}
