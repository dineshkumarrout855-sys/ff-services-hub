import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, g as cn, u as useInternetIdentity, b as useUserBalance, f as useCreditTransactions, B as Button, d as Skeleton, C as Coins, T as TransactionKind } from "./index-D8Ap8V5f.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent, B as Badge } from "./card-C6HH-48w.js";
import { P as Primitive } from "./index-DmDFyNKL.js";
import { u as ue } from "./index-BvDbCyjY.js";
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
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function formatDate(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatReason(tx) {
  const r = tx.reason;
  if (r.__kind__ === "adminTopUp") return "Admin Top-Up";
  if (r.__kind__ === "orderPayment") return `Order #${r.orderPayment}`;
  if (r.__kind__ === "diamondPurchase")
    return `Diamond Purchase #${r.diamondPurchase}`;
  return "Unknown";
}
function TransactionRow({ tx, index }) {
  const isCredit = tx.kind === TransactionKind.credit;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 py-3",
      "data-ocid": `account.transaction.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center ${isCredit ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"}`,
            children: isCredit ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground truncate", children: formatReason(tx) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(tx.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `font-display font-bold text-sm ${isCredit ? "text-primary" : "text-destructive"}`,
              children: [
                isCredit ? "+" : "-",
                Number(tx.amount).toLocaleString(),
                " CR"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-[10px] px-1.5 py-0 ${isCredit ? "border-primary/30 text-primary" : "border-destructive/30 text-destructive"}`,
              children: isCredit ? "Credit" : "Debit"
            }
          ) })
        ] })
      ]
    }
  );
}
function AccountContent() {
  const { identity } = useInternetIdentity();
  const { data: balance, isLoading: balanceLoading } = useUserBalance();
  const { data: transactions, isLoading: txLoading } = useCreditTransactions();
  const [copied, setCopied] = reactExports.useState(false);
  const principal = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  const shortPrincipal = principal ? `${principal.slice(0, 10)}...${principal.slice(-6)}` : "";
  function copyPrincipal() {
    if (!principal) return;
    navigator.clipboard.writeText(principal).then(() => {
      setCopied(true);
      ue.success("Principal ID copied!");
      setTimeout(() => setCopied(false), 2e3);
    });
  }
  const sortedTx = transactions ? [...transactions].sort((a, b) => Number(b.createdAt - a.createdAt)) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 py-10 space-y-6",
      "data-ocid": "account.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full gradient-fire flex items-center justify-center shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-6 w-6 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "My Account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Manage your credits and transactions" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", "data-ocid": "account.identity.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-accent" }),
            "User Identity"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-muted/60 border border-border rounded-lg px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs font-mono uppercase tracking-wider", children: "Principal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "flex-1 font-mono text-sm text-foreground truncate",
                "data-ocid": "account.principal_id",
                children: shortPrincipal
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                onClick: copyPrincipal,
                "aria-label": "Copy principal ID",
                "data-ocid": "account.copy_principal_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: `h-3.5 w-3.5 ${copied ? "text-primary" : ""}` })
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border overflow-hidden",
            "data-ocid": "account.balance.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-fire opacity-[0.04] pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 pb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-widest font-display", children: "Credit Balance" }),
                    balanceLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Skeleton,
                      {
                        className: "h-10 w-32",
                        "data-ocid": "account.balance.loading_state"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "font-display font-bold text-4xl text-foreground text-glow",
                        "data-ocid": "account.balance.value",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-2xl mr-1.5", children: "CR" }),
                          balance !== void 0 ? Number(balance).toLocaleString() : "0"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl gradient-fire flex items-center justify-center shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-8 w-8 text-primary-foreground" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full border-border text-muted-foreground font-display gap-2",
                    disabled: true,
                    "data-ocid": "account.topup.button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
                      "Top Up Credits — Coming Soon"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "account.transactions.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-base flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "h-4 w-4 text-accent" }),
                "Transaction History"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "space-y-3 py-2",
                  "data-ocid": "account.transactions.loading_state",
                  children: Array.from({ length: 4 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable id
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9 rounded-full" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20" })
                    ] }, i)
                  ))
                }
              ) : sortedTx.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center gap-3 py-12 text-center",
                  "data-ocid": "account.transactions.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-2xl bg-muted/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "h-7 w-7 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No transactions yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your credit activity will appear here once you make your first order." })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/60", children: sortedTx.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                TransactionRow,
                {
                  tx,
                  index: i
                },
                String(tx.transactionId)
              )) }) })
            ]
          }
        )
      ]
    }
  );
}
function AccountPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGuard, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountContent, {}) });
}
export {
  AccountPage
};
