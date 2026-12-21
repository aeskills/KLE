/**
 * Client-side PNG Certificate Generator (1600x1000).
 * Composites student name, school, class/section, and awarded date directly onto
 * assets/img/certificate-template.png using the exact original Adobe Express for Education
 * Creative Activity certificate design, fonts, colours, and coordinates.
 */

const TEMPLATE_URL = new URL('../../assets/img/certificate-template.png', import.meta.url).href;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load certificate template image.'));
    img.src = src;
  });
}

export async function renderCertificatePng({
  student,
  school,
  studentClass,
  section = '',
  issuedAt
}) {
  const W = 1600;
  const H = 1000;

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with system fallback fonts if offline
    }
  }

  const templateImg = await loadImage(TEMPLATE_URL);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Draw exact base certificate design (banners, pencil art, headings, rule, body copy)
  ctx.drawImage(templateImg, 0, 0, W, H);

  // 2. Dynamic Student Name (exact match: Bold Italic Georgia, #1E1B4B, centered above rule)
  const cleanName = String(student || '').trim();
  let nameSize = 58;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1E1B4B';
  ctx.font = `italic 700 ${nameSize}px Georgia, "Times New Roman", serif`;
  while (ctx.measureText(cleanName).width > 740 && nameSize > 32) {
    nameSize -= 2;
    ctx.font = `italic 700 ${nameSize}px Georgia, "Times New Roman", serif`;
  }
  ctx.fillText(cleanName, 800, 542);

  // 3. Dynamic School, Class & Section (exact match: #334155 sans-serif, centered below rule)
  const cleanSchool = String(school || '').trim();
  const cleanClass = String(studentClass || '').trim();
  const cleanSection = String(section || '').trim();
  const classPart = cleanSection ? `${cleanClass}-${cleanSection}` : cleanClass;
  const schoolLine = [cleanSchool, classPart].filter(Boolean).join(', ');

  let schoolSize = 25;
  ctx.fillStyle = '#334155';
  ctx.font = `500 ${schoolSize}px "Segoe UI", Outfit, -apple-system, BlinkMacSystemFont, sans-serif`;
  while (ctx.measureText(schoolLine).width > 1160 && schoolSize > 17) {
    schoolSize -= 1;
    ctx.font = `500 ${schoolSize}px "Segoe UI", Outfit, -apple-system, BlinkMacSystemFont, sans-serif`;
  }
  ctx.fillText(schoolLine, 800, 626);

  // 4. Dynamic Awarded Date (exact match: bold #FFFFFF sans-serif, right-aligned on bottom bar)
  const dateText = `The certificate is awarded on: ${String(issuedAt || '').trim()}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Segoe UI", Outfit, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(dateText, 1534, 919);

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  return { dataUrl, blob };
}

export function downloadPngBlob(blob, dataUrl, filename) {
  const link = document.createElement('a');
  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
    return;
  }
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
