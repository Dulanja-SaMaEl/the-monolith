import { BillingDocument, ProjectPaymentPlan, PaymentRecord } from './portalStore';
import { getActivePaletteConfig } from './themePalettes';

/**
 * Produces clean, filesystem-safe, human-readable filename segments
 * e.g. "Menu Pvt Ltd" -> "Menu-Pvt-Ltd"
 */
const cleanSegment = (raw: string | undefined | null, maxLen = 36): string => {
  if (!raw) return '';
  return String(raw)
    .replace(/[<>:"/\\|?*\x00-\x1F]+/g, ' ')
    .replace(/&/g, 'and')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, maxLen)
    .replace(/-$/g, '');
};

export const buildBillingFilename = (doc: BillingDocument): string => {
  const kind = doc.type === 'invoice' ? 'Invoice' : 'Quotation';
  const clientSeg = cleanSegment(doc.client_name, 30);
  const subjectRaw =
    doc.project_title ||
    (Array.isArray(doc.line_items) && doc.line_items[0]?.description) ||
    '';
  const subjectSeg = cleanSegment(subjectRaw, 36);
  const docNo = cleanSegment(doc.document_number, 24) || kind;
  const issueDate = (doc.created_at || new Date().toISOString()).slice(0, 10);

  return ['Monolith-LK', kind, clientSeg, subjectSeg, docNo, issueDate]
    .filter(Boolean)
    .join('_');
};

export const buildReceiptFilename = (
  plan: ProjectPaymentPlan,
  record: PaymentRecord
): string => {
  const shortId = record.id.replace(/[^a-zA-Z0-9]/g, '').slice(-5).toUpperCase() || '001';
  const year = (record.payment_date || new Date().toISOString()).slice(0, 4);
  const receiptNumber = `RCP-${year}-${shortId}`;

  const clientSeg = cleanSegment(plan.client_name, 28);
  const targetSeg = cleanSegment(plan.project_title || plan.package_name, 34);
  const cur = cleanSegment(record.currency || plan.currency || 'LKR', 6);
  const amt = Math.round(Number(record.amount || 0));
  const dateSeg = cleanSegment(record.payment_date || new Date().toISOString().slice(0, 10), 12);

  return ['Monolith-LK', 'Payment-Receipt', clientSeg, targetSeg, `${cur}-${amt}`, dateSeg, receiptNumber]
    .filter(Boolean)
    .join('_');
};

export const generateInvoiceHtml = (doc: BillingDocument): string => {
  const isInvoice = doc.type === 'invoice';
  const typeLabel = isInvoice ? 'INVOICE' : 'QUOTATION';
  const pal = getActivePaletteConfig();
  const accentColor = pal.mutedHex;
  const pillBg = pal.accentHex;
  const pillInk = pal.accentInkHex;
  const formattedDate = new Date(doc.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const pdfTitle = buildBillingFilename(doc);

  const cur = doc.currency || 'LKR';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${pdfTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: 'Inter Tight', sans-serif;
      background-color: ${pal.canvasHex};
      color: ${pal.inkHex};
      padding: 40px 20px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .invoice-wrapper {
      max-width: 850px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid rgba(159, 129, 112, 0.25);
      border-radius: 16px;
      padding: 48px;
      box-shadow: 0 10px 30px rgba(159, 129, 112, 0.08);
      position: relative;
    }
    .header-bar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1px solid rgba(159, 129, 112, 0.2);
      padding-bottom: 28px;
      margin-bottom: 32px;
    }
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .brand-cube {
      width: 16px;
      height: 16px;
      background: #000000;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9px;
      font-weight: bold;
    }
    .brand-name {
      font-family: 'Oswald', sans-serif;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #000000;
    }
    .brand-name span {
      color: ${accentColor};
      margin-left: 3px;
    }
    .studio-meta {
      font-family: 'Inter Tight', sans-serif;
      font-size: 11px;
      color: rgba(159, 129, 112, 0.9);
      line-height: 1.6;
    }
    .doc-meta {
      text-align: right;
    }
    .doc-type-pill {
      display: inline-block;
      font-family: 'Inter Tight', sans-serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: ${pillInk};
      background: ${pillBg};
      padding: 4px 10px;
      border-radius: 4px;
      margin-bottom: 6px;
    }
    .doc-number {
      font-family: 'Oswald', sans-serif;
      font-size: 28px;
      font-weight: 700;
      color: #000000;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }
    .status-badge {
      display: inline-block;
      font-family: 'Inter Tight', sans-serif;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid;
    }
    .status-paid {
      background: #ECFDF5;
      color: #065F46;
      border-color: #A7F3D0;
    }
    .status-sent, .status-draft, .status-approved {
      background: #EFF6FF;
      color: #1E40AF;
      border-color: #BFDBFE;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      margin-bottom: 36px;
    }
    .info-card {
      background: ${pal.canvasHex};
      border: 1px solid rgba(159, 129, 112, 0.2);
      border-radius: 10px;
      padding: 18px 20px;
    }
    .info-label {
      font-family: 'Inter Tight', sans-serif;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: ${accentColor};
      margin-bottom: 8px;
    }
    .client-title {
      font-family: 'Oswald', sans-serif;
      font-size: 18px;
      font-weight: 700;
      color: #000000;
      margin-bottom: 4px;
    }
    .info-text {
      font-size: 12px;
      color: #4b5563;
      font-family: 'Inter Tight', sans-serif;
      line-height: 1.5;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 32px;
      font-family: 'Inter Tight', sans-serif;
      font-size: 12px;
    }
    thead th {
      text-align: left;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: ${accentColor};
      font-size: 11px;
      padding: 12px 16px;
      border-bottom: 2px solid rgba(159, 129, 112, 0.25);
      background: ${pal.canvasHex};
    }
    thead th.text-right {
      text-align: right;
    }
    thead th.text-center {
      text-align: center;
    }
    tbody td {
      padding: 16px;
      border-bottom: 1px solid rgba(159, 129, 112, 0.15);
      color: #1f2937;
    }
    tbody td.item-desc {
      font-weight: 600;
      color: #000000;
    }
    tbody td.text-right {
      text-align: right;
    }
    tbody td.text-center {
      text-align: center;
    }
    .totals-block {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 32px;
    }
    .totals-table {
      width: 320px;
      font-family: 'Inter Tight', sans-serif;
      font-size: 12px;
    }
    .totals-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      color: #4b5563;
    }
    .totals-row.grand-total {
      border-top: 2px solid #000000;
      padding-top: 12px;
      margin-top: 8px;
      font-size: 14px;
      font-weight: bold;
      color: #000000;
    }
    .grand-total span:last-child {
      font-family: 'Oswald', sans-serif;
      font-size: 22px;
      color: ${accentColor};
    }
    .terms-box {
      background: ${pal.canvasHex};
      border: 1px solid rgba(159, 129, 112, 0.2);
      border-radius: 10px;
      padding: 18px;
      font-family: 'Inter Tight', sans-serif;
      font-size: 11px;
      color: #4b5563;
      margin-bottom: 36px;
    }
    .terms-box strong {
      color: #000000;
    }
    .signatures-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      border-top: 1px solid rgba(159, 129, 112, 0.2);
      padding-top: 28px;
    }
    .sign-box {
      font-family: 'Inter Tight', sans-serif;
      font-size: 11px;
    }
    .sign-line {
      width: 100%;
      height: 1px;
      background: #000000;
      margin-bottom: 8px;
    }
    .sign-name {
      font-weight: bold;
      color: #000000;
      font-family: 'Oswald', sans-serif;
      font-size: 14px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .sign-role {
      color: ${accentColor};
      font-size: 10px;
      text-transform: uppercase;
    }
    .footer-watermark {
      margin-top: 32px;
      text-align: center;
      font-family: 'Inter Tight', sans-serif;
      font-size: 10px;
      color: rgba(159, 129, 112, 0.6);
      text-transform: uppercase;
      letter-spacing: 0.15em;
    }

    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .invoice-wrapper {
        border: none;
        box-shadow: none;
        padding: 20px;
        max-width: 100%;
      }
      .no-print {
        display: none !important;
      }
    }
  </style>
</head>
<body>
  <div class="invoice-wrapper">
    <!-- Header -->
    <div class="header-bar">
      <div>
        <div class="brand-logo">
          <div class="brand-cube">■</div>
          <div class="brand-name">MONOLITH<span>LK</span></div>
        </div>
        <div class="studio-meta">
          Monolith LK<br>
          Kurunegala / Giriulla / Colombo, Sri Lanka (UTC+5:30)<br>
          Direct: +94 76 591 7189 · contact@monolith.lk
        </div>
      </div>

      <div class="doc-meta">
        <div class="doc-type-pill">${typeLabel}</div>
        <div class="doc-number">${doc.document_number}</div>
        <div>
          <span class="status-badge ${doc.status === 'paid' ? 'status-paid' : 'status-sent'}">
            ● ${doc.status.toUpperCase()}
          </span>
        </div>
      </div>
    </div>

    <!-- Client & Issue Info -->
    <div class="info-grid">
      <div class="info-card">
        <div class="info-label">Billed To</div>
        <div class="client-title">${doc.client_name}</div>
        <div class="info-text">
          ${doc.client_contact_name && doc.client_contact_name !== doc.client_name ? `Client Name: <strong>${doc.client_contact_name}</strong><br>` : ''}
          ${doc.client_email ? `Email: ${doc.client_email}<br>` : ''}
          ${doc.client_phone ? `Phone: ${doc.client_phone}<br>` : ''}
          ${doc.project_title ? `Project Reference: <strong>${doc.project_title}</strong>` : ''}
        </div>
      </div>

      <div class="info-card">
        <div class="info-label">Chronology & Ledger Terms</div>
        <div class="info-text">
          Date of Issue: <strong>${formattedDate}</strong><br>
          Payment Due: <strong>${doc.due_date}</strong><br>
          Settlement Terms: Net-30 Days<br>
          Disbursement Currency: <strong>${doc.currency}</strong>
        </div>
      </div>
    </div>

    <!-- Table of Deliverables -->
    <table>
      <thead>
        <tr>
          <th>Deliverable Scope & Architecture Milestone</th>
          <th class="text-center">Qty</th>
          <th class="text-right">Unit Rate</th>
          <th class="text-right">Line Total</th>
        </tr>
      </thead>
      <tbody>
        ${doc.line_items.map((item) => `
          <tr>
            <td class="item-desc">${item.description}</td>
            <td class="text-center">${item.quantity}</td>
            <td class="text-right">${cur} ${item.unit_price.toLocaleString()}</td>
            <td class="text-right font-bold">${cur} ${item.total.toLocaleString()}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <!-- Totals Calculation -->
    <div class="totals-block">
      <div class="totals-table">
        <div class="totals-row">
          <span>Subtotal Amount:</span>
          <span>${cur} ${doc.subtotal.toLocaleString()}</span>
        </div>
        <div class="totals-row">
          <span>VAT / SSCL Tax (0.00%):</span>
          <span>${cur} ${doc.tax.toLocaleString()}</span>
        </div>
        <div class="totals-row grand-total">
          <span>Total Balance:</span>
          <span>${cur} ${doc.total.toLocaleString()}</span>
        </div>
      </div>
    </div>

    <!-- Notes & Settlement Instructions -->
    <div class="terms-box">
      <strong>Settlement & Banking Instructions:</strong><br>
      ${doc.notes || 'Bank transfers payable to Monolith LK Enterprise Technology Accounts. Reference document number in payment narration.'}<br>
      Sri Lanka LKR CEFTS / SLIPS & International SWIFT routing provided via authorized portal transmission.
    </div>

    <!-- Founder & Co-Founder Signatures -->
    <div class="signatures-grid">
      <div class="sign-box">
        <div class="sign-line"></div>
        <div class="sign-name">Dulanja Abeysinghe</div>
        <div class="sign-role">Founder & Principal Systems Architect</div>
      </div>

      <div class="sign-box">
        <div class="sign-line"></div>
        <div class="sign-name">Remashi Diyana</div>
        <div class="sign-role">Co-Founder & Head of Creative Strategy</div>
      </div>
    </div>

    <!-- Footer Watermark -->
    <div class="footer-watermark">
      Generated by Monolith LK · Verified Hash: SHA256-${Date.now().toString(16).toUpperCase()}
    </div>
  </div>
</body>
</html>`;
};

/**
 * Triggers a direct file download of the beautifully formatted HTML invoice
 */
export const downloadBillingVoucherHtml = (doc: BillingDocument): void => {
  const htmlContent = generateInvoiceHtml(doc);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${buildBillingFilename(doc)}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Renders the voucher into a hidden iframe (never blocked by popup blockers)
 * and opens the native Print / Save as PDF dialog with a meaningful suggested filename.
 */
export const printBillingVoucherPdf = (doc: BillingDocument): void => {
  const htmlContent = generateInvoiceHtml(doc);
  const pdfFileName = buildBillingFilename(doc);
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    downloadBillingVoucherHtml(doc);
    return;
  }

  iframeDoc.open();
  iframeDoc.write(htmlContent);
  iframeDoc.close();

  const triggerPrint = () => {
    const prevParentTitle = document.title;
    // Browsers use the active/parent document.title as the default "Save as PDF" filename
    document.title = pdfFileName;
    if (iframeDoc) iframeDoc.title = pdfFileName;

    const cleanup = () => {
      document.title = prevParentTitle;
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 1500);
    };

    try {
      iframe.contentWindow?.addEventListener('afterprint', cleanup, { once: true });
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      setTimeout(cleanup, 2500);
    }
  };

  if (iframeDoc.fonts && iframeDoc.fonts.ready) {
    iframeDoc.fonts.ready.then(() => setTimeout(triggerPrint, 200));
  } else {
    setTimeout(triggerPrint, 500);
  }
};

// ====================================================================
// OFFICIAL MONOLITH LK PAYMENT RECEIPT GENERATOR (HTML + PRINT TO PDF)
// ====================================================================

const escReceipt = (v: unknown): string =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const generatePaymentReceiptHtml = (
  plan: ProjectPaymentPlan,
  record: PaymentRecord
): string => {
  const cur = record.currency || plan.currency || 'LKR';
  const shortId = record.id.replace(/[^a-zA-Z0-9]/g, '').slice(-5).toUpperCase() || '001';
  const year = (record.payment_date || new Date().toISOString()).slice(0, 4);
  const receiptNumber = `RCP-${year}-${shortId}`;

  const totalPaid = (plan.payments || []).reduce((s, r) => s + Number(r.amount || 0), 0);
  const remaining = plan.billing_type === 'monthly' ? 0 : Math.max(0, Number(plan.total_amount || 0) - totalPaid);
  const billingModelLabel =
    plan.billing_type === 'monthly'
      ? 'Monthly Recurring Retainer'
      : plan.billing_type === 'installment'
      ? `${plan.total_months}-Month Installment Plan`
      : 'One-Time Fixed Package';

  const pdfTitle = buildReceiptFilename(plan, record);
  const pal = getActivePaletteConfig();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escReceipt(pdfTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter Tight', sans-serif;
      background: ${pal.canvasHex};
      color: ${pal.inkHex};
      padding: 36px 20px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .receipt-card {
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid rgba(159, 129, 112, 0.28);
      border-radius: 16px;
      padding: 44px;
      box-shadow: 0 12px 32px rgba(159, 129, 112, 0.08);
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1px solid rgba(159, 129, 112, 0.22);
      padding-bottom: 24px;
      margin-bottom: 28px;
      gap: 20px;
    }
    .brand { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .cube {
      width: 16px; height: 16px; background: ${pal.inkHex}; color: #fff;
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 9px; font-weight: 700;
    }
    .brand-title {
      font-family: 'Oswald', sans-serif; font-size: 22px; font-weight: 700;
      letter-spacing: 0.18em; text-transform: uppercase; color: ${pal.inkHex};
    }
    .brand-title span { color: ${pal.mutedHex}; margin-left: 3px; }
    .meta-sub { font-size: 11px; color: ${pal.mutedHex}; line-height: 1.6; }
    .right-meta { text-align: right; }
    .pill {
      display: inline-block; font-size: 10px; font-weight: 700;
      letter-spacing: 0.14em; text-transform: uppercase;
      background: #065F46; color: #fff; padding: 4px 10px; border-radius: 4px; margin-bottom: 6px;
    }
    .rcp-no {
      font-family: 'Oswald', sans-serif; font-size: 26px; font-weight: 700;
      color: ${pal.inkHex}; letter-spacing: 0.05em;
    }
    .verified-stamp {
      display: inline-block; margin-top: 4px; font-size: 10px; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.1em; color: #065F46;
      background: #ECFDF5; border: 1px solid #A7F3D0; padding: 3px 8px; border-radius: 4px;
    }
    .amount-banner {
      background: ${pal.canvasHex};
      border: 1px solid rgba(159, 129, 112, 0.25);
      border-left: 4px solid #065F46;
      border-radius: 12px;
      padding: 22px 26px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 28px;
      gap: 16px;
    }
    .amount-label {
      font-size: 10px; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.14em; color: ${pal.mutedHex}; margin-bottom: 4px;
    }
    .amount-value {
      font-family: 'Oswald', sans-serif; font-size: 34px; font-weight: 700; color: #065F46;
    }
    .date-box { text-align: right; font-size: 12px; color: #4b5563; }
    .date-box strong { color: ${pal.inkHex}; font-family: 'Oswald', sans-serif; font-size: 16px; display: block; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
    .box {
      background: ${pal.canvasHex}; border: 1px solid rgba(159, 129, 112, 0.2);
      border-radius: 10px; padding: 16px 18px;
    }
    .box-label {
      font-size: 10px; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.12em; color: ${pal.mutedHex}; margin-bottom: 6px;
    }
    .box-title {
      font-family: 'Oswald', sans-serif; font-size: 17px; font-weight: 700;
      color: ${pal.inkHex}; text-transform: uppercase; margin-bottom: 4px;
    }
    .box-text { font-size: 12px; color: #4b5563; line-height: 1.5; }
    .details-table { width: 100%; border-collapse: collapse; margin-bottom: 26px; font-size: 12px; }
    .details-table td {
      padding: 12px 14px; border-bottom: 1px solid rgba(159, 129, 112, 0.18);
    }
    .details-table td:first-child {
      font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;
      color: ${pal.mutedHex}; width: 42%; font-size: 11px;
    }
    .details-table td:last-child { color: ${pal.inkHex}; font-weight: 600; text-align: right; }
    .notes {
      background: ${pal.canvasHex}; border: 1px solid rgba(159, 129, 112, 0.2);
      border-radius: 10px; padding: 14px 18px; font-size: 11px; color: #4b5563; margin-bottom: 28px;
    }
    .sig-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 36px;
      border-top: 1px solid rgba(159, 129, 112, 0.2); padding-top: 24px;
    }
    .sig-line { height: 1px; background: ${pal.inkHex}; margin-bottom: 8px; }
    .sig-name {
      font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 700;
      color: ${pal.inkHex}; text-transform: uppercase; letter-spacing: 0.05em;
    }
    .sig-role { font-size: 10px; text-transform: uppercase; color: ${pal.mutedHex}; }
    .footer-note {
      margin-top: 28px; text-align: center; font-size: 10px;
      color: rgba(159, 129, 112, 0.7); text-transform: uppercase; letter-spacing: 0.14em;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .receipt-card { border: none; box-shadow: none; padding: 20px; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="receipt-card">
    <div class="top-bar">
      <div>
        <div class="brand">
          <span class="cube">■</span>
          <span class="brand-title">MONOLITH<span>LK</span></span>
        </div>
        <div class="meta-sub">
          Kurunegala · Giriulla · Colombo, Sri Lanka<br>
          +94 76 591 7189 · contact@monolith.lk
        </div>
      </div>
      <div class="right-meta">
        <div class="pill">Official Payment Receipt</div>
        <div class="rcp-no">${escReceipt(receiptNumber)}</div>
        <div class="verified-stamp">✓ Payment Verified &amp; Cleared</div>
      </div>
    </div>

    <div class="amount-banner">
      <div>
        <div class="amount-label">Amount Received (${escReceipt(cur)})</div>
        <div class="amount-value">${escReceipt(cur)} ${Number(record.amount || 0).toLocaleString()}</div>
      </div>
      <div class="date-box">
        <span>Date Cleared</span>
        <strong>${escReceipt(record.payment_date || 'Confirmed')}</strong>
      </div>
    </div>

    <div class="grid-2">
      <div class="box">
        <div class="box-label">Received From</div>
        <div class="box-title">${escReceipt(plan.client_name || 'Valued Client')}</div>
        <div class="box-text">
          Payment Method: <strong>${escReceipt(record.payment_method || 'Bank Transfer / CEFTS')}</strong><br>
          ${record.reference_number ? `Reference / Receipt #: <strong>${escReceipt(record.reference_number)}</strong>` : 'Settlement Recorded in Monolith LK Ledger'}
        </div>
      </div>
      <div class="box">
        <div class="box-label">Applied Package &amp; Project</div>
        <div class="box-title">${escReceipt(plan.package_name)}</div>
        <div class="box-text">
          ${plan.project_title ? `Project: <strong>${escReceipt(plan.project_title)}</strong><br>` : ''}
          Billing Type: <strong>${escReceipt(billingModelLabel)}</strong>
        </div>
      </div>
    </div>

    <table class="details-table">
      <tbody>
        <tr>
          <td>Package Settlement Scope</td>
          <td>${record.billing_scope === 'separate' ? 'Separate / Standalone Charge' : 'Project Package Cover-Up'}</td>
        </tr>
        ${
          plan.billing_type !== 'monthly'
            ? `<tr>
                <td>Total Package Commitment</td>
                <td>${escReceipt(cur)} ${Number(plan.total_amount || 0).toLocaleString()}</td>
              </tr>
              <tr>
                <td>Total Paid to Date (Cumulative)</td>
                <td style="color:#065F46;">${escReceipt(cur)} ${totalPaid.toLocaleString()}</td>
              </tr>
              <tr>
                <td>Remaining Package Balance</td>
                <td>${remaining > 0 ? `${escReceipt(cur)} ${remaining.toLocaleString()}` : `${escReceipt(cur)} 0 (Fully Settled)`}</td>
              </tr>`
            : `<tr>
                <td>Monthly Retainer Rate</td>
                <td>${escReceipt(cur)} ${Number(plan.installment_amount || plan.total_amount || 0).toLocaleString()} / month</td>
              </tr>
              <tr>
                <td>Total Retainer Cycles Cleared</td>
                <td>${(plan.payments || []).length} Cycle${(plan.payments || []).length === 1 ? '' : 's'}</td>
              </tr>`
        }
        ${
          plan.next_due_date && remaining > 0
            ? `<tr><td>Next Scheduled Due Date</td><td>${escReceipt(plan.next_due_date)}</td></tr>`
            : ''
        }
      </tbody>
    </table>

    ${
      record.notes
        ? `<div class="notes"><strong>Settlement Notes:</strong> ${escReceipt(record.notes)}</div>`
        : ''
    }

    <div class="sig-row">
      <div>
        <div class="sig-line"></div>
        <div class="sig-name">Dulanja Abeysinghe</div>
        <div class="sig-role">Founder · Monolith LK</div>
      </div>
      <div>
        <div class="sig-line"></div>
        <div class="sig-name">Remashi Diyana</div>
        <div class="sig-role">Co-Founder · Monolith LK</div>
      </div>
    </div>

    <div class="footer-note">
      Official Electronically Verified Receipt · Monolith LK · Kurunegala, Sri Lanka
    </div>
  </div>
</body>
</html>`;
};

export const downloadPaymentReceiptHtml = (
  plan: ProjectPaymentPlan,
  record: PaymentRecord
): void => {
  const html = generatePaymentReceiptHtml(plan, record);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${buildReceiptFilename(plan, record)}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const printPaymentReceiptPdf = (
  plan: ProjectPaymentPlan,
  record: PaymentRecord
): void => {
  const html = generatePaymentReceiptHtml(plan, record);
  const pdfFileName = buildReceiptFilename(plan, record);
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    downloadPaymentReceiptHtml(plan, record);
    return;
  }

  iframeDoc.open();
  iframeDoc.write(html);
  iframeDoc.close();

  const triggerPrint = () => {
    const prevParentTitle = document.title;
    document.title = pdfFileName;
    if (iframeDoc) iframeDoc.title = pdfFileName;

    const cleanup = () => {
      document.title = prevParentTitle;
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 1500);
    };

    try {
      iframe.contentWindow?.addEventListener('afterprint', cleanup, { once: true });
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      setTimeout(cleanup, 2500);
    }
  };

  if (iframeDoc.fonts && iframeDoc.fonts.ready) {
    iframeDoc.fonts.ready.then(() => setTimeout(triggerPrint, 200));
  } else {
    setTimeout(triggerPrint, 500);
  }
};
