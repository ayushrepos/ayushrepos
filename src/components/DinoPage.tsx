import { useEffect, useRef } from "react";
import { GameShell } from "./GameShell";

// Pixel T-Rex, facing right. '#' is filled, '.' is empty.
const DINO_SPRITE = [
  "...........########.",
  "..........##########",
  "..........##.#######",
  "..........##########",
  "..........##########",
  "..........##########",
  "..........#####.....",
  "..........########..",
  "#........#####......",
  "#......#######......",
  "##....##########....",
  "###..#########.#....",
  "##############......",
  "##############......",
  ".############.......",
  "..###########.......",
  "...#########........",
  "....#########.......",
  ".....##....##.......",
  ".....##....##.......",
  ".....##....##.......",
  ".....####..####.....",
];
const SPRITE_SCALE = 2;
const DINO_W = DINO_SPRITE[0].length * SPRITE_SCALE;
const DINO_H = DINO_SPRITE.length * SPRITE_SCALE;
const LEG_ROW = 20;
const LEG_SPLIT_COL = 9;

const GRAVITY = 2300;
const JUMP_V = -820;
const BASE_SPEED = 340;
const MAX_EXTRA_SPEED = 580;
const HIGH_KEY = "dino-high-score";

type Obstacle = { x: number; w: number; h: number; cw: number; count: number };
type Pebble = { x: number; y: number; w: number };

