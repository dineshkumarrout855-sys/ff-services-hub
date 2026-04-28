import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ClipboardList,
  Coins,
  Sparkles,
  Zap,
} from "lucide-react";
import { AuthGuard } from "../components/AuthGuard";
import {
  useCreditTransactions,
  useMyOrders,
  useUserBalance,
} from "../hooks/useQueries";
import {
  OrderStatus,
  type OrderView,
  SERVICE_META,
  type ServiceType,
  type Transaction,
} from "../types";

// ── Status badge ──────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<OrderStatus, { label: string; className: string }> =
  {
    [OrderStatus.pending]: {
      label: "Pending",
      className: "bg-muted text-muted-foreground border-border",
    },
    [OrderStatus.inProgress]: {
      label: "In Progress",
      className: "bg-primary/15 text-primary border-primary/30",
    },
    [OrderStatus.completed]: {
      label: "Completed",
      className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    },
    [OrderStatus.failed]: {
      label: "Failed",
      className: "bg-destructive/15 text-destructive border-destructive/30",
    },
  };

function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG[OrderStatus.pending];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}

// ── Formatters ────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ── Welcome header ────────────────────────────────────────────────────────────

function WelcomeHeader() {
  const { identity } = useInternetIdentity();
  const { data: balance, isLoading: balanceLoading } = useUserBalance();
  const shortId = identity?.getPrincipal().toText().slice(0, 8) ?? "Commander";

  return (
    <div
      className="rounded-2xl border border-primary/20 bg-card overflow-hidden relative"
      data-ocid="dashboard.welcome_card"
    >
      <div className="absolute inset-0 gradient-fire opacity-[0.06] pointer-events-none" />
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full gradient-fire flex items-center justify-center shadow-glow shrink-0">
            <Sparkles className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm font-body">
              Welcome back
            </p>
            <h1 className="text-2xl font-display font-bold text-foreground">
              {shortId}…
            </h1>
          </div>
        </div>

        <div
          className="flex flex-col items-end bg-muted/60 border border-border rounded-xl px-5 py-3"
          data-ocid="dashboard.credits_balance"
        >
          <span className="text-muted-foreground text-xs uppercase tracking-wider font-display mb-0.5">
            Credits Balance
          </span>
          {balanceLoading ? (
            <Skeleton
              className="h-8 w-28"
              data-ocid="dashboard.credits.loading_state"
            />
          ) : (
            <span className="text-3xl font-display font-black text-accent text-glow">
              <span className="text-primary text-lg mr-1">CR</span>
              {balance !== undefined ? Number(balance).toLocaleString() : "0"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Quick action cards ─────────────────────────────────────────────────────────

const QUICK_ACTIONS: Array<{ type: ServiceType; path: string }> = [
  { type: "likes" as ServiceType, path: "/services/likes" },
  { type: "guild" as ServiceType, path: "/services/guild" },
  { type: "level" as ServiceType, path: "/services/level" },
  { type: "visit" as ServiceType, path: "/services/visit" },
  { type: "diamond" as ServiceType, path: "/diamonds" },
];

function QuickActions() {
  return (
    <section data-ocid="dashboard.quick_actions">
      <h2 className="text-lg font-display font-bold text-foreground mb-3 flex items-center gap-2">
        <Zap className="h-5 w-5 text-primary" />
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {QUICK_ACTIONS.map(({ type, path }, i) => {
          const meta = SERVICE_META[type];
          return (
            <Link
              key={type}
              to={path}
              data-ocid={`dashboard.quick_action.item.${i + 1}`}
              className="group block"
            >
              <div className="rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-smooth p-4 flex flex-col items-center gap-2 text-center h-full">
                <span className="text-3xl group-hover:scale-110 transition-smooth">
                  {meta.icon}
                </span>
                <span className="text-xs font-display font-semibold text-foreground leading-tight">
                  {meta.name}
                </span>
                <span className="text-[10px] text-muted-foreground line-clamp-2 font-body">
                  {meta.description.split(".")[0]}
                </span>
                <span className="mt-auto text-[10px] font-semibold text-primary uppercase tracking-wide">
                  Order Now →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// ── Orders table ──────────────────────────────────────────────────────────────

function OrderRow({ order, index }: { order: OrderView; index: number }) {
  const meta = SERVICE_META[order.serviceType];
  return (
    <tr
      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
      data-ocid={`dashboard.orders.item.${index}`}
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg shrink-0">{meta.icon}</span>
          <span className="text-sm font-display font-semibold text-foreground truncate">
            {meta.name}
          </span>
        </div>
      </td>
      <td className="py-3 px-4 text-sm font-mono text-muted-foreground">
        {order.freefireId}
      </td>
      <td className="py-3 px-4">
        <span className="text-sm text-foreground capitalize font-body">
          {order.tier}
        </span>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={order.status} />
      </td>
      <td className="py-3 px-4 text-sm text-muted-foreground whitespace-nowrap">
        {formatDate(order.createdAt)}
      </td>
    </tr>
  );
}

function OrdersSection() {
  const { data: orders, isLoading } = useMyOrders();
  const sorted = orders
    ? [...orders].sort((a, b) => Number(b.createdAt - a.createdAt))
    : [];

  return (
    <section data-ocid="dashboard.orders_section">
      <h2 className="text-lg font-display font-bold text-foreground mb-3 flex items-center gap-2">
        <ClipboardList className="h-5 w-5 text-primary" />
        Active Orders
      </h2>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {isLoading ? (
          <div
            className="p-4 space-y-3"
            data-ocid="dashboard.orders.loading_state"
          >
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 px-6 text-center"
            data-ocid="dashboard.orders.empty_state"
          >
            <span className="text-5xl mb-4">🎮</span>
            <h3 className="text-lg font-display font-bold text-foreground mb-2">
              No orders yet
            </h3>
            <p className="text-muted-foreground font-body text-sm mb-5 max-w-xs">
              Start dominating Free Fire — pick a service below and place your
              first order in seconds.
            </p>
            <Button
              asChild
              className="gradient-fire text-primary-foreground font-display font-bold shadow-glow"
              data-ocid="dashboard.orders.empty_state.primary_button"
            >
              <Link
                to="/services/$serviceType"
                params={{ serviceType: "likes" }}
              >
                Get Started
              </Link>
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Service", "FF ID", "Tier", "Status", "Date"].map((h) => (
                    <th
                      key={h}
                      className="py-2.5 px-4 text-left text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((order, i) => (
                  <OrderRow
                    key={String(order.orderId)}
                    order={order}
                    index={i + 1}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Transactions widget ───────────────────────────────────────────────────────

function TxRow({ tx, index }: { tx: Transaction; index: number }) {
  const isCredit = tx.kind === "credit";

  const reasonLabel = (() => {
    if (tx.reason.__kind__ === "adminTopUp") return "Admin Top-Up";
    if (tx.reason.__kind__ === "orderPayment") return "Order Payment";
    if (tx.reason.__kind__ === "diamondPurchase") return "Diamond Purchase";
    return "Transaction";
  })();

  return (
    <div
      className="flex items-center justify-between py-2.5 border-b border-border/40 last:border-0"
      data-ocid={`dashboard.transactions.item.${index}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
            isCredit
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-primary/15 text-primary"
          }`}
        >
          {isCredit ? (
            <ArrowDownLeft className="h-4 w-4" />
          ) : (
            <ArrowUpRight className="h-4 w-4" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-display font-semibold text-foreground truncate">
            {reasonLabel}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatDate(tx.createdAt)}
          </p>
        </div>
      </div>
      <span
        className={`text-sm font-display font-bold shrink-0 ml-3 ${
          isCredit ? "text-emerald-400" : "text-primary"
        }`}
      >
        {isCredit ? "+" : "-"}
        {Number(tx.amount).toLocaleString()} CR
      </span>
    </div>
  );
}

function TransactionsWidget() {
  const { data: txs, isLoading } = useCreditTransactions();
  const recent = txs
    ? [...txs].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 5)
    : [];

  return (
    <div
      className="rounded-xl border border-border bg-card p-5"
      data-ocid="dashboard.transactions_widget"
    >
      <div className="flex items-center gap-2 mb-4">
        <Coins className="h-5 w-5 text-accent" />
        <h2 className="text-base font-display font-bold text-foreground">
          Recent Transactions
        </h2>
      </div>

      {isLoading ? (
        <div
          className="space-y-3"
          data-ocid="dashboard.transactions.loading_state"
        >
          {[1, 2, 3].map((k) => (
            <Skeleton key={k} className="h-10 w-full" />
          ))}
        </div>
      ) : recent.length === 0 ? (
        <div
          className="py-8 flex flex-col items-center text-center"
          data-ocid="dashboard.transactions.empty_state"
        >
          <span className="text-3xl mb-2">💰</span>
          <p className="text-sm text-muted-foreground font-body">
            No transactions yet. Top up your credits to get started.
          </p>
        </div>
      ) : (
        <div>
          {recent.map((tx, i) => (
            <TxRow key={String(tx.transactionId)} tx={tx} index={i + 1} />
          ))}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-border/40">
        <Link
          to="/account"
          className="text-xs text-primary hover:text-primary/80 font-display font-semibold transition-colors"
          data-ocid="dashboard.transactions.view_all_link"
        >
          View full history →
        </Link>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

function DashboardContent() {
  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8"
      data-ocid="dashboard.page"
    >
      <WelcomeHeader />
      <QuickActions />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OrdersSection />
        </div>
        <div className="lg:col-span-1">
          <TransactionsWidget />
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
