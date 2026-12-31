import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarPlus,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  Plus,
  ShieldCheck,
  Copy,
  Share2,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Pencil,
  SlidersHorizontal,
  CalendarDays,
  MessageCircle,
  Trash2,
  CalendarOff,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { personalPatientDb } from "@/admin/personal-patients.db";
import { useAdminAuth } from "@/admin/AdminAuthProvider";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminQueryError } from "@/components/admin/AdminQueryError";
import { PatientTreatmentCertificate } from "@/components/admin/PatientTreatmentCertificate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/admin/personal-patients/$patientId")({
  component: PersonalPatientDetailPage,
});

type Patient = {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  private_notes: string | null;
  status: string;
};
type Plan = {
  id: string;
  plan_type: string;
  title: string;
  package_sessions: number | null;
  package_fee: number | null;
  per_session_fee: number | null;
  starts_on: string | null;
  ends_on: string | null;
  is_active: boolean;
};
type Session = {
  id: string;
  plan_id: string | null;
  session_date: string;
  status: string;
  session_label: string | null;
  charge_amount: number;
  private_note: string | null;
  deleted_at: string | null;
};
type CalendarBlock = {
  id: string;
  block_date: string;
  block_type: "off" | "leave";
  note: string | null;
};
type Entry = {
  id: string;
  entry_type: string;
  amount: number;
  description: string;
  payment_method: string | null;
  occurred_at: string;
  reference: string | null;
};
type AuditEvent = {
  id: string;
  entity_type: string;
  action: string;
  details: Record<string, unknown>;
  created_at: string;
};
const money = (n: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);
const date = (v: string) =>
  new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(v));