export function DinoPage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* ---------- Theme colours ---------- */
    const colors = { fg: "#e8eaed", muted: "#9aa0a6", line: "#3c4043", bg: "#292a2d", primary: "#8ab4f8" };
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors.fg = cs.getPropertyValue("--fg").trim() || colors.fg;
      colors.muted = cs.getPropertyValue("--muted").trim() || colors.muted;
      colors.line = cs.getPropertyValue("--line").trim() || colors.line;
      colors.bg = cs.getPropertyValue("--surface").trim() || colors.bg;
      colors.primary = cs.getPropertyValue("--primary").trim() || colors.primary;
    };
    readColors();
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    /* ---------- Helpers ---------- */
    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const makePebbles = (): Pebble[] =>
      Array.from({ length: 16 }, () => ({
        x: Math.random() * 2000,
        y: rand(6, 20),
        w: rand(4, 18),
      }));

    /* ---------- State ---------- */
    let W = 800;
    let H = 260;
    let groundY = 220;
    let state: "ready" | "playing" | "over" = "ready";
    let elapsed = 0;
    let distance = 0;
    let speed = BASE_SPEED;
    let score = 0;
    let nextSpawnAt = 0;
    let overAt = 0;
    let raf = 0;
    let last = 0;

    let high = 0;
    try {
      high = Number(localStorage.getItem(HIGH_KEY)) || 0;
    } catch {
      high = 0;
    }

    const dino = { x: 54, y: 0, w: DINO_W, h: DINO_H, vy: 0, onGround: true };
    let obstacles: Obstacle[] = [];
    let pebbles: Pebble[] = makePebbles();

    const reset = () => {
      elapsed = 0;
      distance = 0;
      speed = BASE_SPEED;
      score = 0;
      nextSpawnAt = 0.95;
      overAt = 0;
      obstacles = [];
      dino.x = W < 480 ? 34 : 54;
      dino.y = groundY - dino.h;
      dino.vy = 0;
      dino.onGround = true;
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      W = Math.max(280, Math.round(rect.width));
      H = Math.max(200, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      groundY = H - 34;
      if (dino.onGround) dino.y = groundY - dino.h;
      pebbles = makePebbles();
      if (state === "ready") reset();
    };

    resize();
    reset();

    /* ---------- Game controls ---------- */
    const jumpNow = () => {
      if (dino.onGround) {
        dino.vy = JUMP_V;
        dino.onGround = false;
      }
    };

    const start = () => {
      reset();
      state = "playing";
    };

    const action = () => {
      if (state === "ready") {
        start();
        jumpNow();
      } else if (state === "playing") {
        jumpNow();
      } else if (state === "over" && performance.now() - overAt > 350) {
        start();
        jumpNow();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        action();
      }
    };
    const onPointer = (e: PointerEvent) => {
      e.preventDefault();
      action();
    };
    window.addEventListener("keydown", onKey, { passive: false });
    canvas.addEventListener("pointerdown", onPointer);

    const onVisibility = () => {
      last = 0;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    /* ---------- Spawning ---------- */
    const spawnObstacle = () => {
      // Difficulty climbs with distance: bigger groups, more big cacti and tighter gaps.
      const t = Math.min(1, distance / 14000);
      const r = Math.random();
      const singleMax = 0.58 - 0.3 * t;
      const doubleMax = singleMax + 0.3;
      const count = r < singleMax ? 1 : r < doubleMax ? 2 : 3;
      const big = Math.random() < 0.35 + 0.35 * t;
      const cw = big ? 22 : 16;
      const ch = big ? rand(54, 72) : rand(34, 44);
      const gap = 8;
      const totalW = count * cw + (count - 1) * gap;
      obstacles.push({ x: W + 10, w: totalW, h: ch, cw, count });
      const minTime = 0.64 - 0.04 * t;
      const maxTime = 1.35 - 0.55 * t;
      nextSpawnAt = elapsed + (speed * rand(minTime, maxTime) + 120 + totalW) / speed;
    };

    /* ---------- Update ---------- */
    const update = (dt: number) => {
      if (state !== "playing") return;

      elapsed += dt;
      speed = BASE_SPEED + Math.min(distance * 0.028, MAX_EXTRA_SPEED);
      const dist = speed * dt;
      distance += dist;
      score = Math.floor(distance / 10);

      // Dino physics
      if (!dino.onGround) {
        dino.vy += GRAVITY * dt;
        dino.y += dino.vy * dt;
        if (dino.y >= groundY - dino.h) {
          dino.y = groundY - dino.h;
          dino.vy = 0;
          dino.onGround = true;
        }
      }

      // Obstacles
      if (elapsed >= nextSpawnAt) spawnObstacle();
      for (const o of obstacles) o.x -= dist;
      obstacles = obstacles.filter((o) => o.x + o.w > -24);

      // Ground pebbles
      for (const p of pebbles) {
        p.x -= dist;
        if (p.x < -24) {
          p.x = W + rand(0, 240);
          p.y = rand(6, 20);
          p.w = rand(4, 18);
        }
      }

      // Collision (hitbox ignores the tail and a few edge pixels)
      const dx = dino.x + 10;
      const dy = dino.y + 2;
      const dw = dino.w - 12;
      const dh = dino.h - 4;
      for (const o of obstacles) {
        const ox = o.x + 2;
        const oy = groundY - o.h + 2;
        const ow = o.w - 4;
        const oh = o.h - 2;
        if (dx < ox + ow && dx + dw > ox && dy < oy + oh && dy + dh > oy) {
          state = "over";
          overAt = performance.now();
          if (score > high) {
            high = score;
            try {
              localStorage.setItem(HIGH_KEY, String(high));
            } catch {
              /* ignore */
            }
          }
          break;
        }
      }
    };

    /* ---------- Drawing ---------- */
    const drawDino = () => {
      const u = SPRITE_SCALE;
      const x0 = Math.round(dino.x);
      const y0 = Math.round(dino.y);
      let hideLeft = false;
      let hideRight = false;
      if (state === "playing" && dino.onGround) {
        const frame = Math.floor(elapsed * 12) % 2;
        if (frame === 0) hideLeft = true;
        else hideRight = true;
      }
      ctx.fillStyle = colors.fg;
      for (let row = 0; row < DINO_SPRITE.length; row++) {
        const line = DINO_SPRITE[row];
        for (let col = 0; col < line.length; col++) {
          if (line[col] !== "#") continue;
          if (row >= LEG_ROW) {
            if (hideLeft && col < LEG_SPLIT_COL) continue;
            if (hideRight && col >= LEG_SPLIT_COL) continue;
          }
          ctx.fillRect(x0 + col * u, y0 + row * u, u, u);
        }
      }
    };

    const drawCactus = (o: Obstacle) => {
      ctx.fillStyle = colors.fg;
      const gap = 8;
      for (let i = 0; i < o.count; i++) {
        const cx = Math.round(o.x + i * (o.cw + gap));
        const base = groundY;
        const h = o.h;
        const w = o.cw;
        const stemW = Math.max(6, Math.round(w * 0.36));
        const stemX = cx + Math.round((w - stemW) / 2);
        // Main stem
        ctx.fillRect(stemX, Math.round(base - h), stemW, Math.round(h));
        // Left arm
        const armW = Math.max(5, Math.round(w * 0.28));
        const armH = Math.round(h * 0.3);
        ctx.fillRect(cx, Math.round(base - h * 0.62), Math.round(w * 0.4), armW);
        ctx.fillRect(cx, Math.round(base - h * 0.62 - armH + armW), armW, armH);
        // Right arm
        ctx.fillRect(Math.round(cx + w * 0.6), Math.round(base - h * 0.46), Math.round(w * 0.4), armW);
        ctx.fillRect(Math.round(cx + w - armW), Math.round(base - h * 0.46 - armH + armW), armW, armH);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Ground line + pebbles
      ctx.fillStyle = colors.line;
      ctx.fillRect(0, groundY + 1, W, 2);
      for (const p of pebbles) {
        const y = p.y < 12 ? groundY + 8 : groundY + 14;
        ctx.fillRect(Math.round(p.x), y, Math.round(p.w), 2);
        if (p.w > 12) ctx.fillRect(Math.round(p.x + p.w + 4), y, 3, 2);
      }

      // Obstacles
      for (const o of obstacles) drawCactus(o);

      // Dino
      drawDino();

      // Score
      ctx.font = '500 13px "Google Sans Code", ui-monospace, monospace';
      ctx.textBaseline = "top";
      ctx.textAlign = "right";
      const pad = (n: number) => String(Math.min(n, 99999)).padStart(5, "0");
      if (high > 0) {
        ctx.fillStyle = colors.muted;
        ctx.fillText(`HI ${pad(high)}`, W - 96, 18);
      }
      ctx.fillStyle = colors.fg;
      ctx.fillText(pad(score), W - 18, 18);

      // Overlays
      ctx.textAlign = "center";
      if (state === "ready") {
        ctx.font = '500 15px "Google Sans", ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = colors.muted;
        const label = W < 380 ? "Tap to start" : "Press Space or tap to start";
        ctx.fillText(label, W / 2, groundY - 96);
      } else if (state === "over") {
        ctx.font = '600 16px "Google Sans", ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = colors.fg;
        ctx.fillText("GAME OVER", W / 2, groundY - 118);
        ctx.font = '500 14px "Google Sans", ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = colors.muted;
        const label = W < 380 ? "Tap to restart" : "Press Space or tap to restart";
        const pulse = 0.65 + 0.35 * Math.sin((performance.now() / 1000) * 5);
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.fillText(label, W / 2, groundY - 90);
        ctx.restore();
      }
    };

    /* ---------- Loop ---------- */
    const frame = (t: number) => {
      if (!last) last = t;
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      update(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      canvas.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <GameShell title="Dino run" current="dino">
      <div className="mx-auto w-full max-w-4xl">
        <div
          ref={wrapRef}
          className="relative h-[220px] w-full touch-none select-none overflow-hidden rounded-[32px] bg-surface sm:h-[280px]"
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full cursor-pointer"
            aria-label="Dino run game. Press Space, Arrow Up or tap to jump over cacti."
            role="img"
          />
        </div>

        <p className="mt-4 text-center text-sm text-muted">
          Press <span className="font-medium text-fg">Space</span> or{" "}
          <span className="font-medium text-fg">↑</span> to jump. Tap the game on a phone.
        </p>
      </div>
    </GameShell>
  );
}
