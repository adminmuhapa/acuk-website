import { hasSupabase, createClient } from "./supabase/client";
import { orders as demoOrders, orderProgress as demoProgress } from "./data";
import type { Order, OrderProgress } from "./types";

export async function lookupOrder(code: string): Promise<{ order: Order; progress: OrderProgress[] } | null> {
  const q = code.trim();
  if (!q) return null;

  if (hasSupabase()) {
    try {
      const sb = createClient();
      const { data, error } = await sb.rpc("track_order", { p_code: q });
      if (error) throw error;
      if (!data || !data.order) return null;
      const o = data.order;
      const order: Order = {
        id: String(o.id),
        order_code: String(o.order_code),
        customer_name: String(o.customer_name ?? ""),
        customer_phone: "",
        service: String(o.service ?? ""),
        description: String(o.description ?? ""),
        status: o.status as Order["status"],
        progress: Number(o.progress ?? 0),
        total: Number(o.total ?? 0),
        paid: Number(o.paid ?? 0),
        estimated_done: o.estimated_done ? String(o.estimated_done).slice(0, 10) : "",
        created_at: o.created_at ? String(o.created_at).slice(0, 10) : "",
      };
      const progress: OrderProgress[] = (data.progress ?? []).map((p: Record<string, unknown>) => ({
        id: String(p.id),
        order_code: String(p.order_code ?? ""),
        status: p.status as OrderProgress["status"],
        note: String(p.note ?? ""),
        created_at: String(p.created_at ?? ""),
      }));
      return { order, progress };
    } catch (e) {
      console.error("Gagal melacak pesanan:", e);
      return null;
    }
  }

  const order = demoOrders.find((o) => o.order_code.toLowerCase() === q.toLowerCase());
  if (!order) return null;
  return {
    order,
    progress: demoProgress.filter((p) => p.order_code.toLowerCase() === q.toLowerCase()),
  };
}
