import type { Invoice, Payment, Receipt } from "./types";

// Ringkasan pemasukan: gabungan pemasukan dari web (invoice & kwitansi)
// dan pemasukan manual / offline (tabel payments).

export type IncomeMonth = {
  month: string; // YYYY-MM (atau "unknown")
  web: number;
  manual: number;
  total: number;
  count: number;
};

export type IncomeSummary = {
  web: number;
  manual: number;
  total: number;
  months: IncomeMonth[]; // terbaru lebih dulu
};

function monthOf(dateStr: string): string {
  const m = (dateStr || "").trim().slice(0, 7);
  return /^\d{4}-\d{2}$/.test(m) ? m : "";
}

export function summarizeIncome(invoices: Invoice[], receipts: Receipt[], payments: Payment[]): IncomeSummary {
  const byMonth: Record<string, IncomeMonth> = {};
  const ensure = (m: string): IncomeMonth => {
    const key = m || "unknown";
    if (!byMonth[key]) byMonth[key] = { month: key, web: 0, manual: 0, total: 0, count: 0 };
    return byMonth[key];
  };

  let web = 0;
  const addWeb = (month: string, amount: number) => {
    if (!amount) return;
    const row = ensure(month);
    row.web += amount;
    row.total += amount;
    row.count += 1;
    web += amount;
  };

  // Kwitansi yang sudah terhubung ke invoice tidak dihitung dua kali
  // bersama invoice.paid: per invoice dipakai nilai terbesar antara
  // total kwitansi atau jumlah "Dibayar" pada invoice.
  const usedReceipt = new Set<string>();

  for (const inv of invoices) {
    const linked = receipts.filter((r) => {
      if (usedReceipt.has(r.id)) return false;
      if (r.invoice_no && r.invoice_no === inv.invoice_no) return true;
      if (!r.invoice_no && r.order_code && inv.order_code && r.order_code === inv.order_code) return true;
      return false;
    });
    linked.forEach((r) => usedReceipt.add(r.id));

    const receiptsTotal = linked.reduce((s, r) => s + (r.amount || 0), 0);
    const paid = inv.paid || 0;

    linked.forEach((r) => addWeb(monthOf(r.paid_at) || monthOf(inv.issued_at), r.amount || 0));

    const extra = Math.max(0, paid - receiptsTotal);
    if (extra > 0) addWeb(monthOf(inv.issued_at), extra);
  }

  // Kwitansi yang tidak terhubung ke invoice mana pun tetap dihitung.
  for (const r of receipts) {
    if (usedReceipt.has(r.id)) continue;
    addWeb(monthOf(r.paid_at), r.amount || 0);
  }

  let manual = 0;
  for (const p of payments) {
    const amount = p.amount || 0;
    if (!amount) continue;
    const row = ensure(monthOf(p.paid_at));
    row.manual += amount;
    row.total += amount;
    row.count += 1;
    manual += amount;
  }

  const months = Object.values(byMonth).sort((a, b) => b.month.localeCompare(a.month));
  return { web, manual, total: web + manual, months };
}
