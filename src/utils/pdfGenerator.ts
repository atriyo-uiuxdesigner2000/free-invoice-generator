import { jsPDF } from 'jspdf';
import { BusinessProfile, CurrencyCode, InvoiceData } from '../types/invoice';
import {
  CURRENCIES,
  buildPdfDownloadFilename,
  calculateInvoiceTotals,
  formatDisplayDate,
  formatQuantity,
} from './format';

interface RasterizedLogo {
  dataUrl: string;
  widthMm: number;
  heightMm: number;
}

function sanitizePdfText(value: string): string {
  if (!value) return '';
  return value
    .replace(/\u20B9/g, 'INR ')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '*')
    .replace(/\u00A0/g, ' ');
}

function formatPdfCurrency(amount: number, currency: CurrencyCode): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const config = CURRENCIES[currency] ?? CURRENCIES.USD;

  let formattedNumber: string;
  try {
    formattedNumber = new Intl.NumberFormat(config.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeAmount);
  } catch {
    formattedNumber = safeAmount.toFixed(2);
  }

  const prefixMap: Record<CurrencyCode, string> = {
    INR: 'INR ',
    USD: '$',
    EUR: 'EUR ',
    GBP: '£',
    AUD: 'A$',
    CAD: 'C$',
  };

  const prefix = prefixMap[currency] ?? '$';
  if (safeAmount < 0) {
    return `-${prefix}${formattedNumber.replace(/^-/, '')}`;
  }
  return `${prefix}${formattedNumber}`;
}

async function rasterizeLogoForPdf(logoDataUrl: string): Promise<RasterizedLogo | null> {
  if (!logoDataUrl || typeof window === 'undefined') return null;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const naturalW = img.naturalWidth || img.width;
        const naturalH = img.naturalHeight || img.height;
        if (!naturalW || !naturalH) {
          resolve(null);
          return;
        }

        const maxW = 42;
        const maxH = 15;
        const ratio = Math.min(maxW / naturalW, maxH / naturalH);
        const widthMm = naturalW * ratio;
        const heightMm = naturalH * ratio;

        const scale = 3;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(naturalW * scale));
        canvas.height = Math.max(1, Math.round(naturalH * scale));

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const pngDataUrl = canvas.toDataURL('image/png');
        resolve({ dataUrl: pngDataUrl, widthMm, heightMm });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = logoDataUrl;
  });
}

