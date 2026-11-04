import { motion } from "framer-motion";

const bars = [40, 65, 50, 82, 60, 95, 74];
const rows = [["Rohan M.", "Quote sent", "92%"], ["Priya S.", "KYC pending", "74%"], ["Amit K.", "Payment shared", "88%"], ["Neha R.", "Policy issued", "100%"]];

// A stylised CRM dashboard that mirrors the real work (lead-to-policy lifecycle)
export default function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-soft dark:border-white/10 dark:bg-neutral-950 dark:shadow-soft-dark">
      <div className="flex items-center gap-1.5 border-b border-black/10 px-4 py-3 dark:border-white/10">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />)}
        <span className="ml-3 rounded-md bg-neutral-100 px-3 py-0.5 text-[11px] text-neutral-500 dark:bg-neutral-900">crm.sales/dashboard</span>
      </div>
      <div className="grid grid-cols-[56px_1fr]">
        <div className="space-y-3 border-r border-black/10 p-3 dark:border-white/10">
          {[1, 0, 0, 0, 0].map((a, i) => <div key={i} className={`h-8 rounded-lg ${a ? "bg-black dark:bg-white" : "bg-neutral-100 dark:bg-neutral-900"}`} />)}
        </div>
        <div className="space-y-4 p-4">
          <div className="grid grid-cols-3 gap-3">
            {[["Leads", "5,214"], ["Quotes", "1,860"], ["Policies", "742"]].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-black/10 p-3 dark:border-white/10">
                <p className="text-[11px] text-neutral-500">{k}</p>
                <p className="text-xl font-extrabold">{v}</p>
              </div>
            ))}
          </div>
          <div className="flex h-28 items-end gap-2 rounded-xl border border-black/10 p-3 dark:border-white/10">
            {bars.map((h, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }}
                transition={{ delay: 1.6 + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 rounded-t-md bg-black dark:bg-white" style={{ opacity: 0.35 + i * 0.1 }} />
            ))}
          </div>
          <div className="space-y-1.5">
            {rows.map(([n, s, p], i) => (
              <motion.div key={n} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.1 + i * 0.12 }}
                className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-xs dark:bg-neutral-900">
                <span className="font-semibold">{n}</span><span className="text-neutral-500">{s}</span><span className="font-bold">{p}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
