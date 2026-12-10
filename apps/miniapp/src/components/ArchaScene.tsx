import { useEffect, useRef } from "react";
import type { CircleStateResponse } from "@sa/contracts";
import { ORNAMENT_CATALOG } from "../data/catalog";

type CircleSlot = CircleStateResponse["slots"][number];

interface ArchaSceneProps {
  skinSlug: string;
  friendsCount: number;
  friends: CircleSlot[];
  placedOrnaments: string[];
  zoom: number;
  snowEnabled: boolean;
  goldenBoost: boolean;
  burstKey: number;
}

interface SkinTheme {
  foliageShadow: [number, number, number];
  foliageMid: [number, number, number];
  foliageBright: [number, number, number];
  snowCap: string;
  garlandColors: string[];
  starColor: string;
  auroraA: string;
  auroraB: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
}

const SKIN_THEMES: Record<string, SkinTheme> = {
  classic: {
    foliageShadow: [10, 66, 36],
    foliageMid: [22, 128, 66],
    foliageBright: [52, 184, 96],
    snowCap: "rgba(241, 249, 255, 0.88)",
    garlandColors: ["#FDE047", "#FBBF24", "#FB7185", "#38BDF8"],
    starColor: "#FDE047",
    auroraA: "rgba(16, 185, 129, 0.16)",
    auroraB: "rgba(56, 189, 248, 0.12)",
    skyTop: "#040E21",
    skyMid: "#0C2447",
    skyHorizon: "#1C4673",
  },
  snow: {
    foliageShadow: [20, 50, 92],
    foliageMid: [54, 114, 174],
    foliageBright: [132, 192, 242],
    snowCap: "rgba(255, 255, 255, 0.96)",
    garlandColors: ["#FFFFFF", "#7DD3FC", "#A5F3FC", "#FEF08A"],
    starColor: "#E0F2FE",
    auroraA: "rgba(56, 189, 248, 0.22)",
    auroraB: "rgba(167, 139, 250, 0.16)",
    skyTop: "#051228",
    skyMid: "#0F2F5A",
    skyHorizon: "#275D92",
  },
  atlas: {
    foliageShadow: [74, 12, 32],
    foliageMid: [152, 22, 58],
    foliageBright: [224, 58, 98],
    snowCap: "rgba(255, 241, 224, 0.84)",
    garlandColors: ["#FDE047", "#22D3EE", "#FB923C", "#FFFFFF"],
    starColor: "#FBBF24",
    auroraA: "rgba(244, 63, 94, 0.18)",
    auroraB: "rgba(251, 191, 36, 0.15)",
    skyTop: "#130922",
    skyMid: "#281642",
    skyHorizon: "#4A275E",
  },
  sakura: {
    foliageShadow: [92, 20, 62],
    foliageMid: [184, 62, 128],
    foliageBright: [244, 138, 192],
    snowCap: "rgba(255, 244, 250, 0.92)",
    garlandColors: ["#FCE7F3", "#FDE68A", "#E879F9", "#FFFFFF"],
    starColor: "#FCE7F3",
    auroraA: "rgba(244, 114, 182, 0.2)",
    auroraB: "rgba(192, 132, 252, 0.15)",
    skyTop: "#110A27",
    skyMid: "#23194B",
    skyHorizon: "#433070",
  },
  samarkand: {
    foliageShadow: [6, 52, 82],
    foliageMid: [12, 118, 164],
    foliageBright: [44, 178, 220],
    snowCap: "rgba(228, 247, 255, 0.92)",
    garlandColors: ["#FACC15", "#7DD3FC", "#2DD4BF", "#FFFFFF"],
    starColor: "#FACC15",
    auroraA: "rgba(14, 165, 233, 0.22)",
    auroraB: "rgba(45, 212, 191, 0.15)",
    skyTop: "#041124",
    skyMid: "#092C4E",
    skyHorizon: "#155780",
  },
  neon: {
    foliageShadow: [15, 26, 68],
    foliageMid: [26, 116, 164],
    foliageBright: [54, 220, 240],
    snowCap: "rgba(207, 250, 254, 0.92)",
    garlandColors: ["#22D3EE", "#E879F9", "#4ADE80", "#FACC15"],
    starColor: "#22D3EE",
    auroraA: "rgba(34, 211, 238, 0.22)",
    auroraB: "rgba(232, 121, 249, 0.16)",
    skyTop: "#05071B",
    skyMid: "#121644",
    skyHorizon: "#212A6A",
  },
  gold: {
    foliageShadow: [70, 44, 8],
    foliageMid: [164, 114, 14],
    foliageBright: [240, 194, 52],
    snowCap: "rgba(255, 252, 232, 0.92)",
    garlandColors: ["#FEF08A", "#FFFFFF", "#F97316", "#FDE047"],
    starColor: "#FEF08A",
    auroraA: "rgba(250, 204, 21, 0.2)",
    auroraB: "rgba(249, 115, 22, 0.13)",
    skyTop: "#0A1020",
    skyMid: "#1B263F",
    skyHorizon: "#354463",
  },
  royal: {
    foliageShadow: [46, 16, 78],
    foliageMid: [112, 46, 174],
    foliageBright: [180, 106, 244],
    snowCap: "rgba(248, 240, 255, 0.9)",
    garlandColors: ["#FACC15", "#E879F9", "#34D399", "#FFFFFF"],
    starColor: "#FACC15",
    auroraA: "rgba(168, 85, 247, 0.2)",
    auroraB: "rgba(250, 204, 21, 0.14)",
    skyTop: "#0A071E",
    skyMid: "#1C1342",
    skyHorizon: "#37266C",
  },
};

interface PineTier {
  idx: number;
  topY: number;
  botY: number;
  scallops: number;
}

interface SnowFleck {
  x: number;
  y: number;
  z: number;
  len: number;
  tilt: number;
}

interface GarlandBulb {
  x: number;
  y: number;
  z: number;
  colorIdx: number;
  phase: number;
  isFairy: boolean;
}

