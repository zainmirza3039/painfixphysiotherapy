import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const migration = readFileSync(
  "supabase/migrations/20261127010000_personal_patient_treatment_documents.sql",
  "utf8",
);
const permissionsMigration = readFileSync(
  "supabase/migrations/20261127160000_personal_patient_treatment_document_permissions.sql",
  "utf8",
);
const component = readFileSync("src/components/admin/PatientTreatmentCertificate.tsx", "utf8");
const pdf = readFileSync("src/lib/treatment-certificate-pdf.ts", "utf8");
const route = readFileSync("src/routes/verify-certificate.tsx", "utf8");
const detail = readFileSync(
  "src/routes/_authenticated/admin.personal-patients.$patientId.tsx",
  "utf8",
);
const verifyFunction = readFileSync(
  "supabase/functions/verify-treatment-document/index.ts",
  "utf8",
);
const issueFunction = readFileSync("supabase/functions/issue-treatment-document/index.ts", "utf8");

test("certificate snapshots are owner-scoped, immutable and revocable", () => {
  assert.match(migration, /verification_token_hash text not null unique/);
  assert.match(migration, /snapshot jsonb not null/);
  assert.match(migration, /Clinicians read their own treatment documents/);
  assert.match(migration, /Clinicians revoke their own treatment documents/);
  assert.match(migration, /Issued treatment document snapshots are immutable/);
});

test("public QR verification exposes only masked allow-listed fields", () => {
  assert.match(verifyFunction, /completed_sessions/);
  assert.doesNotMatch(verifyFunction, /diagnosis/);
  assert.doesNotMatch(verifyFunction, /clinicalFindings/);
  assert.match(route, /no-store/);
  assert.match(route, /noindex, nofollow, noarchive/);
  assert.match(route, /verify-treatment-document/);
});

test("certificate requires documented clinical details and completed sessions", () => {
  assert.match(component, /session\.status\s*===\s*"completed"/);
  assert.match(component, /clinicalFindings: findings\.trim\(\)/);
  assert.match(component, /treatmentAdvice: advice\.trim\(\)/);
  assert.match(issueFunction, /verification_token_hash/);
  assert.doesNotMatch(component, /private_note/);
  assert.match(detail, /<PatientTreatmentCertificate/);
});

test("A4 PDF contains the agreed clinical, financial, payment and verification sections", () => {
  for (const label of [
    "Patient Information",
    "Clinical Information",
    "Financial Statement",
    "Payment Details",
    "Clinical advice",
    "Scan to verify",
    "Outstanding amount",
  ]) {
    assert.ok(pdf.includes(label), "Missing PDF field: " + label);
  }
  assert.ok(pdf.includes('dateOnly ? "UTC" : "Asia/Karachi"'));
  assert.ok(pdf.includes("Number(snapshot.totalCharges) - Number(snapshot.amountPaid)"));
  assert.ok(pdf.includes('"Amount received"'));
  assert.ok(pdf.includes('"Outstanding amount / (credit)"'));
  assert.ok(pdf.includes("DR. ZAIN UL ABIDEEN"));
  assert.ok(pdf.includes("DOCTOR OF PHYSIOTHERAPY"));
  assert.ok(pdf.includes("Head Physiotherapist at PainFix Physiotherapy Clinic"));
  assert.ok(
    pdf.includes("This is a digitally generated document. No manual signature is required."),
  );
  assert.ok(
    pdf.includes(
      "Issued for clinical record purposes only; not intended as a legal instrument or for court proceedings.",
    ),
  );
  assert.ok(pdf.indexOf("y: 35") < pdf.indexOf("color: WHITE", pdf.indexOf("y: 35")));
  const digitalNotice = pdf.indexOf(
    "This is a digitally generated document. No manual signature is required.",
  );
  assert.ok(digitalNotice < pdf.indexOf("y: 25", digitalNotice));
  assert.match(pdf, /reimbursement is subject/);
});

