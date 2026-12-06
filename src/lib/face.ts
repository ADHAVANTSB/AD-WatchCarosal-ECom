import type { Product } from './data';

const TAU = Math.PI * 2;
const CENTER = 512;

function rgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function background(ctx: CanvasRenderingContext2D, tint: string) {
  const gradient = ctx.createRadialGradient(400, 350, 40, 512, 512, 600);
  gradient.addColorStop(0, '#0a0a0a');
  gradient.addColorStop(0.56, '#050505');
  gradient.addColorStop(1, '#010101');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);

  const bloom = ctx.createRadialGradient(512, 660, 10, 512, 660, 470);
  bloom.addColorStop(0, rgba(tint, 0.055));
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 1024, 1024);

  const glass = ctx.createLinearGradient(0, 0, 1024, 1024);
  glass.addColorStop(0, 'rgba(255,255,255,0.025)');
  glass.addColorStop(0.34, 'rgba(255,255,255,0)');
  glass.addColorStop(0.7, 'rgba(255,255,255,0)');
  glass.addColorStop(1, 'rgba(255,255,255,0.018)');
  ctx.fillStyle = glass;
  ctx.fillRect(0, 0, 1024, 1024);
}

function spaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
) {
  const widths = [...text].map((char) => ctx.measureText(char).width);
  const total =
    widths.reduce((sum, width) => sum + width, 0) +
    tracking * Math.max(0, text.length - 1);
  let cursor = x - total / 2;
  ctx.textAlign = 'left';
  [...text].forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += widths[index] + tracking;
  });
  ctx.textAlign = 'center';
}

