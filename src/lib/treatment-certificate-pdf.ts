import { PDFDocument, rgb, type PDFFont } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import QRCode from "qrcode";

export interface TreatmentCertificateSnapshot {
  patientName: string;
  diagnosis: string;
  clinicalFindings: string;
  treatmentSummary: string;
  treatmentAdvice: string;
  treatmentStart: string;
  treatmentEnd: string;
  completedSessions: number;
  totalCharges: number;
  amountPaid: number;
  balance: number;
  paymentMethod: string;
  transactionReference: string;
  issuedAt: string;
  documentNumber: string;
  verificationToken: string;
  patientConsentConfirmedAt: string;
  patientConsentStatement: string;
}

const NAVY = rgb(3 / 255, 46 / 255, 97 / 255);
const GREEN = rgb(0 / 255, 168 / 255, 89 / 255);
const MUTED = rgb(0.34, 0.39, 0.45);
const LIGHT = rgb(0.94, 0.96, 0.98);
const WHITE = rgb(1, 1, 1);
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const LEFT = 42;
const RIGHT = 553;
const CONTENT_WIDTH = RIGHT - LEFT;

export function treatmentVerificationUrl(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) throw new Error("Invalid verification token.");
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://painfixphysiotherapy.com";
  return origin + "/verify-certificate?type=treatment&reference=" + encodeURIComponent(token);
}