export async function generateInvoicePdf(
  invoice: InvoiceData,
  business: BusinessProfile
): Promise<string> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const marginTop = 15;
  const marginBottom = 15;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  const rightEdge = pageWidth - marginX; // 196mm

  const colorInk: [number, number, number] = [30, 36, 43];
  const colorMuted: [number, number, number] = [75, 85, 99];
  const colorSubtle: [number, number, number] = [107, 114, 128];
  const colorTeal: [number, number, number] = [47, 122, 120];
  const colorRule: [number, number, number] = [229, 231, 235];
  const colorTableHeaderRule: [number, number, number] = [209, 213, 219];
  const colorRowRule: [number, number, number] = [243, 244, 246];

  let y = marginTop;

  const ensureSpace = (neededHeight: number): boolean => {
    if (y + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
      return true;
    }
    return false;
  };

  const totals = calculateInvoiceTotals(invoice);

  // ── 1. Top Header: Business Info (Left) & Document Title + Meta (Right) ──
  const leftStartY = y;
  let leftY = leftStartY;
  const leftColWidth = 100;

  if (business.logoDataUrl) {
    const logo = await rasterizeLogoForPdf(business.logoDataUrl);
    if (logo) {
      doc.addImage(logo.dataUrl, 'PNG', marginX, leftY, logo.widthMm, logo.heightMm);
      leftY += logo.heightMm + 3.5;
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...colorInk);
  const bizNameLines = doc.splitTextToSize(
    sanitizePdfText(business.name || 'Your Business Name'),
    leftColWidth
  ) as string[];
  doc.text(bizNameLines, marginX, leftY + 4);
  leftY += bizNameLines.length * 5.2 + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...colorMuted);

  if (business.taxId) {
    const taxLines = doc.splitTextToSize(
      sanitizePdfText(`Tax ID: ${business.taxId}`),
      leftColWidth
    ) as string[];
    doc.text(taxLines, marginX, leftY + 3);
    leftY += taxLines.length * 4 + 0.8;
  }

  if (business.address) {
    const addrLines = doc.splitTextToSize(
      sanitizePdfText(business.address),
      leftColWidth
    ) as string[];
    doc.text(addrLines, marginX, leftY + 3);
    leftY += addrLines.length * 4 + 0.8;
  }

  if (business.email) {
    const emailLines = doc.splitTextToSize(
      sanitizePdfText(business.email),
      leftColWidth
    ) as string[];
    doc.text(emailLines, marginX, leftY + 3);
    leftY += emailLines.length * 4 + 0.5;
  }

  if (business.phone) {
    const phoneLines = doc.splitTextToSize(
      sanitizePdfText(business.phone),
      leftColWidth
    ) as string[];
    doc.text(phoneLines, marginX, leftY + 3);
    leftY += phoneLines.length * 4;
  }

  // Right Header: Document Title & Metadata
  let rightY = leftStartY;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...colorInk);
  const docTitleText = sanitizePdfText(invoice.documentTitle || 'INVOICE');
  doc.text(docTitleText, rightEdge, rightY + 5.5, { align: 'right' });
  rightY += 12;

  const metaRows = [
    { label: 'Number', value: sanitizePdfText(invoice.invoiceNumber || '-') },
    { label: 'Issue Date', value: sanitizePdfText(formatDisplayDate(invoice.issueDate)) },
    { label: 'Due Date', value: sanitizePdfText(formatDisplayDate(invoice.dueDate)) },
  ];

  doc.setFontSize(8.5);
  metaRows.forEach((row) => {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colorSubtle);
    doc.text(row.label, rightEdge - 34, rightY, { align: 'right' });
    doc.setFont('helvetica', row.label === 'Number' ? 'bold' : 'normal');
    doc.setTextColor(...colorInk);
    doc.text(row.value, rightEdge, rightY, { align: 'right' });
    rightY += 4.8;
  });

  y = Math.max(leftY, rightY) + 6;
  doc.setDrawColor(...colorRule);
  doc.setLineWidth(0.3);
  doc.line(marginX, y, rightEdge, y);
  y += 7;

  // ── 2. Bill To (Left) & Amount Due Summary (Right) ──
  const billStartY = y;
  let billLeftY = billStartY;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...colorSubtle);
  doc.text('Bill To', marginX, billLeftY);
  billLeftY += 4.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...colorInk);
  const clientNameLines = doc.splitTextToSize(
    sanitizePdfText(invoice.clientName || 'Client Name'),
    108
  ) as string[];
  doc.text(clientNameLines, marginX, billLeftY);
  billLeftY += clientNameLines.length * 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...colorMuted);

  if (invoice.clientTaxId) {
    const cTaxLines = doc.splitTextToSize(
      sanitizePdfText(`Tax ID: ${invoice.clientTaxId}`),
      108
    ) as string[];
    doc.text(cTaxLines, marginX, billLeftY + 1);
    billLeftY += cTaxLines.length * 4 + 0.8;
  }

  if (invoice.clientAddress) {
    const cAddrLines = doc.splitTextToSize(
      sanitizePdfText(invoice.clientAddress),
      108
    ) as string[];
    doc.text(cAddrLines, marginX, billLeftY + 1);
    billLeftY += cAddrLines.length * 4 + 0.8;
  }

  if (invoice.clientEmail) {
    const cEmailLines = doc.splitTextToSize(
      sanitizePdfText(invoice.clientEmail),
      108
    ) as string[];
    doc.text(cEmailLines, marginX, billLeftY + 1);
    billLeftY += cEmailLines.length * 4 + 0.5;
  }

  if (invoice.clientPhone) {
    const cPhoneLines = doc.splitTextToSize(
      sanitizePdfText(invoice.clientPhone),
      108
    ) as string[];
    doc.text(cPhoneLines, marginX, billLeftY + 1);
    billLeftY += cPhoneLines.length * 4;
  }

  let billRightY = billStartY + 2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...colorSubtle);
  doc.text(`Amount Due (${invoice.currency})`, rightEdge, billRightY, {
    align: 'right',
  });
  billRightY += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(...colorTeal);
  doc.text(formatPdfCurrency(totals.grandTotal, invoice.currency), rightEdge, billRightY, {
    align: 'right',
  });

  y = Math.max(billLeftY, billRightY) + 6;
  doc.setDrawColor(...colorRule);
  doc.setLineWidth(0.3);
  doc.line(marginX, y, rightEdge, y);
  y += 7;

  // ── 3. Line Items Table ──
  const qtyColLabel = invoice.billingMode === 'hours' ? 'Hours' : 'Qty';
  const rateColLabel = invoice.billingMode === 'hours' ? 'Rate' : 'Price';

  const descColWidth = 98;
  const qtyColX = marginX + descColWidth + 20;
  const rateColX = qtyColX + 30;
  const amountColX = rightEdge;

  const drawTableHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...colorMuted);
    doc.text('Description', marginX, y);
    doc.text(qtyColLabel, qtyColX, y, { align: 'right' });
    doc.text(rateColLabel, rateColX, y, { align: 'right' });
    doc.text('Amount', amountColX, y, { align: 'right' });
    y += 2.5;
    doc.setDrawColor(...colorTableHeaderRule);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, rightEdge, y);
    y += 5;
  };

  drawTableHeader();

  invoice.items.forEach((item, index) => {
    const qty = Number.isFinite(item.quantity) ? item.quantity : 0;
    const rate = Number.isFinite(item.rate) ? item.rate : 0;
    const lineTotal = qty * rate;

    const descText = sanitizePdfText(item.description || 'Line item description');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const wrappedDesc = doc.splitTextToSize(descText, descColWidth) as string[];
    const rowTextHeight = Math.max(1, wrappedDesc.length) * 4.3;
    const rowTotalHeight = rowTextHeight + 5;

    if (ensureSpace(rowTotalHeight)) {
      drawTableHeader();
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...colorInk);
    doc.text(wrappedDesc, marginX, y);

    doc.setTextColor(...colorMuted);
    doc.text(formatQuantity(qty), qtyColX, y, { align: 'right' });
    doc.text(formatPdfCurrency(rate, invoice.currency), rateColX, y, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colorInk);
    doc.text(formatPdfCurrency(lineTotal, invoice.currency), amountColX, y, {
      align: 'right',
    });

    y += rowTextHeight + 1.5;

    if (index < invoice.items.length - 1) {
      doc.setDrawColor(...colorRowRule);
      doc.setLineWidth(0.25);
      doc.line(marginX, y, rightEdge, y);
    }
    y += 3.5;
  });

  // ── 4. Totals Summary Block ──
  const summaryRows: Array<{ label: string; value: string }> = [
    { label: 'Subtotal', value: formatPdfCurrency(totals.subtotal, invoice.currency) },
  ];

  if (invoice.discountEnabled && totals.discountAmount > 0) {
    const discLabel =
      invoice.discountType === 'percent'
        ? `Discount (${formatQuantity(invoice.discountValue)}%)`
        : 'Discount';
    summaryRows.push({
      label: discLabel,
      value: `-${formatPdfCurrency(totals.discountAmount, invoice.currency)}`,
    });
  }

  if (invoice.taxEnabled) {
    summaryRows.push({
      label: sanitizePdfText(
        `${invoice.taxLabel || 'Tax'} (${formatQuantity(invoice.taxRate)}%)`
      ),
      value: formatPdfCurrency(totals.taxAmount, invoice.currency),
    });
  }

  if (invoice.shippingEnabled && totals.shippingAmount > 0) {
    summaryRows.push({
      label: 'Shipping',
      value: formatPdfCurrency(totals.shippingAmount, invoice.currency),
    });
  }

  const summaryBlockHeight = summaryRows.length * 5.5 + 14;
  ensureSpace(summaryBlockHeight);

  y += 3;
  const summaryLeftX = rightEdge - 72;

  summaryRows.forEach((row) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...colorMuted);
    doc.text(row.label, summaryLeftX, y);
    doc.setTextColor(...colorInk);
    doc.text(row.value, rightEdge, y, { align: 'right' });
    y += 5.5;
  });

  y += 1;
  doc.setDrawColor(...colorInk);
  doc.setLineWidth(0.5);
  doc.line(summaryLeftX, y, rightEdge, y);
  y += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...colorInk);
  doc.text('Total Due', summaryLeftX, y);
  doc.text(formatPdfCurrency(totals.grandTotal, invoice.currency), rightEdge, y, {
    align: 'right',
  });
  y += 10;

  // ── 5. Payment Details, Notes & Terms Footer (Zero Watermark) ──
  const hasPayment = Boolean(business.paymentDetails.trim());
  const hasNotes = Boolean(invoice.notes.trim());
  const hasTerms = Boolean(invoice.terms.trim());

  if (hasPayment || hasNotes || hasTerms) {
    const paymentLines = hasPayment
      ? (doc.splitTextToSize(
          sanitizePdfText(business.paymentDetails),
          contentWidth
        ) as string[])
      : [];

    const colHalfWidth = (contentWidth - 8) / 2;
    const notesLines = hasNotes
      ? (doc.splitTextToSize(
          sanitizePdfText(invoice.notes),
          hasTerms ? colHalfWidth : contentWidth
        ) as string[])
      : [];
    const termsLines = hasTerms
      ? (doc.splitTextToSize(
          sanitizePdfText(invoice.terms),
          hasNotes ? colHalfWidth : contentWidth
        ) as string[])
      : [];

    const neededFooterHeight =
      8 +
      (hasPayment ? 6 + paymentLines.length * 4 : 0) +
      (hasNotes || hasTerms
        ? 6 + Math.max(notesLines.length, termsLines.length) * 4
        : 0);

    ensureSpace(neededFooterHeight);

    doc.setDrawColor(...colorRule);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, rightEdge, y);
    y += 6;

    if (hasPayment) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...colorInk);
      doc.text('Payment Instructions', marginX, y);
      y += 4.3;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...colorMuted);
      doc.text(paymentLines, marginX, y);
      y += paymentLines.length * 4 + 4;
    }

    if (hasNotes || hasTerms) {
      const blockStartY = y;
      let maxBlockY = y;

      if (hasNotes) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...colorInk);
        doc.text('Notes', marginX, blockStartY);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(...colorMuted);
        doc.text(notesLines, marginX, blockStartY + 4.3);
        maxBlockY = Math.max(maxBlockY, blockStartY + 4.3 + notesLines.length * 4);
      }

      if (hasTerms) {
        const termsX = hasNotes ? marginX + colHalfWidth + 8 : marginX;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...colorInk);
        doc.text('Terms', termsX, blockStartY);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(...colorMuted);
        doc.text(termsLines, termsX, blockStartY + 4.3);
        maxBlockY = Math.max(maxBlockY, blockStartY + 4.3 + termsLines.length * 4);
      }

      y = maxBlockY;
    }
  }

  const filename = buildPdfDownloadFilename(invoice.invoiceNumber, invoice.clientName);
  doc.save(filename);
  return filename;
}
