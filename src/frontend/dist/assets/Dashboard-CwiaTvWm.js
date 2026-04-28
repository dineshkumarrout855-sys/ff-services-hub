import { c as createLucideIcon, j as jsxRuntimeExports, u as useInternetIdentity, b as useUserBalance, d as Skeleton, L as Link, a as SERVICE_META, e as useMyOrders, B as Button, f as useCreditTransactions, C as Coins, O as OrderStatus } from "./index-D8Ap8V5f.js";
import { A as AuthGuard } from "./AuthGuard-BEYpOAeh.js";
import { Z as Zap } from "./zap-DSXlDFdw.js";
import { A as ArrowDownLeft, a as ArrowUpRight } from "./arrow-up-right-DqQwSLJB.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const STATUS_CONFIG = {
  [OrderStatus.pending]: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border-border"
  },
  [OrderStatus.inProgress]: {
    label: "In Progress",
    className: "bg-primary/15 text-primary border-primary/30"
  },
  [OrderStatus.completed]: {
    label: "Completed",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
  },
  [OrderStatus.failed]: {
    label: "Failed",
    className: "bg-destructive/15 text-destructive border-destructive/30"
  }
};
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG[OrderStatus.pending];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.className}`,
      children: cfg.label
    }
  );
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function WelcomeHeader() {
  const { identity } = useInternetIdentity();
  const { data: balance, isLoading: balanceLoading } = useUserBalance();
  const shortId = (identity == null ? void 0 : identity.getPrincipal().toText().slice(0, 8)) ?? "Commander";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-primary/20 bg-card overflow-hidden relative",
      "data-ocid": "dashboard.welcome_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-fire opacity-[0.06] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full gradient-fire flex items-center justify-center shadow-glow shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-7 w-7 text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body", children: "Welcome back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold text-foreground", children: [
                shortId,
                "…"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-end bg-muted/60 border border-border rounded-xl px-5 py-3",
              "data-ocid": "dashboard.credits_balance",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs uppercase tracking-wider font-display mb-0.5", children: "Credits Balance" }),
                balanceLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Skeleton,
                  {
                    className: "h-8 w-28",
                    "data-ocid": "dashboard.credits.loading_state"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-black text-accent text-glow", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-lg mr-1", children: "CR" }),
                  balance !== void 0 ? Number(balance).toLocaleString() : "0"
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const QUICK_ACTIONS = [
  { type: "likes", path: "/services/likes" },
  { type: "guild", path: "/services/guild" },
  { type: "level", path: "/services/level" },
  { type: "visit", path: "/services/visit" },
  { type: "diamond", path: "/diamonds" }
];
function QuickActions() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.quick_actions", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-bold text-foreground mb-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-primary" }),
      "Quick Actions"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3", children: QUICK_ACTIONS.map(({ type, path }, i) => {
      const meta = SERVICE_META[type];
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: path,
          "data-ocid": `dashboard.quick_action.item.${i + 1}`,
          className: "group block",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-smooth p-4 flex flex-col items-center gap-2 text-center h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl group-hover:scale-110 transition-smooth", children: meta.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-foreground leading-tight", children: meta.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground line-clamp-2 font-body", children: meta.description.split(".")[0] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-auto text-[10px] font-semibold text-primary uppercase tracking-wide", children: "Order Now →" })
          ] })
        },
        type
      );
    }) })
  ] });
}
function OrderRow({ order, index }) {
  const meta = SERVICE_META[order.serviceType];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border/50 hover:bg-muted/30 transition-colors",
      "data-ocid": `dashboard.orders.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg shrink-0", children: meta.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground truncate", children: meta.name })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm font-mono text-muted-foreground", children: order.freefireId }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground capitalize font-body", children: order.tier }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground whitespace-nowrap", children: formatDate(order.createdAt) })
      ]
    }
  );
}
function OrdersSection() {
  const { data: orders, isLoading } = useMyOrders();
  const sorted = orders ? [...orders].sort((a, b) => Number(b.createdAt - a.createdAt)) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.orders_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-bold text-foreground mb-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-5 w-5 text-primary" }),
      "Active Orders"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "p-4 space-y-3",
        "data-ocid": "dashboard.orders.loading_state",
        children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k))
      }
    ) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 px-6 text-center",
        "data-ocid": "dashboard.orders.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-4", children: "🎮" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-display font-bold text-foreground mb-2", children: "No orders yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mb-5 max-w-xs", children: "Start dominating Free Fire — pick a service below and place your first order in seconds." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "gradient-fire text-primary-foreground font-display font-bold shadow-glow",
              "data-ocid": "dashboard.orders.empty_state.primary_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/services/$serviceType",
                  params: { serviceType: "likes" },
                  children: "Get Started"
                }
              )
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Service", "FF ID", "Tier", "Status", "Date"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "py-2.5 px-4 text-left text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        OrderRow,
        {
          order,
          index: i + 1
        },
        String(order.orderId)
      )) })
    ] }) }) })
  ] });
}
function TxRow({ tx, index }) {
  const isCredit = tx.kind === "credit";
  const reasonLabel = (() => {
    if (tx.reason.__kind__ === "adminTopUp") return "Admin Top-Up";
    if (tx.reason.__kind__ === "orderPayment") return "Order Payment";
    if (tx.reason.__kind__ === "diamondPurchase") return "Diamond Purchase";
    return "Transaction";
  })();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between py-2.5 border-b border-border/40 last:border-0",
      "data-ocid": `dashboard.transactions.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${isCredit ? "bg-emerald-500/15 text-emerald-400" : "bg-primary/15 text-primary"}`,
              children: isCredit ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground truncate", children: reasonLabel }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(tx.createdAt) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `text-sm font-display font-bold shrink-0 ml-3 ${isCredit ? "text-emerald-400" : "text-primary"}`,
            children: [
              isCredit ? "+" : "-",
              Number(tx.amount).toLocaleString(),
              " CR"
            ]
          }
        )
      ]
    }
  );
}
function TransactionsWidget() {
  const { data: txs, isLoading } = useCreditTransactions();
  const recent = txs ? [...txs].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 5) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-5",
      "data-ocid": "dashboard.transactions_widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-5 w-5 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-bold text-foreground", children: "Recent Transactions" })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-3",
            "data-ocid": "dashboard.transactions.loading_state",
            children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k))
          }
        ) : recent.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "py-8 flex flex-col items-center text-center",
            "data-ocid": "dashboard.transactions.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl mb-2", children: "💰" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "No transactions yet. Top up your credits to get started." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: recent.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TxRow, { tx, index: i + 1 }, String(tx.transactionId))) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 pt-3 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account",
            className: "text-xs text-primary hover:text-primary/80 font-display font-semibold transition-colors",
            "data-ocid": "dashboard.transactions.view_all_link",
            children: "View full history →"
          }
        ) })
      ]
    }
  );
}
function DashboardContent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(WelcomeHeader, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QuickActions, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersSection, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TransactionsWidget, {}) })
        ] })
      ]
    }
  );
}
function DashboardPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGuard, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardContent, {}) });
}
export {
  DashboardPage
};
