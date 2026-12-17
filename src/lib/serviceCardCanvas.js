const cardCache = new Map();

export function createServiceCardImage(service) {
  if (typeof window === 'undefined') return '';
  if (cardCache.has(service.slug)) {
    return cardCache.get(service.slug);
  }

  const width = 1200;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Deep obsidian base
  ctx.fillStyle = '#09090d';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  const step = 80;
  for (let x = 0; x <= width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Soft studio spotlight
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    40,
    width * 0.5,
    height * 0.5,
    680
  );
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
  glow.addColorStop(1, 'rgba(9, 9, 13, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Crisp outer frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, width - 64, height - 64);

  // Top index number
  ctx.fillStyle = '#71717a';
  ctx.textAlign = 'center';
  ctx.font = '600 26px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`SERVICE  ${service.code}`, width / 2, 195);

  // Thin center accent rule
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 48, 228);
  ctx.lineTo(width / 2 + 48, 228);
  ctx.stroke();

  // Large, bold centered service title
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 84px system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  const words = service.title.split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > width - 180) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const lineHeight = 98;
  const blockHeight = lines.length * lineHeight;
  let startY = height / 2 - blockHeight / 2 + 78;

  for (const line of lines.slice(0, 3)) {
    ctx.fillText(line, width / 2, startY);
    startY += lineHeight;
  }

  // Minimal bottom brand signature
  ctx.fillStyle = '#71717a';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('SYNTHCRAFT ENGINEERING', width / 2, height - 86);
  ctx.textAlign = 'left';

  const url = canvas.toDataURL('image/png');
  cardCache.set(service.slug, url);
  return url;
}