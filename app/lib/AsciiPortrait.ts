import { prefersReducedMotion } from "./motion";

const RAMP = "@#S08Xx+=-;:. ";
const INTRO_MS = 1500;

/**
 * Desenha uma foto num canvas. Na entrada ela se forma a partir de caracteres
 * ASCII e, sob o ponteiro, volta a virar ASCII por alguns instantes.
 */
export class AsciiPortrait {
  private readonly reduce = prefersReducedMotion();
  private readonly image = new Image();
  private readonly observer: ResizeObserver;
  private readonly context: CanvasRenderingContext2D | null;

  private started = false;
  private destroyed = false;
  private ready = false;
  private raf = 0;
  private introStart = 0;

  private width = 0;
  private dpr = 1;
  private cellWidth = 8;
  private cellHeight = 12;
  private cols = 0;
  private rows = 0;
  private font = "";
  private base: HTMLCanvasElement | null = null;
  private rgb = new Uint8ClampedArray();
  private lum = new Float32Array();
  private seed = new Float32Array();
  private heat = new Float32Array();

  private pointerX = -9999;
  private pointerY = -9999;
  private hover = 0;
  private hoverTarget = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    src: string,
    private readonly onFail: () => void,
  ) {
    this.context = canvas.getContext("2d");
    this.observer = new ResizeObserver(() => {
      if (!this.started) return;
      this.layout();
      this.kick();
    });
    this.observer.observe(canvas);

    this.image.onload = () => {
      // Espera a fonte mono, usada para desenhar os caracteres.
      document.fonts.ready.then(() => this.start());
    };
    this.image.onerror = () => {
      if (!this.destroyed) this.onFail();
    };
    this.image.src = src;
  }

  move(x: number, y: number) {
    this.pointerX = x;
    this.pointerY = y;
    this.hoverTarget = 1;
    this.kick();
  }

  leave() {
    this.hoverTarget = 0;
    this.kick();
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.observer.disconnect();
  }

  private start() {
    if (this.destroyed) return;
    if (!this.context) {
      this.onFail();
      return;
    }
    this.started = true;
    this.introStart = performance.now();
    this.layout();
    this.kick();
  }

  private layout() {
    const { width, height } = this.canvas.getBoundingClientRect();
    if (!width || !height) return;

    const { image, canvas } = this;
    this.width = width;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.cellWidth = width < 420 ? 6 : 8;
    this.cellHeight = Math.round(this.cellWidth * 1.45);
    this.cols = Math.ceil(width / this.cellWidth);
    this.rows = Math.ceil(height / this.cellHeight);
    canvas.width = Math.round(width * this.dpr);
    canvas.height = Math.round(height * this.dpr);

    // Recorte central da foto, como object-fit: cover com 5% de zoom.
    const scale = Math.max(width / image.width, height / image.height) * 1.05;
    const cropWidth = width / scale;
    const cropHeight = height / scale;
    const cropX = (image.width - cropWidth) / 2;
    const cropY = (image.height - cropHeight) / 2;

    const base = document.createElement("canvas");
    base.width = canvas.width;
    base.height = canvas.height;
    base
      .getContext("2d")
      ?.drawImage(image, cropX, cropY, cropWidth, cropHeight, 0, 0, base.width, base.height);
    this.base = base;

    // Uma amostra de cor por célula de caractere.
    const sample = document.createElement("canvas");
    sample.width = this.cols;
    sample.height = this.rows;
    const sampleContext = sample.getContext("2d");
    if (!sampleContext) {
      this.onFail();
      return;
    }
    sampleContext.drawImage(
      image,
      cropX,
      cropY,
      (this.cols * this.cellWidth) / scale,
      (this.rows * this.cellHeight) / scale,
      0,
      0,
      this.cols,
      this.rows,
    );
    const pixels = sampleContext.getImageData(0, 0, this.cols, this.rows).data;

    const count = this.cols * this.rows;
    this.rgb = new Uint8ClampedArray(count * 3);
    this.lum = new Float32Array(count);
    this.seed = new Float32Array(count);
    this.heat = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = pixels[i * 4];
      const g = pixels[i * 4 + 1];
      const b = pixels[i * 4 + 2];
      this.rgb[i * 3] = r;
      this.rgb[i * 3 + 1] = g;
      this.rgb[i * 3 + 2] = b;
      this.lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      this.seed[i] = Math.random();
    }

    this.font = `${Math.round(this.cellHeight * 0.82)}px ${getComputedStyle(canvas).fontFamily}`;
    this.ready = true;
  }

  private kick() {
    if (this.raf || !this.ready || this.destroyed) return;
    this.raf = requestAnimationFrame((time) => this.frame(time));
  }

  /** Aquece as células em volta do ponteiro; o calor decide o quanto viram ASCII. */
  private heatAroundPointer(radius: number) {
    const { cellWidth: cw, cellHeight: ch, pointerX, pointerY } = this;
    const firstCol = Math.max(0, Math.floor((pointerX - radius) / cw));
    const lastCol = Math.min(this.cols - 1, Math.ceil((pointerX + radius) / cw));
    const firstRow = Math.max(0, Math.floor((pointerY - radius) / ch));
    const lastRow = Math.min(this.rows - 1, Math.ceil((pointerY + radius) / ch));
    for (let row = firstRow; row <= lastRow; row++) {
      for (let col = firstCol; col <= lastCol; col++) {
        const distance = Math.hypot(
          col * cw + cw / 2 - pointerX,
          row * ch + ch / 2 - pointerY,
        );
        if (distance >= radius) continue;
        const k = 1 - distance / radius;
        const i = row * this.cols + col;
        this.heat[i] = Math.max(this.heat[i], k * k * (3 - 2 * k));
      }
    }
  }

  private frame(time: number) {
    this.raf = 0;
    const { context: ctx, base, cellWidth: cw, cellHeight: ch, cols } = this;
    if (!ctx || !base) return;

    this.hover += (this.hoverTarget - this.hover) * 0.3;
    const intro = this.reduce ? 1 : Math.min(1, (time - this.introStart) / INTRO_MS);
    const radius = Math.min(150, this.width * 0.28) * this.hover;
    if (radius > 1) this.heatAroundPointer(radius);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.font = this.font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const last = RAMP.length - 1;
    let hot = false;
    for (let i = 0; i < this.heat.length; i++) {
      this.heat[i] *= 0.968;
      const heat = this.heat[i];
      if (heat > 0.02) hot = true;
      const introAmount =
        intro < 1 ? Math.min(1, Math.max(0, (this.seed[i] - intro) / 0.15)) : 0;
      const amount = Math.max(heat, introAmount);
      if (amount < 0.02) continue;

      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = col * cw;
      const y = row * ch;
      const r = this.rgb[i * 3];
      const g = this.rgb[i * 3 + 1];
      const b = this.rgb[i * 3 + 2];
      const light = this.lum[i] > 0.5;

      ctx.globalAlpha = Math.min(1, amount * 2.2);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, cw, ch);

      let index = Math.round((light ? 1 - this.lum[i] : this.lum[i]) * last * 0.9);
      if (!this.reduce) {
        index += Math.round(Math.sin((col + row) * 0.35 - time / 120) * 2 * amount);
        if (this.seed[i] < amount * 0.3 && Math.random() < 0.4) {
          index = Math.floor(Math.random() * last);
        }
      }
      index = Math.max(0, Math.min(last, index));
      if (index === last) continue; // espaço em branco

      const tone = (channel: number) =>
        Math.floor(light ? channel * 0.5 : channel + (255 - channel) * 0.55);
      ctx.globalAlpha = Math.min(1, amount * 1.6);
      ctx.fillStyle = `rgb(${tone(r)},${tone(g)},${tone(b)})`;
      ctx.fillText(RAMP[index], x + cw / 2, y + ch / 2);
    }
    ctx.globalAlpha = 1;

    const settling = Math.abs(this.hoverTarget - this.hover) > 0.01;
    if (intro < 1 || hot || settling || this.hoverTarget > 0) this.kick();
  }
}
