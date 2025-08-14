
import type { NextApiRequest, NextApiResponse } from 'next';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

function cmToPt(cm: number) {
  return cm * 28.3465;
}

function getSize(format: '20x14.5' | '15.5x15.5') {
  if (format === '15.5x15.5') return { width: cmToPt(15.5), height: cmToPt(15.5) };
  return { width: cmToPt(20), height: cmToPt(14.5) };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { addresses, format } = req.body as { addresses: string[]; format: '20x14.5' | '15.5x15.5' };
  if (!addresses || !Array.isArray(addresses) || addresses.length === 0) {
    return res.status(400).json({ error: 'No addresses provided' });
  }
  const { width, height } = getSize(format || '20x14.5');

  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSize = 14;

  for (const address of addresses) {
    const page = pdfDoc.addPage([width, height]);
    const lines = address.trim().split('\n');
    const textHeight = lines.length * fontSize;
    let y = height / 2 + textHeight / 2;
    for (const line of lines) {
      const textWidth = font.widthOfTextAtSize(line, fontSize);
      const x = (width - textWidth) / 2;
      page.drawText(line, { x, y, size: fontSize, font, color: rgb(0, 0, 0) });
      y -= fontSize;
    }
  }

  const bytes = await pdfDoc.save();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="envelopes.pdf"');
  res.send(Buffer.from(bytes));
}