function dateLabel(value: string) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return new Date(dateOnly ? value + "T00:00:00Z" : value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: dateOnly ? "UTC" : "Asia/Karachi",
  });
}
function money(value: number) {
  return (
    "PKR " +
    Number(value).toLocaleString("en-PK", {
      maximumFractionDigits: 2,
    })
  );
}
function wrapText(value: string, font: PDFFont, size: number, width: number) {
  const words = value
    .replace(/[\r\n\t]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? line + " " + word : word;
    if (line && font.widthOfTextAtSize(candidate, size) > width) {
      lines.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  return lines.length ? lines : ["—"];
}

export async function createTreatmentCertificatePdf(
  snapshot: TreatmentCertificateSnapshot,
  assets: { font: Uint8Array; logo?: Uint8Array },
) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(assets.font, { subset: true });
  const page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);

  // Full-width navy masthead, with the restrained PainFix green accent.
  page.drawRectangle({ x: 0, y: 690, width: PAGE_WIDTH, height: 152, color: NAVY });
  page.drawRectangle({ x: 0, y: 686, width: PAGE_WIDTH, height: 4, color: GREEN });
  if (assets.logo) {
    const logo = await pdf.embedPng(assets.logo);
    const dimensions = logo.scaleToFit(66, 66);
    page.drawImage(logo, { x: LEFT, y: 744, width: dimensions.width, height: dimensions.height });
  }
  page.drawText("PAINFIX", { x: 124, y: 789, size: 22, font, color: WHITE });
  page.drawText("PHYSIOTHERAPY CLINIC · MULTAN", {
    x: 124,
    y: 770,
    size: 8,
    font,
    color: rgb(0.84, 0.9, 0.96),
  });
  page.drawRectangle({
    x: 445,
    y: 793,
    width: 108,
    height: 22,
    borderColor: rgb(0.84, 0.9, 0.96),
    borderWidth: 0.7,
  });
  page.drawText("OFFICIAL RECORD", { x: 454, y: 800, size: 7, font, color: WHITE });
  page.drawText("Move Better. Recover Faster. Live Pain-Free.", {
    x: 124,
    y: 752,
    size: 8,
    font,
    color: rgb(0.84, 0.9, 0.96),
  });
  page.drawText("PHYSIOTHERAPY TREATMENT & PAYMENT CERTIFICATE", {
    x: LEFT,
    y: 716,
    size: 14,
    font,
    color: WHITE,
  });
  page.drawText("CLINICAL TREATMENT RECORD  /  FINANCIAL STATEMENT", {
    x: LEFT,
    y: 700,
    size: 7,
    font,
    color: rgb(0.84, 0.9, 0.96),
  });

  let y = 665;
  const draw = (value: string, x: number, baseline: number, size = 9, color = NAVY) => {
    page.drawText(value, { x, y: baseline, size, font, color });
  };
  const section = (label: string) => {
    page.drawRectangle({ x: LEFT, y: y - 3, width: CONTENT_WIDTH, height: 18, color: LIGHT });
    draw(label.toUpperCase(), LEFT + 8, y + 2, 8, NAVY);
    y -= 25;
  };
  const field = (label: string, value: string, width = CONTENT_WIDTH) => {
    draw(label, LEFT, y, 7, MUTED);
    y -= 13;
    const lines = wrapText(value || "Not recorded", font, 9, width);
    for (const line of lines) {
      draw(line, LEFT, y, 9, NAVY);
      y -= 12;
    }
    y -= 5;
  };
  const pair = (leftLabel: string, leftValue: string, rightLabel: string, rightValue: string) => {
    draw(leftLabel, LEFT, y, 7, MUTED);
    draw(rightLabel, 310, y, 7, MUTED);
    y -= 13;
    draw(leftValue, LEFT, y, 9, NAVY);
    draw(rightValue, 310, y, 9, NAVY);
    y -= 20;
  };

  pair("DOCUMENT NUMBER", snapshot.documentNumber, "ISSUE DATE", dateLabel(snapshot.issuedAt));
  page.drawLine({
    start: { x: LEFT, y: y + 5 },
    end: { x: RIGHT, y: y + 5 },
    thickness: 0.6,
    color: rgb(0.82, 0.85, 0.88),
  });
  y -= 8;

  section("01 · Patient Information");
  field("Patient name", snapshot.patientName);

  section("02 · Clinical Information");
  field("Diagnosis / presenting condition", snapshot.diagnosis);
  field("Clinical findings", snapshot.clinicalFindings);
  field("Treatment / services provided", snapshot.treatmentSummary);
  pair(
    "TREATMENT PERIOD",
    dateLabel(snapshot.treatmentStart) + " – " + dateLabel(snapshot.treatmentEnd),
    "COMPLETED SESSIONS",
    String(snapshot.completedSessions),
  );
  field("Clinical advice / home programme", snapshot.treatmentAdvice);

  section("03 · Financial Statement");
  page.drawRectangle({ x: LEFT, y: y - 43, width: CONTENT_WIDTH, height: 48, color: LIGHT });
  draw("TOTAL TREATMENT CHARGES", LEFT + 10, y - 13, 7, MUTED);
  draw(money(snapshot.totalCharges), LEFT + 10, y - 34, 16, NAVY);
  // Derive the balance from the exact figures entered on the issue form.
  // Do not trust a stale ledger balance or a previously generated preview value.
  const outstandingAmount = Number(snapshot.totalCharges) - Number(snapshot.amountPaid);
  const paymentStatus =
    outstandingAmount <= 0 ? "PAID" : snapshot.amountPaid > 0 ? "PARTIALLY PAID" : "OUTSTANDING";
  page.drawRectangle({ x: RIGHT - 105, y: y - 28, width: 95, height: 18, color: GREEN });
  const statusWidth = font.widthOfTextAtSize(paymentStatus, 7);
  draw(paymentStatus, RIGHT - 105 + (95 - statusWidth) / 2, y - 22, 7, WHITE);
  y -= 56;
  const rows: Array<[string, number]> = [
    ["Amount received", snapshot.amountPaid],
    ["Outstanding amount / (credit)", outstandingAmount],
  ];
  for (const [label, amount] of rows) {
    draw(label, LEFT + 8, y, 9, MUTED);
    const value = money(amount);
    draw(value, RIGHT - font.widthOfTextAtSize(value, 9) - 8, y, 9, NAVY);
    page.drawLine({
      start: { x: LEFT, y: y - 6 },
      end: { x: RIGHT, y: y - 6 },
      thickness: 0.35,
      color: rgb(0.86, 0.88, 0.9),
    });
    y -= 20;
  }
  section("04 · Payment Details");
  pair(
    "PAYMENT METHOD",
    snapshot.paymentMethod,
    "TRANSACTION REFERENCE",
    snapshot.transactionReference,
  );

  // Keep signature and QR in a fixed, printable lower band.
  const lowerTop = 135;
  if (y < lowerTop) {
    throw new Error(
      "The clinical details exceed the one-page certificate layout. Shorten the entered text and retry.",
    );
  }
  // Reproduce the saved rectangular Dr. Zain stamp as crisp vector artwork.
  // It remains sharp in print and does not depend on a remote image request.
  page.drawRectangle({
    x: LEFT,
    y: 63,
    width: 255,
    height: 64,
    borderColor: NAVY,
    borderWidth: 1.1,
  });
  draw("DR. ZAIN UL ABIDEEN", LEFT + 10, 108, 13, NAVY);
  draw("DOCTOR OF PHYSIOTHERAPY", LEFT + 28, 93, 8, NAVY);
  page.drawLine({
    start: { x: LEFT + 8, y: 87 },
    end: { x: LEFT + 247, y: 87 },
    thickness: 0.7,
    color: NAVY,
  });
  draw("Head Physiotherapist at PainFix Physiotherapy Clinic", LEFT + 9, 74, 7, NAVY);

  const qrData = await QRCode.toDataURL(treatmentVerificationUrl(snapshot.verificationToken), {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 360,
  });
  const qr = await pdf.embedPng(qrData);
  page.drawImage(qr, { x: 468, y: 70, width: 70, height: 70 });
  draw("Scan to verify", 474, 59, 7, MUTED);

  page.drawRectangle({ x: 0, y: 0, width: PAGE_WIDTH, height: 45, color: NAVY });
  page.drawText(
    "This document records clinic entries; reimbursement is subject to the receiving organization's policy.",
    {
      x: LEFT,
      y: 52,
      size: 6.5,
      font,
      color: MUTED,
    },
  );
  page.drawText(
    "Issued for clinical record purposes only; not intended as a legal instrument or for court proceedings.",
    {
      x: LEFT,
      y: 35,
      size: 6.2,
      font,
      color: WHITE,
    },
  );
  page.drawText("This is a digitally generated document. No manual signature is required.", {
    x: LEFT,
    y: 25,
    size: 6.2,
    font,
    color: rgb(0.84, 0.9, 0.96),
  });
  page.drawText("Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony, Multan", {
    x: LEFT,
    y: 14,
    size: 6.5,
    font,
    color: WHITE,
  });
  page.drawText("0314-3039582  ·  painfixphysiotherapy.com", {
    x: LEFT,
    y: 4,
    size: 6.2,
    font,
    color: rgb(0.84, 0.9, 0.96),
  });

  pdf.setTitle(snapshot.documentNumber + " | Physiotherapy Treatment & Payment Certificate");
  pdf.setAuthor("PainFix Physiotherapy Clinic");
  return pdf.save();
}

export async function downloadTreatmentCertificatePdf(snapshot: TreatmentCertificateSnapshot) {
  const [fontResponse, logoResponse] = await Promise.all([
    fetch("/fonts/painfix-certificate-sans.ttf"),
    fetch("/painfix-logo.png"),
  ]);
  if (!fontResponse.ok) throw new Error("Certificate font could not be loaded.");
  const bytes = await createTreatmentCertificatePdf(snapshot, {
    font: new Uint8Array(await fontResponse.arrayBuffer()),
    ...(logoResponse.ok ? { logo: new Uint8Array(await logoResponse.arrayBuffer()) } : {}),
  });
  const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = snapshot.documentNumber + ".pdf";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