test("issuance validates clinician ownership, consent, completed sessions and ledger server-side", () => {
  assert.match(issueFunction, /auth\.getUser\(\)/);
  assert.match(issueFunction, /eq\("clinician_id", clinician\.id\)/);
  assert.match(issueFunction, /eq\("status", "completed"\)/);
  assert.match(issueFunction, /consentConfirmed !== true/);
  assert.match(issueFunction, /personal_patient_ledger/);
  assert.doesNotMatch(component, /\.insert\(\{/);
});

test("certificate list and revocation have explicit authenticated table privileges", () => {
  assert.match(
    permissionsMigration,
    /revoke all on public\.personal_patient_treatment_documents from anon/,
  );
  assert.match(
    permissionsMigration,
    /grant select, update on public\.personal_patient_treatment_documents to authenticated/,
  );
  assert.match(component, /\.eq\("clinician_id", clinicianId\)/);
  assert.match(component, /documents\.error instanceof Error/);
  assert.match(component, /documents\.refetch\(\)/);
});

test("certificate uses manually confirmed payment figures and excludes refunds from its summary", () => {
  assert.match(component, /totalCharges: finalCharges/);
  assert.match(component, /amountPaid: finalReceived/);
  assert.match(component, /Outstanding balance \/ \(credit\)/);
  const certificateUi = component.slice(component.lastIndexOf("  return ("));
  assert.doesNotMatch(certificateUi, /refund/i);
  assert.match(
    issueFunction,
    /select\("id,entry_type,amount,description,payment_method,reference,occurred_at"\)/,
  );
  assert.match(issueFunction, /Number\.isFinite\(requestedCharges\)/);
  assert.match(issueFunction, /Number\.isFinite\(requestedPaid\)/);
  assert.match(issueFunction, /const totalCharges = Math\.round\(requestedCharges \* 100\) \/ 100/);
  assert.match(issueFunction, /const amountPaid = Math\.round\(requestedPaid \* 100\) \/ 100/);
  assert.match(issueFunction, /reversedPaymentIds\.has\(entry\.id\)/);
  assert.doesNotMatch(issueFunction, /totalPayments - refunds - paymentReversals/);
});

test("patient portal Urdu translation covers all patient-facing sections and RTL layout", () => {
  const portal = readFileSync("src/routes/patient-portal.$token.tsx", "utf8");
  for (const text of [
    "آپ کے علاج کا خلاصہ",
    "سیشنز کی تفصیل",
    "ادائیگیوں کی تفصیل",
    "بہتر حرکت۔ تیز بحالی۔ درد سے آزاد زندگی۔",
  ]) {
    assert.ok(portal.includes(text), "Missing Urdu portal translation: " + text);
  }
  assert.match(portal, /dir=\{isUrdu \? "rtl" : "ltr"\}/);
  assert.match(portal, /fontFamily: '"Noto Nastaliq Urdu", serif'/);
  assert.match(portal, /grid-cols-2 gap-3 md:grid-cols-3/);
  assert.match(portal, /flex-col gap-2 px-5 py-4 sm:flex-row/);
});

test("treatment certificates can be verified by printed document number as well as QR token", () => {
  assert.match(route, /isDocumentNumber = \/\^PFX-PT-/);
  assert.match(route, /Enter treatment certificate reference number/);
  assert.match(verifyFunction, /lookup\.eq\("document_number", token\.toUpperCase\(\)\)/);
  assert.match(issueFunction, /new Uint8Array\(8\)/);
  assert.match(issueFunction, /PFX-PT-/);
});

test("patient total charges include explicit charge-cancellation corrections", () => {
  assert.match(detail, /e\.entry_type === "charge"\s*\|\|/);
  assert.match(detail, /e\.description\.startsWith\("Correction: cancel "\)/);
  assert.match(detail, /e\.entry_type === "adjustment"/);
});

test("certificate form defaults to net charges after explicit cancellations", () => {
  assert.ok(component.includes('entry_type === "charge" ||'));
  assert.ok(component.includes('description.startsWith("Correction: cancel ")'));
});
test("QR verification returns the same public financial snapshot as the PDF", () => {
  assert.ok(issueFunction.includes("total_charges: totalCharges"));
  assert.ok(issueFunction.includes("outstanding_balance: balance"));
  assert.ok(verifyFunction.includes("snapshot.total_charges"));
  assert.ok(verifyFunction.includes("snapshot.outstanding_balance"));
  assert.ok(route.includes("Total treatment charges"));
  assert.ok(route.includes("Outstanding balance / (credit)"));
});

test("legacy QR snapshots omit unavailable financial fields instead of showing false zeroes", () => {
  assert.match(route, /typeof result\.total_charges === "number"/);
  assert.match(route, /typeof result\.outstanding_balance === "number"/);
  assert.doesNotMatch(route, /Number\(result\.total_charges \?\? 0\)/);
  assert.doesNotMatch(route, /Number\(result\.outstanding_balance \?\? 0\)/);
});
