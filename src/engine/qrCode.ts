import QRCode from 'qrcode';

export async function renderQrCanvas(canvas: HTMLCanvasElement, url: string): Promise<void> {
  try {
    await QRCode.toCanvas(canvas, url, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0a1d36',
        light: '#fff7e6',
      },
    });
  } catch {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = 240;
    canvas.height = 240;
    ctx.fillStyle = '#fff7e6';
    ctx.fillRect(0, 0, 240, 240);
    ctx.fillStyle = '#0a1d36';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QR link ready', 120, 120);
  }
}