interface SnowParticle {
  x: number;
  y: number;
  speed: number;
  size: number;
  drift: number;
  alpha: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const GROUND_Y = 104;
export const XOROVOD_RADIUS = 120;

// Fixed, balanced background forest framing the central snowy clearing (never drifts or blinks)
const STATIC_FAR_TREES = [
  { u: 0.03, h: 42, dy: 2 },
  { u: 0.10, h: 36, dy: 1 },
  { u: 0.17, h: 46, dy: 3 },
  { u: 0.24, h: 32, dy: 0 },
  { u: 0.31, h: 28, dy: 1 },
  { u: 0.69, h: 30, dy: 1 },
  { u: 0.76, h: 38, dy: 0 },
  { u: 0.83, h: 45, dy: 2 },
  { u: 0.90, h: 35, dy: 1 },
  { u: 0.97, h: 43, dy: 2 },
];

const STATIC_MID_TREES = [
  { u: 0.05, h: 66, dy: 11 },
  { u: 0.14, h: 56, dy: 9 },
  { u: 0.23, h: 46, dy: 7 },
  { u: 0.77, h: 47, dy: 7 },
  { u: 0.86, h: 58, dy: 9 },
  { u: 0.95, h: 68, dy: 11 },
];

const STATIC_GLINTS = Array.from({ length: 28 }, (_, i) => ({
  u: ((i * 37 + 11) % 94 + 3) / 100,
  v: ((i * 53 + 7) % 82 + 10) / 100,
  phase: i * 1.15,
  size: 1.0 + (i % 3) * 0.5,
}));

function treeConeRadius(y: number): number {
  const t = Math.max(0, Math.min(1, (y + 106) / 199));
  // Lush full-skirted storybook fir: neat crown below star flaring into wide cloud-scalloped paws near ground
  const bell = 5.2 + Math.pow(t, 1.08) * 81 + Math.sin(t * Math.PI) * 6.5;
  const tierSwell = 1 + 0.105 * Math.sin(t * 7 * Math.PI * 2 - Math.PI * 0.5);
  return bell * tierSwell;
}

// Clean, smooth 8-tier scalloped storybook spruce silhouette (matching lush reference art, 360° rotatable)
function buildEvergreen(): { tiers: PineTier[]; flecks: SnowFleck[] } {
  const tiers: PineTier[] = [];
  const totalTiers = 8;
  const startY = -102;
  const spanY = 194; // down to +92 right above the trunk snow mound

  for (let i = 0; i < totalTiers; i++) {
    const tTop = i === 0 ? 0 : (i - 0.42) / totalTiers;
    const tBot = (i + 1) / totalTiers;
    tiers.push({
      idx: i,
      topY: startY + tTop * spanY,
      botY: startY + tBot * spanY,
      scallops: 3 + Math.floor(i * 0.7),
    });
  }

  const flecks: SnowFleck[] = [];
  for (let i = 0; i < 34; i++) {
    const y = -90 + ((i + 0.5) / 34) * 172;
    const r = treeConeRadius(y) * 1.04;
    const ang = i * 2.39996;
    flecks.push({
      x: Math.cos(ang) * r,
      y,
      z: Math.sin(ang) * r,
      len: 3.1 + (i % 4) * 0.72,
      tilt: ((i % 5) - 2) * 0.15,
    });
  }

  return { tiers, flecks };
}

function buildGarland(): GarlandBulb[] {
  const bulbs: GarlandBulb[] = [];
  // Warm spiral holiday bulbs spanning the full lush skirt
  const count = 52;
  const turns = 5.6;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const y = -92 + t * 174;
    const r = treeConeRadius(y) + 6.2;
    const angle = t * turns * Math.PI * 2;
    bulbs.push({
      x: Math.cos(angle) * r,
      y,
      z: Math.sin(angle) * r,
      colorIdx: i % 4,
      phase: i * 0.42,
      isFairy: false,
    });
  }
  // Extra dense warm-gold micro fairy lights (mockup glow at Stage 3+: 10+ friends)
  for (let i = 0; i < 46; i++) {
    const t = (i + 0.5) / 46;
    const y = -90 + t * 170;
    const r = treeConeRadius(y) + 5.2;
    const angle = i * 2.39996;
    bulbs.push({
      x: Math.cos(angle) * r,
      y,
      z: Math.sin(angle) * r,
      colorIdx: 0,
      phase: i * 0.77,
      isFairy: true,
    });
  }
  return bulbs;
}

function buildSnow(count: number): SnowParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    x: ((i * 73) % 1000) / 1000,
    y: ((i * 137) % 1000) / 1000,
    speed: 0.0012 + (i % 5) * 0.00045,
    size: 1.1 + (i % 4) * 0.55,
    drift: i * 0.7,
    alpha: 0.35 + (i % 4) * 0.15,
  }));
}

function drawSilhouettePine(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  h: number,
  bodyColor: string,
  snowColor: string,
) {
  const w = h * 0.48;
  ctx.fillStyle = "#16263A";
  ctx.fillRect(x - w * 0.1, baseY - h * 0.14, w * 0.2, h * 0.16);

  const tiers = [
    { top: 1.0, bot: 0.56, half: w * 0.27 },
    { top: 0.76, bot: 0.34, half: w * 0.39 },
    { top: 0.52, bot: 0.12, half: w * 0.51 },
  ];
  for (const t of tiers) {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h * t.top);
    ctx.lineTo(x - t.half, baseY - h * t.bot);
    ctx.lineTo(x + t.half, baseY - h * t.bot);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h * t.top);
    ctx.lineTo(x - t.half * 0.56, baseY - h * (t.top - (t.top - t.bot) * 0.45));
    ctx.quadraticCurveTo(
      x,
      baseY - h * (t.top - (t.top - t.bot) * 0.34),
      x + t.half * 0.56,
      baseY - h * (t.top - (t.top - t.bot) * 0.45),
    );
    ctx.closePath();
    ctx.fill();
  }
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * c);
  const g = Math.round(a[1] + (b[1] - a[1]) * c);
  const bl = Math.round(a[2] + (b[2] - a[2]) * c);
  return `rgb(${r},${g},${bl})`;
}

function targetTreeScale(friendsCount: number): number {
  if (friendsCount >= 15) return 1.03;
  if (friendsCount >= 10) return 0.99;
  if (friendsCount >= 5) return 0.9;
  if (friendsCount >= 3) return 0.81;
  return 0.72;
}