function arc(
  ctx: CanvasRenderingContext2D,
  radius: number,
  start: number,
  end: number,
  color: string,
  width: number,
  alpha = 1,
) {
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, radius, start, end);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function ticks(
  ctx: CanvasRenderingContext2D,
  color: string,
  long = 22,
  short = 9,
) {
  for (let index = 0; index < 60; index += 1) {
    const angle = (index / 60) * TAU - Math.PI / 2;
    const major = index % 5 === 0;
    const length = major ? long : short;
    const inner = 420;
    const outer = inner + length;
    ctx.beginPath();
    ctx.moveTo(
      CENTER + Math.cos(angle) * inner,
      CENTER + Math.sin(angle) * inner,
    );
    ctx.lineTo(
      CENTER + Math.cos(angle) * outer,
      CENTER + Math.sin(angle) * outer,
    );
    ctx.strokeStyle = color;
    ctx.lineWidth = major ? 3 : 1.8;
    ctx.globalAlpha = major ? 0.55 : 0.25;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function dateLabel(now: Date) {
  const day = now
    .toLocaleDateString('en-US', { weekday: 'short' })
    .toUpperCase();
  return `${day} ${now.getMonth() + 1}/${now.getDate()}`;
}

function timeParts(now: Date) {
  let hours = now.getHours() % 12;
  if (hours === 0) hours = 12;
  return {
    hours: String(hours),
    minutes: String(now.getMinutes()).padStart(2, '0'),
    seconds: String(now.getSeconds()).padStart(2, '0'),
  };
}

function brandLine(ctx: CanvasRenderingContext2D, color: string, y = 322) {
  ctx.fillStyle = color;
  ctx.font = '500 15px "Helvetica Neue", Arial, sans-serif';
  spaced(ctx, 'ADHAVAN', CENTER, y, 8);
}

function luxury(
  ctx: CanvasRenderingContext2D,
  product: Product,
  now: Date,
  elapsed: number,
) {
  const { accent } = product.colors;
  background(ctx, accent);
  ticks(ctx, '#ffffff');
  arc(ctx, 450, -Math.PI / 2, Math.PI * 1.56, accent, 3, 0.9);
  arc(ctx, 450, Math.PI * 1.56, Math.PI * 1.5 + TAU, '#ffffff', 2, 0.12);
  arc(ctx, 402, 0, TAU, '#ffffff', 1, 0.09);

  brandLine(ctx, 'rgba(255,255,255,0.48)');

  const time = timeParts(now);
  ctx.textBaseline = 'middle';
  ctx.font = '200 230px "Helvetica Neue", Arial, sans-serif';
  const hourWidth = ctx.measureText(time.hours).width;
  ctx.font = '300 78px "Helvetica Neue", Arial, sans-serif';
  const minuteWidth = ctx.measureText(time.minutes).width;
  const total = hourWidth + minuteWidth + 8;
  const start = CENTER - total / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f7f7f4';
  ctx.font = '200 230px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(time.hours, start, 505);
  ctx.font = '300 78px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.76)';
  ctx.fillText(time.minutes, start + hourWidth + 10, 424);

  ctx.textAlign = 'center';
  ctx.font = '400 17px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  spaced(ctx, time.seconds, CENTER + hourWidth / 2 + 7, 570, 2);
  ctx.font = '500 17px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  spaced(ctx, dateLabel(now), CENTER, 600, 4);

  const stats = [
    { label: '62', sub: 'BPM', color: accent },
    { label: '78', sub: 'O2', color: '#53d28a' },
    { label: '4.2k', sub: 'STEP', color: '#7fa9ff' },
  ];
  stats.forEach((stat, index) => {
    const x = CENTER + (index - 1) * 137;
    ctx.beginPath();
    ctx.arc(x, 700, 42, 0, TAU);
    ctx.strokeStyle = rgba(stat.color, 0.72);
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = stat.color;
    ctx.font = '500 17px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(stat.label, x, 695);
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.font = '400 9px "Helvetica Neue", Arial, sans-serif';
    spaced(ctx, stat.sub, x, 716, 1.6);
  });

  const pulse = 0.15 + Math.sin(elapsed * 1.4) * 0.05;
  arc(ctx, 462, -Math.PI / 2 + 0.04, -Math.PI / 2 + 0.13, accent, 11, pulse);
}

function sport(
  ctx: CanvasRenderingContext2D,
  product: Product,
  now: Date,
  elapsed: number,
) {
  const { accent } = product.colors;
  background(ctx, accent);

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff5e5e';
  ctx.font = '400 24px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText('♥ 136', CENTER, 296);

  const centerY = CENTER + 8;
  const rings = [
    { radius: 362, width: 34, color: '#ff5e5e', sweep: 0.9, start: -2.3 },
    { radius: 300, width: 30, color: '#6ef38a', sweep: 0.82, start: -2.02 },
    { radius: 239, width: 26, color: '#52c7ff', sweep: 0.74, start: -1.74 },
  ];
  const breathe = 1 + Math.sin(elapsed * 0.8) * 0.008;
  ctx.lineCap = 'round';

  rings.forEach((ring) => {
    const radius = ring.radius * breathe;
    ctx.beginPath();
    ctx.arc(CENTER, centerY, radius, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,0.055)';
    ctx.lineWidth = ring.width;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(
      CENTER,
      centerY,
      radius,
      ring.start,
      ring.start + TAU * ring.sweep,
    );
    ctx.strokeStyle = ring.color;
    ctx.shadowColor = ring.color;
    ctx.shadowBlur = 18;
    ctx.lineWidth = ring.width;
    ctx.stroke();
    ctx.shadowBlur = 0;
  });
  ctx.lineCap = 'butt';

  const time = timeParts(now);
  ctx.fillStyle = '#f8f8f5';
  ctx.font = '400 218px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(`${time.hours}:${time.minutes}`, CENTER, 478);

  ctx.fillStyle = accent;
  ctx.font = '600 48px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(time.seconds, CENTER, 566);

  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '500 17px "Helvetica Neue", Arial, sans-serif';
  spaced(ctx, dateLabel(now), CENTER, 612, 4);

  const stats = [
    { label: 'MOVE', value: '480 CAL', color: '#ff5e5e', x: CENTER - 150 },
    { label: 'EXERCISE', value: '32 MIN', color: '#6ef38a', x: CENTER },
    { label: 'STAND', value: '10 HRS', color: '#52c7ff', x: CENTER + 150 },
  ];
  stats.forEach((stat) => {
    ctx.beginPath();
    ctx.arc(stat.x, 664, 4, 0, TAU);
    ctx.fillStyle = stat.color;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.font = '500 11px "Helvetica Neue", Arial, sans-serif';
    spaced(ctx, stat.label, stat.x, 686, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '600 13px "Helvetica Neue", Arial, sans-serif';
    spaced(ctx, stat.value, stat.x, 708, 1.4);
  });

  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.font = '500 12px "Helvetica Neue", Arial, sans-serif';
  spaced(ctx, 'ADHAVAN', CENTER, 748, 6);
}

function classic(
  ctx: CanvasRenderingContext2D,
  product: Product,
  now: Date,
) {
  const { accent } = product.colors;
  background(ctx, accent);
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '400 27px Georgia, "Times New Roman", serif';
  numerals.forEach((numeral, index) => {
    const angle = (index / 12) * TAU - Math.PI / 2;
    ctx.fillStyle =
      index === 0 ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.52)';
    ctx.fillText(
      numeral,
      CENTER + Math.cos(angle) * 334,
      CENTER + Math.sin(angle) * 334,
    );
  });
  arc(ctx, 413, -Math.PI / 2, Math.PI * 1.5, '#ffffff', 1, 0.08);
  arc(ctx, 440, -Math.PI / 2, Math.PI * 1.02, accent, 2.6, 0.95);

  brandLine(ctx, 'rgba(255,255,255,0.42)', 344);

  const time = timeParts(now);
  ctx.font = '200 188px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8f8f5';
  ctx.fillText(`${time.hours}:${time.minutes}`, CENTER, 490);

  const day = now
    .toLocaleDateString('en-US', { weekday: 'short' })
    .toUpperCase();
  const label = `${day} ${now.getMonth() + 1}/${now.getDate()}`;
  ctx.font = '600 12px "Helvetica Neue", Arial, sans-serif';
  const width = ctx.measureText(label).width;
  ctx.fillStyle = rgba(accent, 0.85);
  ctx.fillRect(CENTER - width / 2 - 7, 568, width + 14, 27);
  ctx.fillStyle = '#071018';
  ctx.fillText(label, CENTER, 582);

  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.font = '400 12px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('40 MM · STEEL', 276, 704);
  ctx.textAlign = 'right';
  ctx.fillText('SWISS INSPIRED', 748, 704);

  const secondsAngle = (now.getSeconds() / 60) * TAU - Math.PI / 2;
  ctx.beginPath();
  ctx.moveTo(CENTER, CENTER);
  ctx.lineTo(
    CENTER + Math.cos(secondsAngle) * 318,
    CENTER + Math.sin(secondsAngle) * 318,
  );
  ctx.strokeStyle = rgba(accent, 0.65);
  ctx.lineWidth = 1;
  ctx.stroke();
}

function tactical(
  ctx: CanvasRenderingContext2D,
  product: Product,
  now: Date,
  elapsed: number,
) {
  const { accent } = product.colors;
  background(ctx, accent);

  ctx.save();
  ctx.strokeStyle = rgba(accent, 0.1);
  ctx.lineWidth = 1;
  const grid = 64;
  for (let x = 0; x <= 1024; x += grid) {
    ctx.beginPath();
    ctx.moveTo(CENTER + (x - CENTER) * 0.94, 100);
    ctx.lineTo(CENTER + (x - CENTER) * 0.94, 924);
    ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += grid) {
    ctx.beginPath();
    ctx.moveTo(100, CENTER + (y - CENTER) * 0.94);
    ctx.lineTo(924, CENTER + (y - CENTER) * 0.94);
    ctx.stroke();
  }
  ctx.restore();

  const sweep = (elapsed * 0.55) % 1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, 410, -Math.PI / 2, -Math.PI / 2 + TAU * 0.24);
  ctx.lineTo(CENTER, CENTER);
  ctx.closePath();
  const radar = ctx.createRadialGradient(CENTER, CENTER, 0, CENTER, CENTER, 410);
  radar.addColorStop(0, rgba(accent, 0.24));
  radar.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = radar;
  ctx.rotate(sweep * TAU);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = rgba(accent, 0.75);
  ctx.lineWidth = 2;
  ctx.strokeRect(CENTER - 150, 218, 300, 56);
  ctx.fillStyle = accent;
  ctx.font = '600 21px "Courier New", monospace';
  ctx.fillText('207° SW', CENTER, 248);

  const time = timeParts(now);
  ctx.fillStyle = accent;
  ctx.shadowColor = rgba(accent, 0.8);
  ctx.shadowBlur = 22;
  ctx.font = '600 188px "Courier New", monospace';
  ctx.fillText(`${String(now.getHours()).padStart(2, '0')}:${time.minutes}`, CENTER, 472);
  ctx.shadowBlur = 0;
  ctx.font = '400 18px "Courier New", monospace';
  ctx.fillStyle = rgba(accent, 0.72);
  ctx.fillText(`:${time.seconds}`, CENTER + 170, 382);

  ctx.fillStyle = 'rgba(255,255,255,0.58)';
  ctx.font = '500 14px "Courier New", monospace';
  ctx.fillText('MISSION ELAPSED', CENTER, 548);
  ctx.fillStyle = '#f1f1ef';
  ctx.font = '600 27px "Courier New", monospace';
  ctx.fillText('00:02:13', CENTER, 580);

  ctx.fillStyle = rgba(accent, 0.7);
  ctx.font = '400 12px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('25.2048° N  55.2708° E', 300, 690);
  ctx.textAlign = 'right';
  ctx.fillText(dateLabel(now), 724, 690);

  ctx.textAlign = 'center';
  ctx.fillStyle = rgba(accent, 0.65);
  ctx.font = '500 11px "Courier New", monospace';
  ctx.fillText('SAT 98%', 312, 732);
  ctx.fillText('ALT 78 M', 712, 732);
  ctx.fillText('↑ 1.4 M/S', CENTER, 732);
}

function noir(
  ctx: CanvasRenderingContext2D,
  product: Product,
  now: Date,
) {
  const { accent } = product.colors;
  background(ctx, accent);
  arc(ctx, 443, -Math.PI / 2, Math.PI * 1.5, accent, 2, 0.6);
  arc(ctx, 430, 0, TAU, '#ffffff', 0.8, 0.08);

  const time = timeParts(now);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8f8f6';
  ctx.font = '200 232px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(time.hours, CENTER, 462);
  ctx.fillStyle = accent;
  ctx.font = '300 74px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(time.minutes, CENTER + 34, 590);

  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.font = '400 14px "Helvetica Neue", Arial, sans-serif';
  spaced(ctx, dateLabel(now), CENTER, 664, 5);

  const dot = (x: number, y: number, alpha: number) => {
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, TAU);
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fill();
  };
  dot(CENTER - 338, CENTER, 0.5);
  dot(CENTER + 338, CENTER, 0.5);
  dot(CENTER, CENTER - 338, 0.5);

  const breathe = 0.3 + Math.sin(now.getTime() / 1400) * 0.15;
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, 6, 0, TAU);
  ctx.fillStyle = rgba(accent, breathe);
  ctx.fill();
}

export function drawFace(
  ctx: CanvasRenderingContext2D,
  product: Product,
  index: number,
  now: Date,
  elapsed: number,
) {
  ctx.clearRect(0, 0, 1024, 1024);
  if (index === 0) luxury(ctx, product, now, elapsed);
  else if (index === 1) sport(ctx, product, now, elapsed);
  else if (index === 2) classic(ctx, product, now);
  else if (index === 3) tactical(ctx, product, now, elapsed);
  else noir(ctx, product, now);
}