function PersonalPatientDetailPage() {
  const { patientId } = Route.useParams();
  const { user, hasRole } = useAdminAuth();
  const qc = useQueryClient();
  const isClinicalPhysiotherapist = hasRole("clinical_physiotherapist");
  // RLS still limits direct table access to clinician_id = auth.uid(), so this
  // grants Super Admin access to their own records only, never another clinician’s.
  const canManageOwnLedger =
    isClinicalPhysiotherapist || (hasRole("super_admin") && Boolean(user?.id));
  const [language, setLanguage] = useState<"en" | "ur">("en");
  const [planOpen, setPlanOpen] = useState(false);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [correctionOpen, setCorrectionOpen] = useState(false);
  const [correctionType, setCorrectionType] = useState<"refund" | "add_charge" | "reduce_balance">(
    "refund",
  );
  const [correctionAmount, setCorrectionAmount] = useState("");
  const [correctionDescription, setCorrectionDescription] = useState("");
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [portalPin, setPortalPin] = useState("");
  const [portalUrl, setPortalUrl] = useState("");
  const [calendarMonth, setCalendarMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  });
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [leaveType, setLeaveType] = useState<"off" | "leave">("off");
  const [leaveNote, setLeaveNote] = useState("");
  const [planType, setPlanType] = useState<"package" | "per_session" | "custom">("package");
  const [planTitle, setPlanTitle] = useState("Physiotherapy package");
  const [packageSessions, setPackageSessions] = useState("10");
  const [packageFee, setPackageFee] = useState("");
  const [perSessionFee, setPerSessionFee] = useState("");
  const [planStartsOn, setPlanStartsOn] = useState("");
  const [planEndsOn, setPlanEndsOn] = useState("");
  const [sessionDate, setSessionDate] = useState("");
  const [sessionLabel, setSessionLabel] = useState("");
  const [sessionCharge, setSessionCharge] = useState("");
  const [sessionNote, setSessionNote] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [paymentDescription, setPaymentDescription] = useState("Patient payment");

  const t =
    language === "ur"
      ? {
          back: "ذاتی مریضوں کی فہرست",
          plan: "بلنگ پلان",
          addSession: "سیشن شامل کریں",
          payment: "ادائیگی درج کریں",
          completed: "مکمل سیشنز",
          upcoming: "آنے والے سیشنز",
          charges: "کل چارجز",
          received: "وصول شدہ رقم",
          billing: "مالی خلاصہ",
          plans: "بلنگ پلانز",
          sessions: "سیشنز کی تفصیل",
          statement: "مالی اسٹیٹمنٹ",
          privateNotes: "معالج کے نجی نوٹس — مریض کو نہیں دکھائے جائیں گے",
          due: "بقایا رقم",
          credit: "ایڈوانس کریڈٹ",
          settled: "حساب برابر",
          remaining: "باقی پیکیج سیشنز",
          noPlan: "کوئی فعال پلان نہیں",
          addPlan: "بلنگ پلان شامل کریں",
          schedule: "سیشن شیڈول کریں",
          save: "محفوظ کریں",
          cancel: "منسوخ",
          language: "English",
          completedStatus: "مکمل",
          scheduled: "شیڈول",
          cancelled: "منسوخ",
          rescheduled: "دوبارہ شیڈول",
          markComplete: "مکمل کریں",
          recordPayment: "ادائیگی درج کریں",
        }
      : {
          back: "Back to Personal Patients",
          plan: "Billing plan",
          addSession: "Add session",
          payment: "Record payment",
          completed: "Completed sessions",
          upcoming: "Upcoming sessions",
          charges: "Total charges",
          received: "Received",
          billing: "Billing overview",
          plans: "Billing plans",
          sessions: "Session history",
          statement: "Financial statement",
          privateNotes: "Private clinician notes — never shared with patient",
          due: "Outstanding dues",
          credit: "Advance credit",
          settled: "Settled",
          remaining: "Package sessions left",
          noPlan: "No active plan",
          addPlan: "Add billing plan",
          schedule: "Schedule session",
          save: "Save",
          cancel: "Cancel",
          language: "اردو",
          completedStatus: "Completed",
          scheduled: "Scheduled",
          cancelled: "Cancelled",
          rescheduled: "Rescheduled",
          markComplete: "Complete",
          recordPayment: "Record payment",
        };

  useEffect(() => {
    if (language !== "ur" || document.getElementById("painfix-nastaliq-font")) return;
    const link = document.createElement("link");
    link.id = "painfix-nastaliq-font";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, [language]);

  const query = useQuery({
    queryKey: ["admin", "personal-patient-detail", user?.id, patientId],
    enabled: Boolean(user?.id && patientId) && canManageOwnLedger,
    queryFn: async () => {
      const db = personalPatientDb;
      const p = await db
        .from("personal_patients")
        .select("id,full_name,phone,email,private_notes,status")
        .eq("id", patientId)
        .single();
      if (p.error || !p.data) throw p.error ?? new Error("Patient account not found.");
      const optional = await Promise.allSettled([
        db
          .from("personal_patient_plans")
          .select(
            "id,plan_type,title,package_sessions,package_fee,per_session_fee,starts_on,ends_on,is_active",
          )
          .eq("patient_id", patientId)
          .order("created_at", { ascending: false }),
        db
          .from("personal_patient_sessions")
          .select(
            "id,plan_id,session_date,status,session_label,charge_amount,private_note,deleted_at",
          )
          .eq("patient_id", patientId)
          .order("session_date", { ascending: false }),
        db
          .from("personal_patient_ledger")
          .select("id,entry_type,amount,description,payment_method,occurred_at,reference")
          .eq("patient_id", patientId)
          .order("occurred_at", { ascending: false }),
        db
          .from("personal_patient_calendar_blocks")
          .select("id,block_date,block_type,note")
          .eq("patient_id", patientId)
          .order("block_date", { ascending: true }),
        db
          .from("personal_patient_audit_events")
          .select("id,entity_type,action,details,created_at")
          .eq("patient_id", patientId)
          .order("created_at", { ascending: false })
          .limit(50),
      ]);
      const [plansResult, sessionsResult, ledgerResult, blocksResult, auditResult] = optional.map(
        (result) =>
          result.status === "fulfilled" ? result.value : { data: [], error: result.reason },
      );
      for (const [label, result] of [
        ["billing plans", plansResult],
        ["sessions", sessionsResult],
        ["ledger", ledgerResult],
        ["calendar blocks", blocksResult],
        ["audit history", auditResult],
      ] as const) {
        if (result.error) {
          throw new Error(`Could not load patient ${label}: ${result.error.message}`);
        }
      }
      return {
        patient: p.data as Patient,
        plans: (plansResult.data ?? []) as Plan[],
        sessions: (sessionsResult.data ?? []) as Session[],
        calendarBlocks: (blocksResult.data ?? []) as CalendarBlock[],
        ledger: (ledgerResult.data ?? []) as Entry[],
        audit: (auditResult.data ?? []) as AuditEvent[],
      };
    },
  });

  const data = query.data;
  const activePlan = data?.plans.find((p) => p.is_active);
  const visibleSessions = (data?.sessions ?? []).filter((s) => !s.deleted_at);
  const completed = visibleSessions.filter((s) => s.status === "completed").length;
  const scheduled = visibleSessions.filter((s) => s.status === "scheduled").length;
  const totalCharges =
    data?.ledger
      .filter(
        (e) =>
          e.entry_type === "charge" ||
          (e.entry_type === "adjustment" && e.description.startsWith("Correction: cancel ")),
      )
      .reduce((n, e) => n + Number(e.amount), 0) ?? 0;
  const refunds =
    data?.ledger
      .filter((e) => e.entry_type === "refund")
      .reduce((n, e) => n + Math.max(0, Number(e.amount)), 0) ?? 0;
  const paymentReversals =
    data?.ledger
      .filter((e) => e.entry_type === "adjustment" && e.description.startsWith("Payment reversal:"))
      .reduce((n, e) => n + Math.max(0, Number(e.amount)), 0) ?? 0;
  const received = Math.max(
    0,
    (data?.ledger
      .filter((e) => e.entry_type === "payment")
      .reduce((n, e) => n + Math.abs(Number(e.amount)), 0) ?? 0) -
      refunds -
      paymentReversals,
  );
  const balance = data?.ledger.reduce((n, e) => n + Number(e.amount), 0) ?? 0;
  const refresh = () =>
    qc.invalidateQueries({ queryKey: ["admin", "personal-patient-detail", user?.id, patientId] });
  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return [
      ...Array(firstWeekday).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
  }, [calendarMonth]);
  const monthSessions = visibleSessions.filter((s) => {
    const d = new Date(s.session_date);
    return (
      d.getFullYear() === calendarMonth.getFullYear() && d.getMonth() === calendarMonth.getMonth()
    );
  });
  const selectedDaySessions = visibleSessions.filter((s) => {
    const d = new Date(s.session_date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return key === selectedCalendarDate;
  });
  const selectedDayBlock = data?.calendarBlocks.find(
    (block) => block.block_date === selectedCalendarDate,
  );
  const navigateCalendarMonth = (offset: number) => {
    const next = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + offset, 1);
    setCalendarMonth(next);
    setSelectedCalendarDate(
      `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-01`,
    );
  };
  const openSessionForDate = () => {
    if (selectedDayBlock) {
      toast.error("Remove the off / leave mark before scheduling a session on this date.");
      return;
    }
    setSessionDate(`${selectedCalendarDate}T11:00`);
    setSessionCharge(
      activePlan?.plan_type === "package" ? "0" : String(activePlan?.per_session_fee ?? ""),
    );
    setSessionOpen(true);
  };
  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ["Record type", "Date", "Description", "Status / method", "Amount PKR"],
      ...data.ledger.map((e) => [
        "Financial",
        e.occurred_at,
        e.description,
        e.payment_method ?? e.entry_type,
        e.amount,
      ]),
      ...data.sessions
        .filter((s) => !s.deleted_at)
        .map((s) => [
          "Session",
          s.session_date,
          s.session_label ?? "Physiotherapy session",
          s.status,
          s.charge_amount,
        ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `painfix-${data.patient.full_name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-statement.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  const printAttendanceCertificate = () => {
    if (!data) return;
    const completedSessions = data.sessions
      .filter((session) => session.status === "completed")
      .sort((a, b) => a.session_date.localeCompare(b.session_date));
    if (!completedSessions.length) {
      toast.error("At least one completed session is required.");
      return;
    }
    const escapeHtml = (value: string) =>
      value.replace(
        /[&<>"']/g,
        (char) =>
          ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
      );
    const printWindow = window.open("", "_blank", "width=900,height=700");
    if (!printWindow) {
      toast.error("Allow pop-ups to print the certificate.");
      return;
    }
    const first = date(completedSessions[0].session_date);
    const last = date(completedSessions[completedSessions.length - 1].session_date);
    printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8">
      <title>PainFix Certificate of Attendance</title>
      <style>
        body{font-family:Georgia,serif;color:#172033;padding:56px;text-align:center}
        .frame{border:8px double #032e61;padding:54px 42px;min-height:480px;display:flex;flex-direction:column;justify-content:center}
        .brand{font:700 16px Arial,sans-serif;letter-spacing:3px;color:#00854a}
        h1{font-size:38px;color:#032e61;margin:36px 0 18px}
        .name{font-size:30px;font-weight:700;margin:22px 0}
        .body{font-size:18px;line-height:1.7;max-width:680px;margin:0 auto}
        .meta{margin-top:32px;font:14px Arial,sans-serif;color:#64748b}
        .note{margin-top:44px;font:11px Arial,sans-serif;color:#64748b}
        @media print{body{padding:20px}}
      </style></head><body><main class="frame">
      <div class="brand">PAINFIX PHYSIOTHERAPY CLINIC · MULTAN</div>
      <h1>Certificate of Attendance</h1>
      <p class="body">This certificate confirms that</p>
      <div class="name">${escapeHtml(data.patient.full_name)}</div>
      <p class="body">attended <strong>${completedSessions.length}</strong> completed physiotherapy session(s) at PainFix.</p>
      <p class="meta">Attendance period: ${escapeHtml(first)} – ${escapeHtml(last)}</p>
      <p class="note">This document confirms attendance only. It is not a medical fitness certificate, prognosis, or certification of treatment outcome.</p>
      </main><script>window.onload=()=>window.print();</script></body></html>`);
    printWindow.document.close();
    printWindow.focus();
  };

  const printReceipt = (entry: Entry) => {
    if (!data) return;
    const escapeHtml = (value: string) =>
      value.replace(
        /[&<>"']/g,
        (char) =>
          ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
      );
    const receiptNumber = entry.reference || entry.id;
    const receiptWindow = window.open("", "_blank", "width=760,height=720");
    if (!receiptWindow) {
      toast.error("Allow pop-ups to print the receipt.");
      return;
    }
    receiptWindow.document.write(`<!doctype html>
      <html><head><meta charset="utf-8"><title>PainFix payment receipt</title>
      <style>
        body{font-family:Arial,sans-serif;color:#172033;padding:36px;max-width:720px;margin:auto}
        header{border-bottom:3px solid #032e61;padding-bottom:18px;margin-bottom:24px}
        h1{color:#032e61;margin:0 0 6px;font-size:25px}
        .muted{color:#64748b;font-size:13px}
        .row{display:flex;justify-content:space-between;gap:24px;padding:12px 0;border-bottom:1px solid #e2e8f0}
        .amount{font-size:28px;font-weight:700;color:#00854a;margin:24px 0}
        footer{margin-top:36px;border-top:1px solid #e2e8f0;padding-top:14px}
        @media print{body{padding:0}}
      </style></head><body>
      <header><h1>PainFix Physiotherapy Clinic</h1><div class="muted">Payment receipt · Multan</div></header>
      <div class="row"><strong>Receipt no.</strong><span>${escapeHtml(receiptNumber.slice(0, 18))}</span></div>
      <div class="row"><strong>Patient</strong><span>${escapeHtml(data.patient.full_name)}</span></div>
      <div class="row"><strong>Date</strong><span>${escapeHtml(date(entry.occurred_at))}</span></div>
      <div class="row"><strong>Description</strong><span>${escapeHtml(entry.description)}</span></div>
      <div class="row"><strong>Payment method</strong><span>${escapeHtml((entry.payment_method || "Not specified").replaceAll("_", " "))}</span></div>
      <div class="amount">Received: ${escapeHtml(money(Math.abs(Number(entry.amount))))}</div>
      <footer class="muted">This receipt confirms payment received by PainFix. Keep it for your records.<p class="digital-notice">This is a digitally generated receipt. No manual signature is required.</p></footer>
      <script>window.onload=()=>window.print();</script></body></html>`);
    receiptWindow.document.close();
    receiptWindow.focus();
  };

  const sendWhatsAppReminder = () => {
    if (!data) return;
    const next = (data.sessions ?? [])
      .filter(
        (s) =>
          !s.deleted_at &&
          s.status === "scheduled" &&
          new Date(s.session_date).getTime() >= Date.now(),
      )
      .sort((a, b) => a.session_date.localeCompare(b.session_date))[0];
    const message = [
      `Assalam-o-Alaikum ${data.patient.full_name},`,
      next
        ? `Your next PainFix physiotherapy session is scheduled for ${date(next.session_date)}.`
        : "",
      balance > 0
        ? `Your current outstanding balance is ${money(balance)}.`
        : balance < 0
          ? `Your account has an advance credit of ${money(-balance)}.`
          : "Your account is settled.",
      "Please contact PainFix if you need to reschedule.",
    ]
      .filter(Boolean)
      .join("\n");
    const phone = (data.patient.phone ?? "").replace(/[^0-9]/g, "");
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const createPlan = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Please sign in again.");
      const title = planTitle.trim();
      if (!title || title.length > 100) throw new Error("Plan title must be 1–100 characters.");
      if (planStartsOn && planEndsOn && planEndsOn < planStartsOn) {
        throw new Error("Plan end date cannot be earlier than its start date.");
      }
      const sessions = planType === "package" ? Number(packageSessions) : null;
      const fee = planType === "package" ? Number(packageFee) : null;
      const perFee =
        planType === "per_session"
          ? Number(perSessionFee)
          : planType === "custom" && perSessionFee
            ? Number(perSessionFee)
            : null;
      if (
        planType === "package" &&
        (!Number.isInteger(sessions) ||
          (sessions ?? 0) < 1 ||
          (sessions ?? 0) > 1000 ||
          fee == null ||
          !Number.isFinite(fee) ||
          fee < 0 ||
          fee > 1_000_000_000 ||
          Math.round(fee * 100) !== fee * 100)
      ) {
        throw new Error(
          "Enter 1–1,000 sessions and a valid package fee (maximum two decimal places).",
        );
      }
      if (
        planType === "per_session" &&
        (perFee == null ||
          !Number.isFinite(perFee) ||
          perFee < 0 ||
          perFee > 1_000_000_000 ||
          Math.round(perFee * 100) !== perFee * 100)
      ) {
        throw new Error("Enter a valid per-session fee (maximum two decimal places).");
      }
      if (
        planType === "custom" &&
        perFee != null &&
        (!Number.isFinite(perFee) ||
          perFee < 0 ||
          perFee > 1_000_000_000 ||
          Math.round(perFee * 100) !== perFee * 100)
      ) {
        throw new Error("Enter a valid default session fee or leave it blank.");
      }
      const { error } = await personalPatientDb.from("personal_patient_plans").insert({
        clinician_id: user.id,
        patient_id: patientId,
        plan_type: planType,
        title,
        package_sessions: sessions,
        package_fee: fee,
        per_session_fee: perFee,
        starts_on: planStartsOn || null,
        ends_on: planEndsOn || null,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setPlanOpen(false);
      setPlanStartsOn("");
      setPlanEndsOn("");
      toast.success("Billing plan saved.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not save plan."),
  });

  const createSession = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Please sign in again.");
      if (!sessionDate) throw new Error("Select a session date and time.");
      const selectedDate = sessionDate.slice(0, 10);
      if (activePlan?.starts_on && selectedDate < activePlan.starts_on) {
        throw new Error("This session is before the billing plan start date.");
      }
      if (activePlan?.ends_on && selectedDate > activePlan.ends_on) {
        throw new Error("This session is after the billing plan end date.");
      }
      const charge = activePlan?.plan_type === "package" ? 0 : Number(sessionCharge);
      if (!Number.isFinite(charge) || charge < 0) throw new Error("Enter a valid session fee.");
      const { error } = await personalPatientDb.from("personal_patient_sessions").insert({
        clinician_id: user.id,
        patient_id: patientId,
        plan_id: activePlan?.id ?? null,
        session_date: new Date(sessionDate).toISOString(),
        status: "scheduled",
        session_label: sessionLabel.trim() || null,
        charge_amount: charge,
        private_note: sessionNote.trim() || null,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setSessionOpen(false);
      setSessionDate("");
      setSessionLabel("");
      setSessionCharge(
        activePlan?.plan_type === "package" ? "0" : String(activePlan?.per_session_fee ?? ""),
      );
      setSessionNote("");
      toast.success("Session scheduled. It is not counted as completed yet.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not schedule session."),
  });

  const addPayment = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Please sign in again.");
      const amount = Number(paymentAmount);
      if (!Number.isFinite(amount) || amount <= 0)
        throw new Error("Enter a payment amount greater than zero.");
      const { error } = await personalPatientDb.from("personal_patient_ledger").insert({
        clinician_id: user.id,
        patient_id: patientId,
        entry_type: "payment",
        amount: -amount,
        description: paymentDescription.trim() || "Patient payment",
        payment_method: paymentMethod,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setPaymentOpen(false);
      setPaymentAmount("");
      setPaymentDescription("Patient payment");
      toast.success("Payment recorded.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not record payment."),
  });

  const reversePayment = useMutation({
    mutationFn: async (payment: Entry) => {
      if (!user?.id) throw new Error("Please sign in again.");
      if (payment.entry_type !== "payment" || Number(payment.amount) >= 0)
        throw new Error("Only a recorded payment can be excluded from totals.");
      const reference = `payment-reversal:${payment.id}`;
      if (data?.ledger.some((entry) => entry.reference === reference))
        throw new Error("This payment has already been reversed.");
      const { error } = await personalPatientDb.from("personal_patient_ledger").insert({
        clinician_id: user.id,
        patient_id: patientId,
        entry_type: "adjustment",
        amount: Math.abs(Number(payment.amount)),
        description: `Payment reversal: ${payment.description}`,
        reference,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      toast.success("Payment excluded from totals. The original entry remains in the history.");
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Could not reverse payment."),
  });

  const updatePatient = useMutation({
    mutationFn: async () => {
      if (!user?.id || !editName.trim()) throw new Error("Patient name is required.");
      const { error } = await personalPatientDb
        .from("personal_patients")
        .update({
          full_name: editName.trim(),
          phone: editPhone.trim() || null,
          email: editEmail.trim() || null,
          private_notes: editNotes.trim() || null,
        })
        .eq("id", patientId)
        .eq("clinician_id", user.id)
        .select("id")
        .single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setEditOpen(false);
      toast.success("Patient details updated.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not update patient."),
  });

  const addCorrection = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Please sign in again.");
      const amount = Number(correctionAmount);
      if (!Number.isFinite(amount) || amount <= 0)
        throw new Error("Enter an amount greater than zero.");
      const { error } = await personalPatientDb.from("personal_patient_ledger").insert({
        clinician_id: user.id,
        patient_id: patientId,
        entry_type: correctionType === "refund" ? "refund" : "adjustment",
        amount: correctionType === "reduce_balance" ? -amount : amount,
        description:
          correctionDescription.trim() ||
          (correctionType === "refund"
            ? "Patient refund"
            : correctionType === "add_charge"
              ? "Missed charge added"
              : "Balance reduced"),
        reference: crypto.randomUUID(),
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setCorrectionOpen(false);
      setCorrectionAmount("");
      setCorrectionDescription("");
      setCorrectionType("refund");
      toast.success("Correction saved. Previous records were preserved.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not record correction."),
  });

  const managePortal = useMutation({
    mutationFn: async (action: "create_or_rotate" | "revoke") => {
      if (action === "create_or_rotate" && !/^\d{6}$/.test(portalPin))
        throw new Error("Enter a six-digit PIN.");
      const { data, error } = await supabase.functions.invoke("manage-patient-portal", {
        body: { action, patientId, ...(action === "create_or_rotate" ? { pin: portalPin } : {}) },
      });
      if (error || data?.error)
        throw new Error(data?.error || error?.message || "Could not update patient portal access.");
      return data as { token?: string; revoked?: boolean };
    },
    onSuccess: (result) => {
      if (result.token) {
        setPortalUrl(`${window.location.origin}/patient-portal/${result.token}`);
        toast.success("Patient portal link created. Share the PIN separately.");
      } else if (result.revoked) {
        setPortalUrl("");
        toast.success("Patient portal access disabled.");
      }
    },
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Portal access could not be updated."),
  });

  const deleteSession = useMutation({
    mutationFn: async (id: string) => {
      if (!user?.id) throw new Error("Your admin session has expired. Sign in again.");
      const session = visibleSessions.find((item) => item.id === id);
      if (!session || session.status !== "scheduled") {
        throw new Error("Only scheduled sessions can be removed. Completed history is protected.");
      }
      const { error } = await personalPatientDb
        .from("personal_patient_sessions")
        .update({ deleted_at: new Date().toISOString() })
        .eq("id", id)
        .eq("patient_id", patientId)
        .eq("clinician_id", user.id)
        .is("deleted_at", null)
        .select("id")
        .single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      toast.success("Session removed from the calendar. Its audit history is preserved.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not remove session."),
  });

  const saveCalendarBlock = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Your admin session has expired. Sign in again.");
      const { error } = await personalPatientDb.from("personal_patient_calendar_blocks").insert({
        clinician_id: user.id,
        patient_id: patientId,
        block_date: selectedCalendarDate,
        block_type: leaveType,
        note: leaveNote.trim() || null,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      setLeaveOpen(false);
      setLeaveNote("");
      toast.success(leaveType === "leave" ? "Leave added to this date." : "Day marked off.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not mark this date."),
  });

  const removeCalendarBlock = useMutation({
    mutationFn: async (id: string) => {
      if (!user?.id) throw new Error("Your admin session has expired. Sign in again.");
      const { error } = await personalPatientDb
        .from("personal_patient_calendar_blocks")
        .delete()
        .eq("id", id)
        .eq("patient_id", patientId)
        .eq("clinician_id", user.id);
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      toast.success("Calendar mark removed.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not remove calendar mark."),
  });

  const updateSession = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "completed" | "cancelled" | "rescheduled";
    }) => {
      if (!user?.id) throw new Error("Your admin session has expired. Sign in again.");
      const { error } = await personalPatientDb
        .from("personal_patient_sessions")
        .update({
          status,
          completed_at: status === "completed" ? new Date().toISOString() : null,
        })
        .eq("id", id)
        .eq("patient_id", patientId)
        .eq("clinician_id", user.id)
        .select("id")
        .single();
      if (error) throw error;
    },
    onSuccess: async () => {
      await refresh();
      toast.success("Session status updated.");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not update session."),
  });

  const activePlanCompleted = activePlan
    ? (data?.sessions ?? []).filter((s) => s.plan_id === activePlan.id && s.status === "completed")
        .length
    : 0;
  const remaining =
    activePlan?.plan_type === "package" && activePlan.package_sessions != null
      ? Math.max(0, activePlan.package_sessions - activePlanCompleted)
      : null;

  if (!canManageOwnLedger) return <Navigate to="/admin" replace />;

  if (query.isLoading)
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-72" />
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    );
  if (query.isError || !data) return <AdminQueryError onRetry={() => void query.refetch()} />;

  return (
    <div
      className="personal-patients-portal min-w-0 w-full space-y-6 overflow-x-hidden"
      dir={language === "ur" ? "rtl" : "ltr"}
    >
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLanguage(language === "en" ? "ur" : "en")}
        >
          {t.language}
        </Button>
      </div>
      <Link
        to="/admin/personal-patients"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.back}
      </Link>
      <AdminPageHeader
        title={data.patient.full_name}
        description={[
          [data.patient.phone, data.patient.email].filter(Boolean).join(" · "),
          `Patient ID ${data.patient.id.slice(0, 8).toUpperCase()}`,
          data.patient.status.replace("_", " "),
        ]
          .filter(Boolean)
          .join("  ·  ")}
        actions={
          <div className="flex flex-wrap gap-2">
            {data.sessions.some((session) => session.status === "completed") && (
              <Button variant="outline" onClick={printAttendanceCertificate}>
                <Printer className="mr-2 h-4 w-4" />
                {language === "ur" ? "حاضری سرٹیفکیٹ" : "Attendance certificate"}
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                setEditName(data.patient.full_name);
                setEditPhone(data.patient.phone ?? "");
                setEditEmail(data.patient.email ?? "");
                setEditNotes(data.patient.private_notes ?? "");
                setEditOpen(true);
              }}
            >
              <Pencil className="mr-2 h-4 w-4" />
              {language === "ur" ? "ترمیم" : "Edit patient"}
            </Button>
            <Button variant="outline" onClick={() => setPlanOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              {t.plan}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSessionCharge(
                  activePlan?.plan_type === "package"
                    ? "0"
                    : String(activePlan?.per_session_fee ?? ""),
                );
                setSessionOpen(true);
              }}
            >
              <CalendarPlus className="mr-2 h-4 w-4" />
              {t.addSession}
            </Button>
            <Button variant="outline" onClick={() => setPortalOpen(true)}>
              <ShieldCheck className="mr-2 h-4 w-4" />
              {language === "ur" ? "مریض پورٹل" : "Patient portal"}
            </Button>
            <Button onClick={() => setPaymentOpen(true)}>
              <CreditCard className="mr-2 h-4 w-4" />
              {t.payment}
            </Button>
          </div>
        }
      />
      <div className="flex flex-wrap justify-end gap-2">
        <Button size="sm" variant="outline" onClick={sendWhatsAppReminder}>
          <MessageCircle className="mr-2 h-4 w-4" />
          {language === "ur" ? "واٹس ایپ یاد دہانی" : "WhatsApp reminder"}
        </Button>
      </div>
      {data.patient.private_notes && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t.privateNotes}
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{data.patient.private_notes}</p>
        </div>
      )}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[
          {
            label: t.completed,
            value: completed,
            hint: "Sessions attended",
            tone: "default",
          },
          {
            label: t.upcoming,
            value: scheduled,
            hint: "Scheduled visits",
            tone: "default",
          },
          {
            label: t.charges,
            value: money(totalCharges),
            hint: "Total billed",
            tone: "default",
          },
          {
            label: t.received,
            value: money(received),
            hint: "Payments received",
            tone: "success",
          },
          {
            label: t.due,
            value: money(Math.max(0, balance)),
            hint:
              balance < 0
                ? "Account has advance credit"
                : balance === 0
                  ? "Account settled"
                  : "Payment required",
            tone: balance > 0 ? "warning" : "default",
          },
        ].map((x) => (
          <div
            key={x.label}
            className={`rounded-xl border bg-card px-4 py-4 shadow-sm ${
              x.tone === "warning"
                ? "border-amber-300/70 dark:border-amber-700/60"
                : "border-border"
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {x.label}
            </p>
            <p
              className={`mt-3 text-xl font-semibold tracking-tight tabular-nums ${
                x.tone === "success"
                  ? "text-emerald-700 dark:text-emerald-300"
                  : x.tone === "warning"
                    ? "text-amber-700 dark:text-amber-300"
                    : "text-foreground"
              }`}
            >
              {x.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{x.hint}</p>
          </div>
        ))}
      </section>
      <PatientTreatmentCertificate
        clinicianId={user?.id ?? ""}
        patient={{ id: data.patient.id, full_name: data.patient.full_name }}
        sessions={visibleSessions}
        ledger={data.ledger}
      />
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold">{t.billing}</h2>
            <Badge variant={balance > 0 ? "destructive" : "secondary"}>
              {balance > 0 ? t.due : balance < 0 ? t.credit : t.settled}
            </Badge>
          </div>
          <p className="mt-3 text-3xl font-semibold">{money(Math.abs(balance))}</p>
          <p className="text-xs text-muted-foreground">
            {balance > 0 ? t.due : balance < 0 ? t.credit : t.settled}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-muted-foreground">{t.plan}</p>
              <p className="mt-1 font-medium">{activePlan?.title ?? t.noPlan}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{t.remaining}</p>
              <p className="mt-1 font-medium">{remaining == null ? "—" : remaining}</p>
            </div>
          </div>
        </section>
        <section className="rounded-xl border border-border bg-card p-4">
          <h2 className="font-semibold">{t.plans}</h2>
          {data.plans.length ? (
            <div className="mt-3 space-y-3">
              {data.plans.map((p) => (
                <div
                  key={p.id}
                  className="flex min-w-0 flex-col gap-3 border-t border-border pt-3 first:border-0 first:pt-0 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{p.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {p.plan_type === "package"
                        ? `${p.package_sessions} sessions · ${money(Number(p.package_fee ?? 0))} total`
                        : p.plan_type === "per_session"
                          ? `${money(Number(p.per_session_fee ?? 0))} per session`
                          : p.per_session_fee == null
                            ? "Custom billing · fee set per session"
                            : `${money(Number(p.per_session_fee))} default session fee`}
                    </p>
                    {p.plan_type === "package" && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {(() => {
                          const used = visibleSessions.filter(
                            (session) => session.plan_id === p.id && session.status === "completed",
                          ).length;
                          return `${used} completed · ${Math.max(0, Number(p.package_sessions ?? 0) - used)} remaining`;
                        })()}
                      </p>
                    )}
                    {(p.starts_on || p.ends_on) && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Validity: {p.starts_on ?? "No start date"} – {p.ends_on ?? "No end date"}
                      </p>
                    )}
                  </div>
                  <Badge variant={p.is_active ? "default" : "secondary"}>
                    {p.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No billing plan added yet.</p>
          )}
        </section>
      </div>
      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-semibold">
              {language === "ur" ? "سیشن کیلنڈر" : "Session calendar"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => navigateCalendarMonth(-1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <p className="min-w-32 text-center text-sm font-medium">
              {new Intl.DateTimeFormat(language === "ur" ? "ur-PK" : "en-US", {
                month: "long",
                year: "numeric",
              }).format(calendarMonth)}
            </p>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => navigateCalendarMonth(1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {(language === "ur"
            ? ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"]
            : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
          ).map((day) => (
            <div
              key={day}
              className="py-2 text-center text-[11px] font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}
          {calendarDays.map((day, index) => {
            const daySessions =
              day == null
                ? []
                : monthSessions.filter(
                    (session) => new Date(session.session_date).getDate() === day,
                  );
            const dateKey =
              day == null
                ? ""
                : String(calendarMonth.getFullYear()) +
                  "-" +
                  String(calendarMonth.getMonth() + 1).padStart(2, "0") +
                  "-" +
                  String(day).padStart(2, "0");
            const dayBlock =
              day == null
                ? undefined
                : data.calendarBlocks.find((calendarBlock) => calendarBlock.block_date === dateKey);
            const selected = dateKey === selectedCalendarDate;

            return (
              <div key={day == null ? "blank-" + index : day} className="min-h-16">
                {day != null && (
                  <button
                    type="button"
                    onClick={() => setSelectedCalendarDate(dateKey)}
                    aria-pressed={selected}
                    className={
                      selected
                        ? "flex h-full min-h-16 w-full flex-col items-start rounded-md border border-primary bg-primary/10 p-1.5 text-left ring-1 ring-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        : "flex h-full min-h-16 w-full flex-col items-start rounded-md border border-border bg-background p-1.5 text-left transition-colors hover:border-primary/60 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    }
                  >
                    <span className="text-xs font-semibold">{day}</span>
                    {dayBlock && (
                      <span
                        className={
                          dayBlock.block_type === "leave"
                            ? "mt-1 rounded bg-amber-100 px-1 py-0.5 text-[9px] font-semibold text-amber-900"
                            : "mt-1 rounded bg-slate-200 px-1 py-0.5 text-[9px] font-semibold text-slate-800"
                        }
                      >
                        {dayBlock.block_type === "leave" ? "Leave" : "Off"}
                      </span>
                    )}
                    {daySessions.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {daySessions.map((session) => (
                          <span
                            key={session.id}
                            title={session.status}
                            className={
                              session.status === "completed"
                                ? "h-2 w-2 rounded-full bg-emerald-500"
                                : session.status === "cancelled"
                                  ? "h-2 w-2 rounded-full bg-rose-500"
                                  : session.status === "rescheduled"
                                    ? "h-2 w-2 rounded-full bg-amber-500"
                                    : "h-2 w-2 rounded-full bg-blue-500"
                            }
                          />
                        ))}
                      </div>
                    )}
                    {daySessions.length > 0 && (
                      <span className="mt-1 text-[10px] text-muted-foreground">
                        {daySessions.length} {daySessions.length === 1 ? "session" : "sessions"}
                      </span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-lg border border-border bg-muted/20 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">
                {new Date(selectedCalendarDate + "T00:00:00").toLocaleDateString(
                  language === "ur" ? "ur-PK" : "en-PK",
                  { weekday: "long", day: "numeric", month: "long", year: "numeric" },
                )}
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedDaySessions.length}{" "}
                {selectedDaySessions.length === 1 ? "session" : "sessions"}
                {selectedDayBlock
                  ? " · " + (selectedDayBlock.block_type === "leave" ? "Leave" : "Off day")
                  : ""}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={openSessionForDate} disabled={Boolean(selectedDayBlock)}>
                <CalendarPlus className="mr-1 h-4 w-4" />
                Add session
              </Button>
              {selectedDayBlock ? (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={removeCalendarBlock.isPending}
                  onClick={() => removeCalendarBlock.mutate(selectedDayBlock.id)}
                >
                  Remove off / leave
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setLeaveType("off");
                    setLeaveNote("");
                    setLeaveOpen(true);
                  }}
                >
                  <CalendarOff className="mr-1 h-4 w-4" />
                  Add off / leave
                </Button>
              )}
            </div>
          </div>
          {selectedDaySessions.length > 0 ? (
            <div className="mt-3 divide-y divide-border">
              {selectedDaySessions.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      {session.session_label || "Physiotherapy session"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(session.session_date).toLocaleTimeString(
                        language === "ur" ? "ur-PK" : "en-PK",
                        { hour: "numeric", minute: "2-digit" },
                      )}{" "}
                      {session.status}
                    </p>
                  </div>
                  {session.status === "scheduled" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      disabled={deleteSession.isPending}
                      onClick={() => {
                        if (
                          window.confirm(
                            "Remove this scheduled session from the calendar? Its audit history will be retained.",
                          )
                        ) {
                          deleteSession.mutate(session.id);
                        }
                      }}
                    >
                      <Trash2 className="mr-1 h-4 w-4" />
                      Delete
                    </Button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">
              No sessions on this date. Select Add session to schedule one.
            </p>
          )}
          {selectedDayBlock?.note && (
            <p className="mt-2 text-xs text-muted-foreground">Note: {selectedDayBlock.note}</p>
          )}
          {selectedDayBlock && (
            <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
              This date is marked off / leave. Remove the mark before adding a session.
            </p>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <i className="h-2 w-2 rounded-full bg-emerald-500" />
            {language === "ur" ? "مکمل" : "Completed"}
          </span>
          <span className="flex items-center gap-1">
            <i className="h-2 w-2 rounded-full bg-blue-500" />
            {language === "ur" ? "شیڈول" : "Scheduled"}
          </span>
          <span className="flex items-center gap-1">
            <i className="h-2 w-2 rounded-full bg-rose-500" />
            {language === "ur" ? "منسوخ" : "Cancelled"}
          </span>
          <span className="flex items-center gap-1">
            <i className="h-2 w-2 rounded-full bg-amber-500" />
            {language === "ur" ? "دوبارہ شیڈول" : "Rescheduled"}
          </span>
        </div>
      </section>
      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{t.sessions}</h2>
          <Badge variant="secondary">{visibleSessions.length} total</Badge>
        </div>
        {visibleSessions.length ? (
          <div className="mt-3 divide-y divide-border">
            {visibleSessions.map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-medium">{s.session_label || "Physiotherapy session"}</p>
                  <p className="text-sm text-muted-foreground">
                    {date(s.session_date)} · {money(Number(s.charge_amount))}
                  </p>
                  {s.private_note && (
                    <p className="mt-1 text-xs text-muted-foreground">{s.private_note}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      s.status === "completed"
                        ? "default"
                        : s.status === "cancelled"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {s.status}
                  </Badge>
                  {s.status === "scheduled" && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={updateSession.isPending}
                        onClick={() => updateSession.mutate({ id: s.id, status: "completed" })}
                      >
                        <CheckCircle2 className="mr-1 h-4 w-4" />
                        {t.markComplete}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={updateSession.isPending}
                        onClick={() => updateSession.mutate({ id: s.id, status: "cancelled" })}
                      >
                        {t.cancel}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={updateSession.isPending}
                        onClick={() => updateSession.mutate({ id: s.id, status: "rescheduled" })}
                      >
                        {t.rescheduled}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">No sessions scheduled yet.</p>
        )}
      </section>
      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{t.statement}</h2>
          <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:flex-wrap">
            <Button
              className="w-full sm:w-auto"
              size="sm"
              variant="outline"
              onClick={() => setCorrectionOpen(true)}
            >
              <SlidersHorizontal className="mr-1 h-4 w-4" />
              {language === "ur" ? "غلطی درست کریں" : "Fix a mistake"}
            </Button>
            <Button className="w-full sm:w-auto" size="sm" variant="outline" onClick={exportCsv}>
              <Download className="mr-1 h-4 w-4" />
              {language === "ur" ? "CSV ایکسپورٹ" : "Export CSV"}
            </Button>
            <Button
              className="w-full sm:w-auto"
              size="sm"
              variant="outline"
              onClick={() => window.print()}
            >
              <Printer className="mr-1 h-4 w-4" />
              {language === "ur" ? "PDF / پرنٹ" : "Print / PDF"}
            </Button>
          </div>
        </div>
        <p className="mt-1 text-xs leading-6 text-muted-foreground">
          {language === "ur"
            ? "بیلنس صفر کرنے کے لیے منفی رقم درج نہ کریں۔ اصل ادائیگی ریکارڈ کریں اور صرف غلط اندراج کی درستگی کے لیے اصلاح کا اختیار استعمال کریں۔"
            : "You never need to type a minus sign or manually set the balance to zero. Record real payments here; use “Fix a mistake” only for corrections."}
        </p>
        {data.ledger.length ? (
          <div className="mt-3 divide-y divide-border">
            {data.ledger.map((e) => (
              <div
                key={e.id}
                className="flex min-w-0 flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="break-words font-medium">{e.description}</p>
                  <p className="break-words text-xs text-muted-foreground">
                    {date(e.occurred_at)}
                    {e.payment_method ? ` · ${e.payment_method.replace("_", " ")}` : ""}
                    {e.reference ? ` · Ref ${e.reference.slice(0, 8)}` : ""}
                  </p>
                </div>
                <div className="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                  {e.entry_type === "payment" && (
                    <>
                      <Button
                        className="w-full sm:w-auto"
                        size="sm"
                        variant="ghost"
                        onClick={() => printReceipt(e)}
                      >
                        <Printer className="mr-1 h-3.5 w-3.5" />
                        Receipt
                      </Button>
                      <Button
                        className="w-full sm:w-auto"
                        size="sm"
                        variant="outline"
                        disabled={
                          reversePayment.isPending ||
                          data.ledger.some(
                            (entry) => entry.reference === `payment-reversal:${e.id}`,
                          )
                        }
                        onClick={() => {
                          if (
                            window.confirm(
                              "Exclude this payment from totals? The original entry will remain in the audit history.",
                            )
                          ) {
                            reversePayment.mutate(e);
                          }
                        }}
                      >
                        Exclude from totals
                      </Button>
                    </>
                  )}
                  <p
                    className={`self-start font-semibold tabular-nums sm:self-auto ${e.amount < 0 ? "text-emerald-600" : "text-foreground"}`}
                  >
                    {e.amount < 0 ? "− " : "+ "}
                    {money(Math.abs(Number(e.amount)))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">No financial entries yet.</p>
        )}
      </section>
      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="font-semibold">
          {language === "ur" ? "تبدیلیوں کی ہسٹری" : "Change history"}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {language === "ur"
            ? "سیشنز، ادائیگیوں اور پلان میں تبدیلیوں کا ریکارڈ۔"
            : "Recorded changes to sessions, payments, plans and patient details."}
        </p>
        {data.audit.length ? (
          <div className="mt-3 divide-y divide-border">
            {data.audit.map((event) => (
              <div
                key={event.id}
                className="flex min-w-0 flex-col gap-2 py-2 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{event.action.replaceAll("_", " ")}</p>
                  <p className="text-xs text-muted-foreground">{event.entity_type}</p>
                </div>
                <p className="shrink-0 text-xs text-muted-foreground">{date(event.created_at)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">No changes recorded yet.</p>
        )}
      </section>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === "ur" ? "مریض کی تفصیل میں ترمیم" : "Edit patient details"}
            </DialogTitle>
            <DialogDescription>
              Historical sessions and financial records are preserved.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              updatePatient.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>Patient name</Label>
              <Input
                value={editName}
                onChange={(event) => setEditName(event.target.value)}
                maxLength={160}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Phone</Label>
              <Input value={editPhone} onChange={(event) => setEditPhone(event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Email</Label>
              <Input
                type="email"
                value={editEmail}
                onChange={(event) => setEditEmail(event.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Private clinician notes</Label>
              <Textarea
                rows={4}
                value={editNotes}
                onChange={(event) => setEditNotes(event.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updatePatient.isPending}>
                {updatePatient.isPending ? "Saving…" : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={correctionOpen} onOpenChange={setCorrectionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === "ur" ? "غلطی درست کریں" : "Fix a ledger mistake"}
            </DialogTitle>
            <DialogDescription>
              Use this only to correct a genuine mistake. Previous records stay unchanged; a new
              correction is added.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              addCorrection.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>What do you need to correct?</Label>
              <select
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={correctionType}
                onChange={(event) => setCorrectionType(event.target.value as typeof correctionType)}
              >
                <option value="refund">I returned money to the patient</option>
                <option value="add_charge">I forgot to add a charge</option>
                <option value="reduce_balance">Waive or reduce an amount owed</option>
              </select>
              <p className="text-xs text-muted-foreground">
                {correctionType === "refund"
                  ? "Choose this only when you actually gave money back."
                  : correctionType === "add_charge"
                    ? "Adds the missed amount to what the patient owes."
                    : "Reduces what the patient owes. It does not record a payment."}
              </p>
            </div>
            <div className="space-y-1">
              <Label>Amount (PKR)</Label>
              <Input
                type="number"
                min="1"
                step="1"
                value={correctionAmount}
                onChange={(event) => setCorrectionAmount(event.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Reason (required)</Label>
              <Input
                value={correctionDescription}
                onChange={(event) => setCorrectionDescription(event.target.value)}
                placeholder="e.g. Fee entered incorrectly"
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCorrectionOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={addCorrection.isPending}>
                {addCorrection.isPending ? "Saving…" : "Record correction"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={portalOpen} onOpenChange={setPortalOpen}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-lg">
          <div className="h-1 bg-[#00A859]" />
          <DialogHeader className="px-6 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00A859]">
              PainFix · Secure patient access
            </p>
            <DialogTitle>
              {language === "ur" ? "مریض کے پورٹل تک رسائی" : "Patient portal access"}
            </DialogTitle>
            <DialogDescription>
              {language === "ur"
                ? "مستقل لنک بنائیں اور چھ ہندسوں کا پن الگ سے مریض کو دیں۔"
                : "Create a permanent link and share the six-digit PIN with the patient separately."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 px-6 pb-2">
            <div className="space-y-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
              <Label>{language === "ur" ? "چھ ہندسوں کا پن" : "Set a six-digit patient PIN"}</Label>
              <Input
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                maxLength={6}
                value={portalPin}
                onChange={(e) => setPortalPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="••••••"
                className="h-12 bg-white text-center text-xl font-semibold tracking-[0.5em]"
              />
            </div>
            <Button
              className="h-11 w-full bg-[#032E61] hover:bg-[#032E61]/90"
              disabled={managePortal.isPending || portalPin.length !== 6}
              onClick={() => managePortal.mutate("create_or_rotate")}
            >
              {managePortal.isPending
                ? "…"
                : language === "ur"
                  ? "لنک بنائیں / پن تبدیل کریں"
                  : "Create link / rotate PIN"}
            </Button>
            {portalUrl && (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
                <Label>{language === "ur" ? "مریض کا لنک" : "Patient link"}</Label>
                <Input readOnly value={portalUrl} />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      void navigator.clipboard
                        .writeText(portalUrl)
                        .then(() => toast.success("Link copied."));
                    }}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    {language === "ur" ? "لنک کاپی کریں" : "Copy link"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const msg = encodeURIComponent(
                        `Assalam-o-Alaikum. Your PainFix patient record is available here: ${portalUrl}. Please enter the six-digit PIN shared separately.`,
                      );
                      window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
                    }}
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    void navigator.clipboard
                      .writeText(portalPin)
                      .then(() => toast.success("PIN copied. Share it separately from the link."));
                  }}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  {language === "ur" ? "پن الگ سے کاپی کریں" : "Copy PIN separately"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  {language === "ur"
                    ? "سیکیورٹی کے لیے پن واٹس ایپ لنک کے ساتھ نہ بھیجیں؛ اسے الگ ذریعے سے شیئر کریں۔"
                    : "For security, do not send the PIN in the same WhatsApp message as the link."}
                </p>
              </div>
            )}
            <Button
              variant="destructive"
              className="w-full"
              disabled={managePortal.isPending}
              onClick={() => managePortal.mutate("revoke")}
            >
              {language === "ur" ? "پورٹل رسائی بند کریں" : "Disable patient portal access"}
            </Button>
          </div>
          <DialogFooter className="border-t border-slate-200 px-6 py-4">
            <Button variant="outline" onClick={() => setPortalOpen(false)}>
              {t.cancel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={planOpen} onOpenChange={setPlanOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.addPlan}</DialogTitle>
            <DialogDescription>
              Package fees are charged once when the plan is saved. Included sessions are not
              charged again.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              createPlan.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>{language === "ur" ? "بلنگ کی قسم" : "Billing type"}</Label>
              <select
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={planType}
                onChange={(e) => setPlanType(e.target.value as typeof planType)}
              >
                <option value="package">Package fee</option>
                <option value="per_session">Per-session fee</option>
                <option value="custom">Custom fee</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>{language === "ur" ? "پلان کا عنوان" : "Plan title"}</Label>
              <Input
                value={planTitle}
                onChange={(e) => setPlanTitle(e.target.value)}
                maxLength={100}
                required
              />
              <p className="text-xs text-muted-foreground">
                Use a clear name patients can recognise, e.g. 10-session rehabilitation package.
              </p>
            </div>
            {planType === "package" && (
              <>
                <div className="space-y-1">
                  <Label>{language === "ur" ? "شامل سیشنز" : "Included sessions"}</Label>
                  <Input
                    type="number"
                    min="1"
                    step="1"
                    value={packageSessions}
                    onChange={(e) => setPackageSessions(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label>
                    {language === "ur" ? "پیکیج کی کل فیس (روپے)" : "Total package fee (PKR)"}
                  </Label>
                  <Input
                    type="number"
                    min="0"
                    step="1"
                    value={packageFee}
                    onChange={(e) => setPackageFee(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
            {planType !== "package" && (
              <div className="space-y-1">
                <Label>
                  {planType === "per_session"
                    ? "Fee per completed session (PKR)"
                    : "Default session fee (optional)"}
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="1000000000"
                  step="0.01"
                  value={perSessionFee}
                  onChange={(e) => setPerSessionFee(e.target.value)}
                  required={planType === "per_session"}
                />
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Plan starts on (optional)</Label>
                <Input
                  type="date"
                  value={planStartsOn}
                  onChange={(e) => setPlanStartsOn(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Plan ends on (optional)</Label>
                <Input
                  type="date"
                  min={planStartsOn || undefined}
                  value={planEndsOn}
                  onChange={(e) => setPlanEndsOn(e.target.value)}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Dates describe the plan’s validity. They do not automatically cancel or delete
              scheduled sessions.
            </p>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setPlanOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createPlan.isPending}>
                {createPlan.isPending ? "Saving…" : "Save plan"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={leaveOpen} onOpenChange={setLeaveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark {selectedCalendarDate} as off / leave</DialogTitle>
            <DialogDescription>
              This marks the selected date in this patient’s calendar. It does not alter existing
              sessions or billing records.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              saveCalendarBlock.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>Type</Label>
              <select
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={leaveType}
                onChange={(event) => setLeaveType(event.target.value as "off" | "leave")}
              >
                <option value="off">Off day</option>
                <option value="leave">Leave</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>Note (optional)</Label>
              <Input
                value={leaveNote}
                onChange={(event) => setLeaveNote(event.target.value)}
                placeholder="e.g. Clinic closed"
                maxLength={240}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setLeaveOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saveCalendarBlock.isPending}>
                {saveCalendarBlock.isPending ? "Saving…" : "Save date"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={sessionOpen} onOpenChange={setSessionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.schedule}</DialogTitle>
            <DialogDescription>
              Add the visit here, then mark it complete after the patient attends. The balance
              updates automatically.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              createSession.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>{language === "ur" ? "تاریخ اور وقت" : "Date and time"}</Label>
              <Input
                type="datetime-local"
                value={sessionDate}
                onChange={(e) => setSessionDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>
                {language === "ur" ? "سیشن کا عنوان (اختیاری)" : "Session label (optional)"}
              </Label>
              <Input
                value={sessionLabel}
                onChange={(e) => setSessionLabel(e.target.value)}
                placeholder="e.g. Follow-up session"
              />
            </div>
            {activePlan?.plan_type === "package" ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                <p className="font-medium">Included in prepaid package</p>
                <p className="mt-1 text-xs">
                  No extra fee is needed. This visit will not add another charge.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <Label>{activePlan ? "Session fee (PKR)" : "Visit fee (PKR)"}</Label>
                <Input
                  type="number"
                  min="0"
                  step="1"
                  value={sessionCharge}
                  onChange={(e) => setSessionCharge(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  {activePlan
                    ? "Your saved session fee is filled in. It is charged only after you mark the visit complete."
                    : "Enter the fee for this visit. Enter 0 only if the visit is free."}
                </p>
              </div>
            )}
            <div className="space-y-1">
              <Label>{language === "ur" ? "معالج کا نجی نوٹ" : "Private clinician note"}</Label>
              <Textarea
                rows={2}
                value={sessionNote}
                onChange={(e) => setSessionNote(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setSessionOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createSession.isPending}>
                {createSession.isPending ? "Saving…" : "Schedule session"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.recordPayment}</DialogTitle>
            <DialogDescription>
              Enter the amount you actually received as a normal positive number. The system updates
              the balance automatically. Extra payment stays as credit. Do not enter 0 or a minus
              sign to clear the balance.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              addPayment.mutate();
            }}
          >
            <div className="space-y-1">
              <Label>{language === "ur" ? "وصول شدہ رقم (روپے)" : "Amount received (PKR)"}</Label>
              <Input
                type="number"
                min="1"
                step="1"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>{language === "ur" ? "ادائیگی کا طریقہ" : "Payment method"}</Label>
              <select
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="cash">Cash</option>
                <option value="bank_transfer">Bank transfer</option>
                <option value="jazzcash">JazzCash</option>
                <option value="easypaisa">Easypaisa</option>
                <option value="card">Card</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>{language === "ur" ? "تفصیل" : "Description"}</Label>
              <Input
                value={paymentDescription}
                onChange={(e) => setPaymentDescription(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setPaymentOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={addPayment.isPending}>
                {addPayment.isPending ? "Saving…" : "Record payment"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