export function ArchaScene({
  skinSlug,
  friendsCount,
  friends,
  placedOrnaments,
  zoom,
  snowEnabled,
  goldenBoost,
  burstKey,
}: ArchaSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({
    skinSlug,
    friendsCount,
    friends,
    placedOrnaments,
    zoom,
    snowEnabled,
    goldenBoost,
  });
  propsRef.current = {
    skinSlug,
    friendsCount,
    friends,
    placedOrnaments,
    zoom,
    snowEnabled,
    goldenBoost,
  };

  const stateRef = useRef({
    yaw: 0.25,
    pitch: 0.15,
    velYaw: 0.0024, // Calm slow turntable spin in place; user drags freely 360°
    dragging: false,
    lastX: 0,
    lastY: 0,
    displayScale: targetTreeScale(friendsCount),
    sparks: [] as SparkParticle[],
  });

  useEffect(() => {
    if (burstKey === 0) return;
    const sparks = stateRef.current.sparks;
    const colors = ["#FDE047", "#F59E0B", "#38BDF8", "#FB7185", "#34D399", "#FFFFFF"];
    for (let i = 0; i < 48; i++) {
      const ang = (Math.PI * 2 * i) / 48 + Math.random() * 0.2;
      const spd = 1.6 + Math.random() * 4.4;
      sparks.push({
        x: 0,
        y: -15 + (Math.random() - 0.5) * 75,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.4,
        life: 1,
        maxLife: 46 + Math.random() * 24,
        color: colors[i % colors.length]!,
        size: 2.2 + Math.random() * 2.5,
      });
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { tiers, flecks } = buildEvergreen();
    const garland = buildGarland();
    const snow = buildSnow(56);
    const stars = Array.from({ length: 40 }, (_, i) => ({
      u: ((i * 97 + 13) % 100) / 100,
      y: ((i * 43 + 9) % 52) / 100,
      r: 0.65 + (i % 3) * 0.55,
      phase: i * 0.9,
    }));

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 360;
      const height = canvas.clientHeight || 380;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const {
        skinSlug: slug,
        friendsCount: fCount,
        friends: curFriends,
        placedOrnaments: curOrnaments,
        zoom: curZoom,
        snowEnabled: curSnow,
        goldenBoost: curGold,
      } = propsRef.current;

      const theme = SKIN_THEMES[slug] ?? SKIN_THEMES.classic!;
      const st = stateRef.current;

      const targetS = targetTreeScale(fCount);
      st.displayScale += (targetS - st.displayScale) * 0.08;

      if (!st.dragging) {
        st.yaw += st.velYaw;
        st.velYaw = st.velYaw * 0.95 + 0.0024 * 0.05;
      }

      const cx = width * 0.5;
      const cy = height * 0.53;
      const effectiveZoom = Math.min(1.16, Math.max(0.8, curZoom));
      // Scale FOV responsively when 15+ Xorovod (radius 120) is active so the full ring fits cleanly inside viewport
      const ringFitFactor = fCount >= 15 ? Math.min(1, (width * 0.42) / (XOROVOD_RADIUS * 0.88)) : 1;
      const fov = 285 * effectiveZoom * (fCount >= 15 ? Math.max(0.84, ringFitFactor) : 1);
      const camDist = 385;
      const cosY = Math.cos(st.yaw);
      const sinY = Math.sin(st.yaw);
      const cosP = Math.cos(st.pitch);
      const sinP = Math.sin(st.pitch);
      const tScale = st.displayScale;

      // +x = right, +y = down, +z = farther from camera, -z = closer to camera
      const project = (x: number, y: number, z: number, applyTreeScale = true, rotateWithTree = true) => {
        const sx0 = applyTreeScale ? x * tScale : x;
        const sy0 = applyTreeScale ? (y - GROUND_Y) * tScale + GROUND_Y : y;
        const sz0 = applyTreeScale ? z * tScale : z;

        const rx = rotateWithTree ? sx0 * cosY - sz0 * sinY : sx0;
        const rz = rotateWithTree ? sx0 * sinY + sz0 * cosY : sz0;
        const ry = sy0 * cosP - rz * sinP;
        const fz = sy0 * sinP + rz * cosP;
        const depth = camDist + fz;
        const scale = fov / Math.max(90, depth);
        return { sx: cx + rx * scale, sy: cy + ry * scale, scale, depth: fz };
      };

      const groundCenter = project(0, GROUND_Y, 0, false, false);
      const horizonY = Math.round(height * 0.61);

      // === 1. STILL WINTER NIGHT SKY ===
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 14);
      skyGrad.addColorStop(0, theme.skyTop);
      skyGrad.addColorStop(0.62, theme.skyMid);
      skyGrad.addColorStop(1, theme.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY + 18);

      // Soft Aurora Borealis shimmer
      const aurX = width * 0.5 + Math.sin(time * 0.35) * 18;
      const aurGrad = ctx.createRadialGradient(aurX, horizonY * 0.38, 12, aurX, horizonY * 0.38, width * 0.68);
      aurGrad.addColorStop(0, curGold || fCount >= 10 ? "rgba(251, 191, 36, 0.24)" : theme.auroraA);
      aurGrad.addColorStop(0.55, theme.auroraB);
      aurGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = aurGrad;
      ctx.fillRect(0, 0, width, horizonY + 10);

      // Stationary twinkling stars
      for (const s of stars) {
        const alpha = 0.26 + 0.58 * (0.5 + 0.5 * Math.sin(time * 2.0 + s.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.u * width, s.y * horizonY * 1.15, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stationary transparent glowing crescent moon
      const moonX = width * 0.16;
      const moonY = Math.max(82, horizonY * 0.43);
      const moonHalo = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 44);
      moonHalo.addColorStop(0, "rgba(254, 249, 195, 0.44)");
      moonHalo.addColorStop(1, "rgba(254, 249, 195, 0)");
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.fillStyle = "#FEF9C3";
      ctx.beginPath();
      ctx.arc(moonX, moonY, 15, 0.42 * Math.PI, 1.58 * Math.PI, false);
      ctx.quadraticCurveTo(
        moonX - 10,
        moonY,
        moonX + Math.cos(0.42 * Math.PI) * 15,
        moonY + Math.sin(0.42 * Math.PI) * 15,
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // === 2. STILL SNOW-CAPPED MOUNTAINS (rock-solid horizon) ===
      ctx.fillStyle = "rgba(186, 215, 242, 0.22)";
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 12);
      for (let x = 0; x <= width + 12; x += 12) {
        const u = (x / width) * Math.PI * 2;
        const ridge =
          Math.sin(u * 1.8 + 0.5) * 16 +
          Math.cos(u * 3.4 + 1.2) * 11 +
          Math.abs(Math.sin(u * 4.5)) * 7;
        ctx.lineTo(x, horizonY - 11 - Math.max(0, ridge));
      }
      ctx.lineTo(width, horizonY + 12);
      ctx.closePath();
      ctx.fill();

      // === 3. STILL BACKGROUND SNOWY PINE FOREST (fixed in place, zero drifting/blinking) ===
      for (const bt of STATIC_FAR_TREES) {
        drawSilhouettePine(ctx, bt.u * width, horizonY + 3 + bt.dy, bt.h, "#16385C", "rgba(224, 242, 254, 0.56)");
      }

      // Soft snowy back ridge
      const backHillGrad = ctx.createLinearGradient(0, horizonY - 6, 0, horizonY + 24);
      backHillGrad.addColorStop(0, "#CFE4F7");
      backHillGrad.addColorStop(1, "#E7F2FC");
      ctx.fillStyle = backHillGrad;
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 5);
      ctx.quadraticCurveTo(width * 0.25, horizonY - 9, width * 0.5, horizonY + 2);
      ctx.quadraticCurveTo(width * 0.76, horizonY - 10, width, horizonY + 4);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      for (const bt of STATIC_MID_TREES) {
        drawSilhouettePine(ctx, bt.u * width, horizonY + 4 + bt.dy, bt.h, "#123847", "rgba(241, 249, 255, 0.82)");
      }

      // === 4. STILL WHITE SNOWY MEADOW (edge-to-edge down to cream card) ===
      const snowGrad = ctx.createLinearGradient(0, horizonY + 4, 0, height);
      snowGrad.addColorStop(0, "#EAF4FE");
      snowGrad.addColorStop(0.36, "#F8FCFF");
      snowGrad.addColorStop(0.74, "#DCECFB");
      snowGrad.addColorStop(1, "#C2DBF4");
      ctx.fillStyle = snowGrad;
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 12);
      ctx.quadraticCurveTo(width * 0.5, horizonY - 3, width, horizonY + 12);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Subtle snowdrift shading contours
      ctx.fillStyle = "rgba(148, 184, 220, 0.22)";
      ctx.beginPath();
      ctx.ellipse(width * 0.16, horizonY + (height - horizonY) * 0.58, width * 0.34, 15, -0.05, 0, Math.PI * 2);
      ctx.ellipse(width * 0.85, horizonY + (height - horizonY) * 0.66, width * 0.32, 14, 0.05, 0, Math.PI * 2);
      ctx.fill();

      // Subtle stationary sparkling snow crystals
      for (const gl of STATIC_GLINTS) {
        const gx = gl.u * width;
        const gy = horizonY + 10 + gl.v * (height - horizonY - 22);
        const a = 0.24 + 0.56 * (0.5 + 0.5 * Math.sin(time * 2.8 + gl.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(gx, gy, gl.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft circular dance track at radius = 120 when Xorovod (15+) is active
      if (fCount >= 15) {
        const ringPts = 44;
        ctx.save();
        ctx.strokeStyle = "rgba(125, 168, 212, 0.34)";
        ctx.lineWidth = 7 * effectiveZoom;
        ctx.beginPath();
        for (let i = 0; i <= ringPts; i++) {
          const ang = (i / ringPts) * Math.PI * 2;
          const rp = project(Math.cos(ang) * XOROVOD_RADIUS, GROUND_Y + 1, Math.sin(ang) * XOROVOD_RADIUS, false, false);
          if (i === 0) ctx.moveTo(rp.sx, rp.sy);
          else ctx.lineTo(rp.sx, rp.sy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Warm golden light reflection on the white snow when garland is lit (3+ friends)
      if (fCount >= 3 || curGold) {
        const bounceR = (88 + (fCount >= 10 ? 36 : 0)) * effectiveZoom;
        const bounceGrad = ctx.createRadialGradient(
          groundCenter.sx,
          groundCenter.sy + 3,
          8,
          groundCenter.sx,
          groundCenter.sy + 3,
          bounceR,
        );
        bounceGrad.addColorStop(
          0,
          fCount >= 10 || curGold ? "rgba(251, 191, 36, 0.38)" : "rgba(251, 191, 36, 0.22)",
        );
        bounceGrad.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = bounceGrad;
        ctx.beginPath();
        ctx.ellipse(groundCenter.sx, groundCenter.sy + 3, bounceR * 1.18, bounceR * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Grounded drop shadow directly beneath the stationary tree on the snow
      const shadowRx = 68 * tScale * effectiveZoom;
      const shadowRy = 18 * tScale * effectiveZoom;
      const shadowGrad = ctx.createRadialGradient(
        groundCenter.sx + 5,
        groundCenter.sy + 2,
        4,
        groundCenter.sx + 5,
        groundCenter.sy + 2,
        shadowRx,
      );
      shadowGrad.addColorStop(0, "rgba(18, 46, 78, 0.45)");
      shadowGrad.addColorStop(0.56, "rgba(30, 68, 110, 0.24)");
      shadowGrad.addColorStop(1, "rgba(30, 68, 110, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(groundCenter.sx + 5, groundCenter.sy + 2, shadowRx, shadowRy, 0, 0, Math.PI * 2);
      ctx.fill();

      // === 5. DEPTH-SORTED SCENE QUEUE (back-to-front: b.depth - a.depth) ===
      type DrawItem = { depth: number; draw: () => void };
      const queue: DrawItem[] = [];

      // 5a. Grounded solid wooden trunk rooted strictly in snow mound
      const trunkTop = project(0, 50, 0, true, false);
      const trunkBot = project(0, GROUND_Y, 0, false, false);
      queue.push({
        depth: trunkBot.depth + 2,
        draw: () => {
          const topW = 8.5 * trunkTop.scale * tScale;
          const botW = 13.5 * trunkBot.scale * Math.max(0.84, tScale);
          const barkGrad = ctx.createLinearGradient(trunkBot.sx - botW, 0, trunkBot.sx + botW, 0);
          barkGrad.addColorStop(0, "#8A4F24");
          barkGrad.addColorStop(0.5, "#5C3114");
          barkGrad.addColorStop(1, "#331908");

          ctx.fillStyle = barkGrad;
          ctx.beginPath();
          ctx.moveTo(trunkTop.sx - topW, trunkTop.sy);
          ctx.lineTo(trunkTop.sx + topW, trunkTop.sy);
          ctx.lineTo(trunkBot.sx + botW, trunkBot.sy + 2);
          ctx.quadraticCurveTo(trunkBot.sx, trunkBot.sy + 7 * trunkBot.scale, trunkBot.sx - botW, trunkBot.sy + 2);
          ctx.closePath();
          ctx.fill();

          // White snow mound hugging trunk base
          ctx.fillStyle = "#F5FAFF";
          ctx.beginPath();
          ctx.ellipse(trunkBot.sx, trunkBot.sy + 4 * trunkBot.scale, botW * 1.48, 5.2 * trunkBot.scale, 0, 0, Math.PI * 2);
          ctx.fill();
        },
      });

      // 5b. Smooth unified 8-tier sculpted 3D scalloped spruce silhouette (drawn bottom-to-top)
      const isFrostedSkin = slug === "snow";
      const fRimBright = mixRgb(theme.foliageBright, [255, 255, 255], isFrostedSkin ? 0.32 : 0.2);
      const fBright = mixRgb(theme.foliageBright, [255, 255, 255], isFrostedSkin ? 0.14 : 0.02);
      const fMid = mixRgb(theme.foliageMid, theme.foliageBright, 0.08);
      const fShadow = mixRgb(theme.foliageShadow, [0, 0, 0], 0.06);
      const fCoolRim = mixRgb(theme.foliageMid, [148, 197, 255], 0.16);
      const underShadowCol = mixRgb(theme.foliageShadow, theme.foliageMid, 0.25);
      const creaseCol = mixRgb(theme.foliageShadow, [0, 0, 0], 0.38);

      queue.push({
        depth: 0,
        draw: () => {
          // Subtle breathing ambient halo behind tree center
          const haloP = project(0, -10, 0, true, false);
          const haloPulse = 1 + 0.04 * Math.sin(time * 1.5);
          const haloR = 118 * haloP.scale * tScale * haloPulse;
          ctx.save();
          ctx.globalAlpha = 0.22;
          const haloGrad = ctx.createRadialGradient(haloP.sx, haloP.sy, haloR * 0.12, haloP.sx, haloP.sy, haloR);
          haloGrad.addColorStop(0, fBright);
          haloGrad.addColorStop(0.55, theme.auroraA);
          haloGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = haloGrad;
          ctx.beginPath();
          ctx.arc(haloP.sx, haloP.sy, haloR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          for (let idx = tiers.length - 1; idx >= 0; idx--) {
            const tier = tiers[idx]!;
            const pTop = project(0, tier.topY, 0, true, false);
            const pBot = project(0, tier.botY, 0, true, false);
            const botR = treeConeRadius(tier.botY) * pBot.scale * tScale * 1.14;
            const topR = (tier.idx === 0 ? 1.5 : treeConeRadius(tier.topY) * 0.52) * pTop.scale * tScale;
            const tierH = pBot.sy - pTop.sy;
            const lobeCount = tier.scallops;
            const lobeDepthBase = (6.6 + tier.idx * 0.85) * pBot.scale * tScale;
            const curveSag = 4.8 * pBot.scale * tScale;
            const tipLift = (1.6 + tier.idx * 0.25) * pBot.scale * tScale;

            const traceTierPath = (dyOffset: number) => {
              const topY = pTop.sy + dyOffset;
              const botY = pBot.sy + dyOffset;
              const topLx = pTop.sx - topR;
              const topRx = pTop.sx + topR;
              const botLx = pBot.sx - botR;
              const botRx = pBot.sx + botR;

              ctx.beginPath();
              ctx.moveTo(topLx, topY);
              // Graceful outward-flared left bough curving softly into a slightly lifted outer tip
              ctx.bezierCurveTo(
                topLx - (botR - topR) * 0.2,
                topY + tierH * 0.36,
                botLx - botR * 0.1,
                topY + tierH * 0.74,
                botLx,
                botY - tipLift,
              );

              // Smooth rounded scalloped pine lobes gliding naturally across the hem
              for (let k = 0; k < lobeCount; k++) {
                const u0 = k / lobeCount;
                const u1 = (k + 1) / lobeCount;
                const um = (u0 + u1) * 0.5;
                const x1 = botLx + (botRx - botLx) * u1;
                const xm = botLx + (botRx - botLx) * um;
                const y1 = botY + Math.sin(u1 * Math.PI) * curveSag - (k === lobeCount - 1 ? tipLift : 0);
                const yawWave = 0.78 + 0.22 * Math.cos(st.yaw * 2.2 + k * 1.45 + tier.idx * 0.6);
                const ym = botY + Math.sin(um * Math.PI) * curveSag + lobeDepthBase * yawWave;
                ctx.quadraticCurveTo(xm, ym, x1, y1);
              }

              // Symmetric outward-flared right slope returning to tier top
              ctx.bezierCurveTo(
                botRx + botR * 0.1,
                topY + tierH * 0.74,
                topRx + (botR - topR) * 0.2,
                topY + tierH * 0.36,
                topRx,
                topY,
              );
              ctx.closePath();
            };

            // Layered 3D underside drop-shadow + tight occlusion crease beneath overlapping tier
            ctx.save();
            ctx.globalAlpha = 0.36;
            ctx.fillStyle = underShadowCol;
            traceTierPath(5.2 * pBot.scale * tScale);
            ctx.fill();
            ctx.globalAlpha = 0.26;
            ctx.fillStyle = creaseCol;
            traceTierPath(2.2 * pBot.scale * tScale);
            ctx.fill();
            ctx.restore();

            // 5-stop sculpted 3D cylindrical gradient across tier width
            const grad = ctx.createLinearGradient(pBot.sx - botR, 0, pBot.sx + botR, 0);
            grad.addColorStop(0, fRimBright);
            grad.addColorStop(0.24, fBright);
            grad.addColorStop(0.56, fMid);
            grad.addColorStop(0.88, fShadow);
            grad.addColorStop(1, fCoolRim);
            ctx.fillStyle = grad;
            traceTierPath(0);
            ctx.fill();

            // Subtle soft inner-edge highlight curve along left-front shoulder
            ctx.save();
            ctx.globalAlpha = isFrostedSkin ? 0.24 : 0.16;
            ctx.strokeStyle = isFrostedSkin ? theme.snowCap : fRimBright;
            ctx.lineWidth = Math.max(1.5, 2.8 * pBot.scale * tScale);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(pTop.sx - topR * 0.75, pTop.sy + tierH * 0.16);
            ctx.quadraticCurveTo(
              pBot.sx - botR * 0.66,
              pTop.sy + tierH * 0.56,
              pBot.sx - botR * 0.72,
              pBot.sy - 2.4 * pBot.scale * tScale,
            );
            ctx.stroke();
            ctx.restore();
          }

          // 34 crisp 3D-fading diagonal white snow-dust dashes across the front face
          ctx.save();
          ctx.strokeStyle = isFrostedSkin ? "#FFFFFF" : "#F8FAFC";
          ctx.lineCap = "round";
          for (const fl of flecks) {
            const worldRz = fl.x * sinY + fl.z * cosY;
            const facing = Math.max(0, -worldRz / Math.max(10, Math.hypot(fl.x, fl.z)));
            if (facing <= 0.04) continue;
            const fp = project(fl.x, fl.y, fl.z, true, true);
            const s = fp.scale * tScale;
            const len = fl.len * s;
            ctx.globalAlpha = (isFrostedSkin ? 0.78 : 0.58) * Math.min(1, facing * 1.45);
            ctx.lineWidth = Math.max(1.1, 1.5 * s);
            ctx.beginPath();
            ctx.moveTo(fp.sx - len * 0.5, fp.sy - len * (0.28 + fl.tilt));
            ctx.lineTo(fp.sx + len * 0.5, fp.sy + len * (0.28 + fl.tilt));
            ctx.stroke();
          }
          ctx.restore();
        },
      });

      // 5d. Stage 1+ (3+): Warm garland lights | Stage 3+ (10+): dense warm golden fairy sparkle
      if (fCount >= 3) {
        const allTogether = fCount >= 10;
        for (const bulb of garland) {
          if (bulb.isFairy && !allTogether) continue;
          const p = project(bulb.x, bulb.y, bulb.z, true, true);
          const pulse = allTogether
            ? 0.8 + 0.2 * Math.sin(time * (bulb.isFairy ? 6.2 : 4.6) + (bulb.isFairy ? bulb.phase : 0))
            : 0.42 + 0.58 * Math.sin(time * 3.4 + bulb.phase);
          const col = curGold || bulb.isFairy ? "#FDE68A" : theme.garlandColors[bulb.colorIdx]!;
          queue.push({
            depth: p.depth - 7,
            draw: () => {
              const br = (bulb.isFairy ? 1.7 + pulse * 0.7 : allTogether ? 3.1 : 2.3 + pulse * 1.0) * p.scale;
              ctx.save();
              ctx.globalAlpha = allTogether ? 0.65 : 0.32 + pulse * 0.38;
              ctx.fillStyle = col;
              ctx.beginPath();
              ctx.arc(p.sx, p.sy, br * 2.35, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 0.98;
              ctx.fillStyle = "#FFFFFF";
              ctx.beginPath();
              ctx.arc(p.sx, p.sy, br * 0.72, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            },
          });
        }
      }

      // 5e. Stage 2+ (5+): Candy canes & swirled peppermint sweets
      if (fCount >= 5) {
        const candyAngles = [0.3, 1.35, 2.45, 3.6, 4.65, 5.6];
        candyAngles.forEach((ang, idx) => {
          const y = -58 + idx * 24;
          const r = treeConeRadius(y) + 6.8;
          const p = project(Math.cos(ang) * r, y, Math.sin(ang) * r, true, true);
          queue.push({
            depth: p.depth - 8.5,
            draw: () => {
              const s = p.scale;
              ctx.save();
              ctx.translate(p.sx, p.sy);
              if (idx % 2 === 0) {
                ctx.strokeStyle = "#DC2626";
                ctx.lineWidth = 3.1 * s;
                ctx.lineCap = "round";
                ctx.beginPath();
                ctx.arc(0, -3.4 * s, 3.5 * s, Math.PI, 0);
                ctx.lineTo(3.5 * s, 6.2 * s);
                ctx.stroke();
                ctx.strokeStyle = "#FFFFFF";
                ctx.setLineDash([2.2 * s, 2.2 * s]);
                ctx.stroke();
              } else {
                ctx.fillStyle = "#FFFFFF";
                ctx.beginPath();
                ctx.arc(0, 0, 5.4 * s, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = "#FB7185";
                ctx.lineWidth = 2 * s;
                ctx.stroke();
                ctx.fillStyle = "#E11D48";
                ctx.beginPath();
                ctx.arc(0, 0, 2.1 * s, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            },
          });
        });
      }

      // 5f. 1-Tap Style Preset Ornaments
      const activeOrnaments = curOrnaments
        .map((id) => ORNAMENT_CATALOG.find((o) => o.id === id))
        .filter((o): o is NonNullable<typeof o> => Boolean(o));

      const repeatedOrnaments =
        activeOrnaments.length > 0
          ? Array.from(
              { length: Math.min(14, Math.max(8, activeOrnaments.length * 3)) },
              (_, i) => activeOrnaments[i % activeOrnaments.length]!,
            )
          : [];

      repeatedOrnaments.forEach((orn, idx) => {
        const total = repeatedOrnaments.length;
        const frac = (idx + 0.55) / (total + 0.35);
        const y = -78 + frac * 150;
        const rad = treeConeRadius(y) + 7.2;
        const angle = idx * 2.39996 + 0.35;
        const p = project(Math.cos(angle) * rad, y, Math.sin(angle) * rad, true, true);

        queue.push({
          depth: p.depth - 9.5,
          draw: () => {
            const s = p.scale;
            ctx.save();
            ctx.translate(p.sx, p.sy);
            ctx.fillStyle = "#FCD34D";
            ctx.fillRect(-1.8 * s, -8.4 * s, 3.6 * s, 2.8 * s);

            if (orn.id === "candle") {
              ctx.fillStyle = "#FFFBEB";
              ctx.fillRect(-2.4 * s, -5 * s, 4.8 * s, 10 * s);
              const flicker = 1 + 0.2 * Math.sin(time * 9 + idx);
              ctx.fillStyle = "rgba(253, 224, 71, 0.5)";
              ctx.beginPath();
              ctx.arc(0, -8 * s, 5.8 * s * flicker, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#FDE047";
              ctx.beginPath();
              ctx.ellipse(0, -8 * s, 2 * s, 3.6 * s * flicker, 0, 0, Math.PI * 2);
              ctx.fill();
            } else if (orn.id === "bow") {
              ctx.fillStyle = "#E11D48";
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(-6.6 * s, -4.4 * s);
              ctx.lineTo(-6.6 * s, 4.4 * s);
              ctx.closePath();
              ctx.moveTo(0, 0);
              ctx.lineTo(6.6 * s, -4.4 * s);
              ctx.lineTo(6.6 * s, 4.4 * s);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = "#FDE047";
              ctx.beginPath();
              ctx.arc(0, 0, 2.1 * s, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const sr = 7.2 * s;
              const grad = ctx.createRadialGradient(-sr * 0.32, -sr * 0.34, sr * 0.1, 0, 0, sr);
              grad.addColorStop(0, "#FFFFFF");
              grad.addColorStop(0.32, orn.color);
              grad.addColorStop(1, "#0F172A");
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(0, 0, sr, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,0.5)";
              ctx.lineWidth = 0.85;
              ctx.stroke();

              if (orn.id !== "red_ball" && orn.id !== "gold_ball" && orn.id !== "blue_ball") {
                ctx.font = `${Math.max(8, Math.round(8.2 * s))}px sans-serif`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(orn.emoji, 0, 0.5);
              }
            }
            ctx.restore();
          },
        });
      });

      // 5g. Stationary grounded perspective gift boxes sitting cleanly on white snow (stay firmly placed)
      const giftSpecs = [
        { x: 36, z: -28, w: 19, h: 16, d: 19, rot: 0.28, cFront: "#DC2626", cSide: "#991B1B", cTop: "#EF4444", rib: "#FDE047" },
        { x: -37, z: -24, w: 18, h: 15, d: 18, rot: -0.34, cFront: "#0284C7", cSide: "#075985", cTop: "#38BDF8", rib: "#FFFFFF" },
        { x: 8, z: -44, w: 16, h: 14, d: 16, rot: 0.48, cFront: "#059669", cSide: "#065F46", cTop: "#10B981", rib: "#FDE047" },
        { x: -20, z: -42, w: 15, h: 12, d: 15, rot: -0.18, cFront: "#9333EA", cSide: "#6B21A8", cTop: "#A855F7", rib: "#F9A8D4" },
        { x: 54, z: -8, w: 15, h: 13, d: 15, rot: -0.24, cFront: "#D97706", cSide: "#92400E", cTop: "#F59E0B", rib: "#FFFFFF" },
        { x: -55, z: -4, w: 15, h: 13, d: 15, rot: 0.38, cFront: "#DB2777", cSide: "#9D174D", cTop: "#F472B6", rib: "#FDE047" },
      ];
      const visibleGiftCount = fCount >= 10 ? 6 : fCount >= 5 ? 4 : fCount >= 3 ? 2 : 0;

      for (let i = 0; i < visibleGiftCount; i++) {
        const g = giftSpecs[i]!;
        const centerP = project(g.x, GROUND_Y - g.h * 0.5, g.z, false, false);
        const cr = Math.cos(g.rot);
        const sr = Math.sin(g.rot);
        const hw = g.w / 2;
        const hd = g.d / 2;
        const corner = (lx: number, ly: number, lz: number) =>
          project(g.x + lx * cr - lz * sr, ly, g.z + lx * sr + lz * cr, false, false);

        queue.push({
          depth: centerP.depth,
          draw: () => {
            const baseShadow = project(g.x + 2, GROUND_Y + 1, g.z + 1, false, false);
            ctx.fillStyle = "rgba(20, 50, 84, 0.34)";
            ctx.beginPath();
            ctx.ellipse(baseShadow.sx, baseShadow.sy, g.w * 0.68 * baseShadow.scale, g.d * 0.28 * baseShadow.scale, 0, 0, Math.PI * 2);
            ctx.fill();

            const b0 = corner(-hw, GROUND_Y, -hd);
            const b1 = corner(hw, GROUND_Y, -hd);
            const b2 = corner(hw, GROUND_Y, hd);
            const b3 = corner(-hw, GROUND_Y, hd);
            const t0 = corner(-hw, GROUND_Y - g.h, -hd);
            const t1 = corner(hw, GROUND_Y - g.h, -hd);
            const t2 = corner(hw, GROUND_Y - g.h, hd);
            const t3 = corner(-hw, GROUND_Y - g.h, hd);

            const drawQuad = (
              p0: { sx: number; sy: number },
              p1: { sx: number; sy: number },
              p2: { sx: number; sy: number },
              p3: { sx: number; sy: number },
              fill: string,
            ) => {
              ctx.fillStyle = fill;
              ctx.beginPath();
              ctx.moveTo(p0.sx, p0.sy);
              ctx.lineTo(p1.sx, p1.sy);
              ctx.lineTo(p2.sx, p2.sy);
              ctx.lineTo(p3.sx, p3.sy);
              ctx.closePath();
              ctx.fill();
            };

            const sideFaces = [
              { pts: [t0, t1, b1, b0], d: (b0.depth + b1.depth) / 2, col: g.cFront },
              { pts: [t1, t2, b2, b1], d: (b1.depth + b2.depth) / 2, col: g.cSide },
              { pts: [t2, t3, b3, b2], d: (b2.depth + b3.depth) / 2, col: g.cFront },
              { pts: [t3, t0, b0, b3], d: (b3.depth + b0.depth) / 2, col: g.cSide },
            ].sort((a, b) => b.d - a.d);

            for (const f of sideFaces.slice(2)) {
              const [p0, p1, p2, p3] = f.pts as [typeof t0, typeof t1, typeof b1, typeof b0];
              drawQuad(p0, p1, p2, p3, f.col);
              const rm0 = { sx: p0.sx * 0.62 + p1.sx * 0.38, sy: p0.sy * 0.62 + p1.sy * 0.38 };
              const rm1 = { sx: p0.sx * 0.38 + p1.sx * 0.62, sy: p0.sy * 0.38 + p1.sy * 0.62 };
              const rm2 = { sx: p3.sx * 0.38 + p2.sx * 0.62, sy: p3.sy * 0.38 + p2.sy * 0.62 };
              const rm3 = { sx: p3.sx * 0.62 + p2.sx * 0.38, sy: p3.sy * 0.62 + p2.sy * 0.38 };
              drawQuad(rm0, rm1, rm2, rm3, g.rib);
            }

            drawQuad(t0, t1, t2, t3, g.cTop);
            ctx.strokeStyle = g.rib;
            ctx.lineWidth = Math.max(1.8, 2.3 * centerP.scale);
            ctx.beginPath();
            ctx.moveTo((t0.sx + t1.sx) / 2, (t0.sy + t1.sy) / 2);
            ctx.lineTo((t2.sx + t3.sx) / 2, (t2.sy + t3.sy) / 2);
            ctx.moveTo((t1.sx + t2.sx) / 2, (t1.sy + t2.sy) / 2);
            ctx.lineTo((t3.sx + t0.sx) / 2, (t3.sy + t0.sy) / 2);
            ctx.stroke();

            const bowP = corner(0, GROUND_Y - g.h - 2, 0);
            ctx.fillStyle = g.rib;
            ctx.beginPath();
            ctx.arc(bowP.sx - 2.6 * bowP.scale, bowP.sy, 2.3 * bowP.scale, 0, Math.PI * 2);
            ctx.arc(bowP.sx + 2.6 * bowP.scale, bowP.sy, 2.3 * bowP.scale, 0, Math.PI * 2);
            ctx.fill();
          },
        });
      }

      // 5h. Stage 4 (15+): Santa Gift Sacks & Radius-120 Unified Hand-Holding Xorovod
      interface LabelCandidate {
        x: number;
        baseY: number;
        scale: number;
        depth: number;
        text: string;
      }
      const labelCandidates: LabelCandidate[] = [];

      if (fCount >= 15) {
        const sackSpots = [
          { x: -6, z: -56 },
          { x: 30, z: -48 },
          { x: -42, z: -40 },
        ];
        for (const sk of sackSpots) {
          const p = project(sk.x, GROUND_Y - 7, sk.z, false, false);
          queue.push({
            depth: p.depth,
            draw: () => {
              const s = p.scale;
              const sh = project(sk.x + 2, GROUND_Y + 1, sk.z + 1, false, false);
              ctx.fillStyle = "rgba(20, 50, 84, 0.34)";
              ctx.beginPath();
              ctx.ellipse(sh.sx, sh.sy, 12 * s, 4.4 * s, 0, 0, Math.PI * 2);
              ctx.fill();

              const sg = ctx.createRadialGradient(p.sx - 3 * s, p.sy - 3 * s, 1, p.sx, p.sy, 11 * s);
              sg.addColorStop(0, "#EF4444");
              sg.addColorStop(1, "#7F1D1D");
              ctx.fillStyle = sg;
              ctx.beginPath();
              ctx.ellipse(p.sx, p.sy, 10 * s, 8.5 * s, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#FBBF24";
              ctx.fillRect(p.sx - 3.5 * s, p.sy - 9.8 * s, 7 * s, 2.7 * s);
              ctx.fillStyle = "#DC2626";
              ctx.beginPath();
              ctx.moveTo(p.sx - 4.4 * s, p.sy - 12.6 * s);
              ctx.lineTo(p.sx + 4.4 * s, p.sy - 12.6 * s);
              ctx.lineTo(p.sx, p.sy - 8.8 * s);
              ctx.closePath();
              ctx.fill();
            },
          });
        }

        const dancers = curFriends.slice(0, 20);
        const ringTotal = Math.max(1, dancers.length);
        const danceAngleOffset = time * 0.52;

        for (let i = 0; i < dancers.length; i++) {
          const friend = dancers[i]!;
          const a = (i / ringTotal) * Math.PI * 2 + danceAngleOffset;
          const bounce = Math.abs(Math.sin(time * 4.8 + i * 0.9)) * 3.0;
          const px = Math.cos(a) * XOROVOD_RADIUS;
          const pz = Math.sin(a) * XOROVOD_RADIUS;
          const footP = project(px, GROUND_Y, pz, false, false);
          const p = project(px, GROUND_Y - bounce, pz, false, false);

          const nextIdx = (i + 1) % ringTotal;
          const nextA = (nextIdx / ringTotal) * Math.PI * 2 + danceAngleOffset;
          const nextBounce = Math.abs(Math.sin(time * 4.8 + nextIdx * 0.9)) * 3.0;
          const pNext = project(
            Math.cos(nextA) * XOROVOD_RADIUS,
            GROUND_Y - nextBounce,
            Math.sin(nextA) * XOROVOD_RADIUS,
            false,
            false,
          );

          if (p.depth < -25) {
            labelCandidates.push({
              x: p.sx,
              baseY: p.sy - 30.5 * p.scale,
              scale: p.scale,
              depth: p.depth,
              text: friend.name?.slice(0, 9) ?? "Do'st",
            });
          }

          queue.push({
            depth: p.depth,
            draw: () => {
              const s = p.scale;
              ctx.save();

              ctx.fillStyle = "rgba(18, 46, 78, 0.34)";
              ctx.beginPath();
              ctx.ellipse(footP.sx, footP.sy + 1, 6.4 * s, 2.3 * s, 0, 0, Math.PI * 2);
              ctx.fill();

              ctx.strokeStyle = "#334155";
              ctx.lineWidth = 2.0 * s;
              ctx.beginPath();
              ctx.moveTo(p.sx, p.sy - 10.5 * s);
              ctx.lineTo(pNext.sx, pNext.sy - 10.5 * s);
              ctx.stroke();

              ctx.fillStyle = "#1E293B";
              ctx.fillRect(p.sx - 3.4 * s, p.sy - 3 * s, 2.6 * s, 3 * s);
              ctx.fillRect(p.sx + 0.8 * s, p.sy - 3 * s, 2.6 * s, 3 * s);

              ctx.fillStyle = friend.avatarColor || "#38BDF8";
              ctx.beginPath();
              ctx.moveTo(p.sx, p.sy - 16.5 * s);
              ctx.lineTo(p.sx - 6 * s, p.sy - 2 * s);
              ctx.lineTo(p.sx + 6 * s, p.sy - 2 * s);
              ctx.closePath();
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,0.45)";
              ctx.lineWidth = 0.7;
              ctx.stroke();

              ctx.fillStyle = "#FDE68A";
              ctx.beginPath();
              ctx.arc(p.sx, p.sy - 20 * s, 4.1 * s, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#DC2626";
              ctx.beginPath();
              ctx.moveTo(p.sx - 4.2 * s, p.sy - 22 * s);
              ctx.lineTo(p.sx + 4.2 * s, p.sy - 22 * s);
              ctx.lineTo(p.sx, p.sy - 28.5 * s);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = "#FFFFFF";
              ctx.beginPath();
              ctx.arc(p.sx, p.sy - 28.7 * s, 1.4 * s, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            },
          });
        }
      }

      // Draw FARTHEST first, CLOSEST last (depth occlusion)
      queue.sort((a, b) => b.depth - a.depth);
      for (const item of queue) item.draw();

      // Place each foreground dancer's nickname strictly ABOVE their own Santa hat (no scattered rows)
      if (labelCandidates.length > 0) {
        labelCandidates.sort((a, b) => a.depth - b.depth); // Closest front dancers get priority
        const placed: Array<{ x1: number; x2: number; y1: number; y2: number }> = [];
        for (const lc of labelCandidates) {
          const fontSize = Math.max(8, Math.min(10, Math.round(9.2 * lc.scale)));
          ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
          const pillW = ctx.measureText(lc.text).width + 9;
          const pillH = Math.max(13, Math.round(14 * lc.scale));
          const x1 = lc.x - pillW / 2;
          const x2 = x1 + pillW;
          if (x1 < 8 || x2 > width - 8) continue;

          const y1 = lc.baseY - pillH - 3;
          const y2 = y1 + pillH;
          if (y1 < 58 || y2 > height - 22) continue;

          const hits = placed.some((b) => !(x2 + 4 < b.x1 || x1 - 4 > b.x2 || y2 + 2 < b.y1 || y1 - 2 > b.y2));
          if (hits) continue;
          placed.push({ x1, x2, y1, y2 });

          ctx.fillStyle = "rgba(9, 27, 54, 0.94)";
          ctx.beginPath();
          ctx.roundRect(x1, y1, pillW, pillH, 5);
          ctx.fill();
          ctx.strokeStyle = "rgba(254, 240, 138, 0.5)";
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Tiny pointer anchored right onto the tip of this dancer's hat
          ctx.fillStyle = "rgba(9, 27, 54, 0.94)";
          ctx.beginPath();
          ctx.moveTo(lc.x - 3, y2);
          ctx.lineTo(lc.x + 3, y2);
          ctx.lineTo(lc.x, y2 + 3.5);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#FEF08A";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(lc.text, lc.x, y1 + pillH / 2 + 0.5);
        }
      }

      // === 6. APEX GOLDEN STAR (+ Radiant Crown Rays at 10+ friends) ===
      const apex = project(0, -112, 0, true, false);
      const starPulse = 1 + 0.1 * Math.sin(time * 3.2);
      const starGlowRadius = (fCount >= 10 ? 44 : fCount >= 3 ? 32 : 22) * apex.scale * starPulse;
      const starGlow = ctx.createRadialGradient(apex.sx, apex.sy, 2, apex.sx, apex.sy, starGlowRadius);
      starGlow.addColorStop(0, fCount >= 10 ? "rgba(254, 240, 138, 0.96)" : "rgba(254, 240, 138, 0.78)");
      starGlow.addColorStop(0.5, "rgba(251, 191, 36, 0.34)");
      starGlow.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = starGlow;
      ctx.beginPath();
      ctx.arc(apex.sx, apex.sy, starGlowRadius, 0, Math.PI * 2);
      ctx.fill();

      if (fCount >= 10) {
        ctx.save();
        ctx.translate(apex.sx, apex.sy);
        ctx.rotate(time * 0.4);
        for (let r = 0; r < 8; r++) {
          const ra = (r / 8) * Math.PI * 2;
          ctx.strokeStyle = "rgba(253, 224, 71, 0.74)";
          ctx.lineWidth = 1.8 * apex.scale;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ra) * 14 * apex.scale, Math.sin(ra) * 14 * apex.scale);
          ctx.lineTo(Math.cos(ra) * 25 * apex.scale, Math.sin(ra) * 25 * apex.scale);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(apex.sx, apex.sy);
      const starWidthScale = 0.74 + 0.26 * Math.abs(Math.cos(st.yaw * 1.4));
      ctx.scale(starWidthScale, 1);
      ctx.fillStyle = theme.starColor;
      const starOuter = (fCount >= 10 ? 15.5 : 13) * apex.scale;
      ctx.beginPath();
      for (let p = 0; p < 10; p++) {
        const rad = p % 2 === 0 ? starOuter : starOuter * 0.44;
        const a = (p * Math.PI) / 5 - Math.PI / 2;
        if (p === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Bright ivory inner star core for a jewel-like two-layer finish
      const starInner = starOuter * 0.56;
      ctx.fillStyle = "#FFFBEB";
      ctx.beginPath();
      for (let p = 0; p < 10; p++) {
        const rad = p % 2 === 0 ? starInner : starInner * 0.44;
        const a = (p * Math.PI) / 5 - Math.PI / 2;
        if (p === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // === 7. GENTLE FALLING SNOW ===
      if (curSnow) {
        for (const flake of snow) {
          flake.y = (flake.y + flake.speed) % 1;
          const fx = flake.x * width + Math.sin(time * 1.2 + flake.drift) * 9;
          const fy = flake.y * height;
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(fx, fy, flake.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // === 8. INTERACTIVE CELEBRATION SPARKS ===
      for (let i = st.sparks.length - 1; i >= 0; i--) {
        const sp = st.sparks[i]!;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.06;
        sp.life += 1;
        const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
        if (alpha <= 0) {
          st.sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(cx + sp.x * effectiveZoom, cy + sp.y * effectiveZoom, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.yaw += dx * 0.013;
    st.velYaw = dx * 0.013;
    st.pitch = Math.max(0.1, Math.min(0.22, st.pitch + dy * 0.0018));
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        width: "100%",
        height: 380,
        display: "block",
        touchAction: "pan-y",
        cursor: "grab",
      }}
    />
  );
}
