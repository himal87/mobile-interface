import { CONSTANTS, type FloatingText, type Particle } from './types';
import { drawStickman } from './animation';
import type { Fighter } from './fighter';

export interface RenderState {
  p1: Fighter;
  p2: Fighter;
  wallLeft: number;
  wallRight: number;
  leftWallFlash: number;
  rightWallFlash: number;
  particles: Particle[];
  floatingTexts: FloatingText[];
  shakeX: number;
  shakeY: number;
  cameraX: number;
  cameraZoom: number;
  impactFlashAlpha: number;
  cinematicBars: number; // 0..1 letterbox during Cinematic Tornado Kick KO
  time: number;
}

export class ArenaRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 1200;
  private height = 620;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D canvas context');
    this.ctx = ctx;
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(300, Math.floor(rect.width));
    this.height = Math.max(200, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
  }

  render(state: RenderState): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // Clear canvas with warm dojo ivory base
    ctx.fillStyle = '#e9e0d2';
    ctx.fillRect(0, 0, this.width, this.height);

    // Compute responsive world-to-screen transform so full arena fits cleanly on portrait, landscape, & desktop
    const isPortrait = this.height > this.width * 1.05;
    const baseScaleX = this.width / CONSTANTS.WORLD_WIDTH;
    const baseScaleY = this.height / CONSTANTS.WORLD_HEIGHT;
    const baseScale = isPortrait
      ? Math.max(baseScaleX * 1.32, Math.min(baseScaleY * 0.72, baseScaleX * 1.55))
      : Math.min(baseScaleX, baseScaleY);

    const scale = baseScale * state.cameraZoom;

    // Anchor ground cleanly above bottom edge (slightly higher on portrait to keep fighters centered nicely)
    const groundScreenRatio = isPortrait ? 0.76 : 0.84;
    const worldCenterX = state.cameraX;
    const offsetX = this.width * 0.5 - worldCenterX * scale + state.shakeX;
    const offsetY = this.height * groundScreenRatio - CONSTANTS.GROUND_Y * scale + state.shakeY;

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    this.drawDojoBackground(ctx, state);
    this.drawArenaWalls(ctx, state);
    this.drawDojoFloor(ctx, state);
    this.drawFighterShadows(ctx, state.p1, state.p2);
    this.drawFighters(ctx, state.p1, state.p2);
    this.drawParticles(ctx, state.particles);
    this.drawFloatingTexts(ctx, state.floatingTexts);

    ctx.restore();

    // Screen-space impact flash (for Tornado Kick & wall crash)
    if (state.impactFlashAlpha > 0.005) {
      ctx.fillStyle = `rgba(255, 250, 235, ${Math.min(0.65, state.impactFlashAlpha)})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // Subtle cinematic letterbox bars during Tornado Kick Knockout
    if (state.cinematicBars > 0.01) {
      const barH = Math.round(this.height * 0.085 * state.cinematicBars);
      ctx.fillStyle = '#0e0b0a';
      ctx.fillRect(0, 0, this.width, barH);
      ctx.fillRect(0, this.height - barH, this.width, barH);
    }

    ctx.restore();
  }

  private drawDojoBackground(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const pad = 420;
    const bgLeft = -pad;
    const bgTop = -280;
    const bgW = CONSTANTS.WORLD_WIDTH + pad * 2;
    const bgH = CONSTANTS.GROUND_Y - bgTop;

    // Warm parchment dojo wall gradient
    const wallGrad = ctx.createLinearGradient(0, bgTop, 0, CONSTANTS.GROUND_Y);
    wallGrad.addColorStop(0, '#f7f3eb');
    wallGrad.addColorStop(0.65, '#ede4d5');
    wallGrad.addColorStop(1, '#dfd2be');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(bgLeft, bgTop, bgW, bgH);

    // Subtle shoji sliding screen grid lines
    ctx.strokeStyle = 'rgba(130, 102, 74, 0.14)';
    ctx.lineWidth = 3;
    const panelStart = 120;
    const panelEnd = CONSTANTS.WORLD_WIDTH - 120;
    const panelTop = 95;
    const panelBottom = CONSTANTS.GROUND_Y - 46;

    // Vertical shoji mullions
    for (let x = panelStart; x <= panelEnd; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, panelTop);
      ctx.lineTo(x, panelBottom);
      ctx.stroke();
    }
    // Horizontal shoji rails
    for (let y = panelTop; y <= panelBottom; y += 78) {
      ctx.beginPath();
      ctx.moveTo(panelStart, y);
      ctx.lineTo(panelEnd, y);
      ctx.stroke();
    }

    // Minimalist calligraphy enso brush ring emblem centered behind the fighters
    const cx = CONSTANTS.WORLD_WIDTH * 0.5;
    const cy = 278;
    ctx.save();
    ctx.strokeStyle = 'rgba(92, 68, 48, 0.11)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 94, -0.35, Math.PI * 1.82);
    ctx.stroke();
    ctx.restore();

    // Horizontal dark wood wainscot trim just above floor
    ctx.fillStyle = '#573f2c';
    ctx.fillRect(bgLeft, CONSTANTS.GROUND_Y - 46, bgW, 46);
    ctx.fillStyle = '#3c2a1d';
    ctx.fillRect(bgLeft, CONSTANTS.GROUND_Y - 48, bgW, 5);

    // Top wooden ceiling beam
    ctx.fillStyle = '#4e3726';
    ctx.fillRect(bgLeft, 76, bgW, 20);
    ctx.fillStyle = '#37261a';
    ctx.fillRect(bgLeft, 94, bgW, 4);

    // Subtle soft ambient vignette from top corners
    const vig = ctx.createRadialGradient(
      cx,
      300,
      260,
      cx,
      300,
      780
    );
    vig.addColorStop(0, 'rgba(255,255,255,0)');
    vig.addColorStop(1, 'rgba(54, 38, 24, 0.18)');
    ctx.fillStyle = vig;
    ctx.fillRect(bgLeft, bgTop, bgW, bgH);

    // Subtle closing-wall danger tint on floor edges when walls narrow
    if (state.wallLeft > CONSTANTS.BASE_WALL_LEFT + 2) {
      ctx.fillStyle = 'rgba(220, 60, 40, 0.08)';
      ctx.fillRect(bgLeft, 96, state.wallLeft - bgLeft, CONSTANTS.GROUND_Y - 96);
      ctx.fillRect(state.wallRight, 96, bgLeft + bgW - state.wallRight, CONSTANTS.GROUND_Y - 96);
    }
  }

  private drawArenaWalls(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const drawPillar = (edgeX: number, isLeft: boolean, flash: number) => {
      const pillarW = 46;
      const x = isLeft ? edgeX - pillarW : edgeX;
      const topY = 76;
      const h = CONSTANTS.GROUND_Y - topY + 24;

      // Solid dark hardwood pillar body
      const grad = ctx.createLinearGradient(x, 0, x + pillarW, 0);
      if (isLeft) {
        grad.addColorStop(0, '#2a1d14');
        grad.addColorStop(0.75, '#4b3423');
        grad.addColorStop(1, '#684a33');
      } else {
        grad.addColorStop(0, '#684a33');
        grad.addColorStop(0.25, '#4b3423');
        grad.addColorStop(1, '#2a1d14');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, topY, pillarW, h);

      // Metallic boundary impact trim strip along the inner arena face
      const innerX = isLeft ? edgeX - 7 : edgeX;
      ctx.fillStyle = flash > 0.05 ? '#fff3c4' : '#8a7662';
      ctx.fillRect(innerX, topY, 7, CONSTANTS.GROUND_Y - topY);

      // Horizontal iron brackets on pillar
      ctx.fillStyle = '#241b15';
      for (const by of [140, 290, 440]) {
        ctx.fillRect(x - 2, by, pillarW + 4, 14);
      }

      // Impact glow when a fighter slams into the wall
      if (flash > 0.01) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, flash);
        const glowX = edgeX;
        const rg = ctx.createRadialGradient(glowX, CONSTANTS.GROUND_Y - 120, 10, glowX, CONSTANTS.GROUND_Y - 120, 150);
        rg.addColorStop(0, 'rgba(255, 240, 180, 0.95)');
        rg.addColorStop(0.45, 'rgba(255, 130, 50, 0.45)');
        rg.addColorStop(1, 'rgba(255, 100, 30, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(glowX - 150, topY, 300, CONSTANTS.GROUND_Y - topY);
        ctx.restore();
      }
    };

    drawPillar(state.wallLeft, true, state.leftWallFlash);
    drawPillar(state.wallRight, false, state.rightWallFlash);
  }

  private drawDojoFloor(ctx: CanvasRenderingContext2D, state: RenderState): void {
    const pad = 420;
    const floorLeft = -pad;
    const floorW = CONSTANTS.WORLD_WIDTH + pad * 2;
    const floorH = 380;

    // Polished hardwood floor
    const floorGrad = ctx.createLinearGradient(0, CONSTANTS.GROUND_Y, 0, CONSTANTS.GROUND_Y + 140);
    floorGrad.addColorStop(0, '#c89f6d');
    floorGrad.addColorStop(0.18, '#b98d59');
    floorGrad.addColorStop(1, '#8d653c');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(floorLeft, CONSTANTS.GROUND_Y, floorW, floorH);

    // Subtle wooden plank lines
    ctx.strokeStyle = 'rgba(72, 46, 24, 0.2)';
    ctx.lineWidth = 2;
    for (let y = CONSTANTS.GROUND_Y + 26; y < CONSTANTS.GROUND_Y + 160; y += 28) {
      ctx.beginPath();
      ctx.moveTo(floorLeft, y);
      ctx.lineTo(floorLeft + floorW, y);
      ctx.stroke();
    }

    // Center dojo duel line marker
    ctx.fillStyle = 'rgba(65, 42, 22, 0.35)';
    ctx.fillRect(CONSTANTS.WORLD_WIDTH * 0.5 - 3, CONSTANTS.GROUND_Y + 3, 6, 18);

    // Crisp ground contact horizon line
    ctx.fillStyle = '#3a2718';
    ctx.fillRect(state.wallLeft, CONSTANTS.GROUND_Y - 2, state.wallRight - state.wallLeft, 5);
  }

  private drawFighterShadows(ctx: CanvasRenderingContext2D, p1: Fighter, p2: Fighter): void {
    for (const f of [p1, p2]) {
      const heightAboveGround = Math.max(0, CONSTANTS.GROUND_Y - f.y);
      const scale = Math.max(0.35, 1 - heightAboveGround / 360);
      const rx = (f.state === 'koGround' ? 54 : 30) * scale;
      const ry = 7 * scale;
      ctx.save();
      ctx.fillStyle = `rgba(38, 25, 14, ${0.26 * scale})`;
      ctx.beginPath();
      ctx.ellipse(f.x, CONSTANTS.GROUND_Y + 3, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawFighters(ctx: CanvasRenderingContext2D, p1: Fighter, p2: Fighter): void {
    // Draw attacking fighter on top
    const order = p1.isAttacking() && !p2.isAttacking() ? [p2, p1] : [p1, p2];

    for (const f of order) {
      // Draw dodge / Tornado Kick motion afterimages
      for (const ghost of f.afterimages) {
        drawStickman(
          ctx,
          ghost.x,
          ghost.y,
          ghost.facing,
          ghost.pose,
          ghost.color,
          ghost.color,
          ghost.alpha * 0.65,
          0,
          false
        );
      }

      // Draw circular Tornado Kick wind ribbon during spin
      if (f.state === 'tornadoKick' && f.stateDuration > 0) {
        const progress = f.stateTime / f.stateDuration;
        if (progress >= 0.22 && progress <= 0.78) {
          this.drawTornadoSwirl(ctx, f, progress);
        }
      }

      // Draw the fighter
      drawStickman(
        ctx,
        f.x,
        f.y,
        f.facing,
        f.pose,
        f.primaryColor,
        f.backLimbColor,
        1,
        f.hitFlash,
        f.state === 'block'
      );
    }
  }

  private drawTornadoSwirl(ctx: CanvasRenderingContext2D, f: Fighter, progress: number): void {
    const cx = f.x;
    const cy = f.y - 68;
    const alpha = Math.sin(((progress - 0.22) / 0.56) * Math.PI);
    const rot = progress * Math.PI * 5 * f.facing;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = Math.max(0, Math.min(0.85, alpha));

    // Outer sweeping circular motion arc
    ctx.strokeStyle = f.glowColor;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(0, 0, 88, 28, -0.12 * f.facing, rot, rot + Math.PI * 1.45);
    ctx.stroke();

    // Inner bright white wind streak
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(0, -10, 68, 20, 0.1 * f.facing, rot + 1.2, rot + Math.PI * 2.2);
    ctx.stroke();

    ctx.restore();
  }

  private drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]): void {
    for (const p of particles) {
      const t = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha * (1 - t));

      if (p.type === 'ring') {
        const radius = p.size + (p.maxRadius ?? 80) * t;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, 6 * (1 - t));
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.type === 'slash') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle ?? 0);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(2, p.size * (1 - t));
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-42, 0);
        ctx.lineTo(42, 0);
        ctx.stroke();
      } else if (p.type === 'splinter') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle ?? 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 1.3, -p.size * 0.35, p.size * 2.6, p.size * 0.7);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.5, p.size * (1 - t * 0.5)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawFloatingTexts(ctx: CanvasRenderingContext2D, texts: FloatingText[]): void {
    for (const ft of texts) {
      const t = 1 - ft.life / ft.maxLife;
      const alpha = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${ft.size}px "Bangers", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = 'rgba(20, 14, 10, 0.85)';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}
