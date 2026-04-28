import { j as jsxRuntimeExports, g as cn, h as useParams, i as useNavigate, u as useInternetIdentity, S as ServiceType, k as SERVICE_TIERS, r as reactExports, b as useUserBalance, e as useMyOrders, l as useSubmitOrder, B as Button, a as SERVICE_META, d as Skeleton } from "./index-D8Ap8V5f.js";
import { u as ue } from "./index-BvDbCyjY.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent, B as Badge } from "./card-C6HH-48w.js";
import { L as Label, I as Input } from "./label-4XzrugNJ.js";
import { m as motion } from "./proxy-Bll-qGfD.js";
import "./index-DmDFyNKL.js";
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const SERVICE_BENEFITS = {
  likes: [
    "Instant delivery within 24 hours",
    "Real-looking engagement boosts",
    "Profile reputation increase",
    "Safe & ban-free methods"
  ],
  guild: [
    "Automated guild management",
    "Guild power level increase",
    "Active member simulation",
    "Secure & undetectable bots"
  ],
  level: [
    "Fast XP accumulation",
    "Unlock powerful equipment",
    "Battle pass tier progression",
    "24/7 automated leveling"
  ],
  visit: [
    "Increase profile visibility",
    "Boost visit & view counts",
    "Real traffic simulation",
    "Analytics-safe delivery"
  ],
  diamond: [
    "Instant diamond delivery",
    "Best credit-to-diamond ratio",
    "Official account-safe method",
    "24/7 delivery support"
  ]
};
const STATUS_STYLES = {
  pending: "bg-accent/20 text-accent border-accent/40",
  inProgress: "bg-primary/20 text-primary border-primary/40",
  completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  failed: "bg-destructive/20 text-destructive border-destructive/40"
};
const STATUS_LABELS = {
  pending: "Pending",
  inProgress: "In Progress",
  completed: "Completed",
  failed: "Failed"
};
function formatDate(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function ServicePage() {
  const { serviceType } = useParams({ from: "/services/$serviceType" });
  const navigate = useNavigate();
  const { isAuthenticated, login } = useInternetIdentity();
  const validServiceTypes = Object.values(ServiceType);
  const isValidService = validServiceTypes.includes(serviceType);
  const svcType = isValidService ? serviceType : null;
  const meta = svcType ? SERVICE_META[svcType] : null;
  const tiers = svcType && svcType !== ServiceType.diamond ? SERVICE_TIERS[svcType] : null;
  const defaultTier = tiers ? tiers[1] ?? tiers[0] : null;
  const [selectedTier, setSelectedTier] = reactExports.useState(
    defaultTier
  );
  const [freefireId, setFreefireId] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const { data: balance } = useUserBalance();
  const { data: myOrders, isLoading: ordersLoading } = useMyOrders();
  const { mutateAsync: submitOrder, isPending: isSubmitting } = useSubmitOrder();
  const serviceOrders = (myOrders == null ? void 0 : myOrders.filter((o) => o.serviceType === svcType)) ?? [];
  const balanceNum = balance ? Number(balance) : 0;
  const canAfford = selectedTier ? balanceNum >= selectedTier.creditCost : false;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!svcType || !selectedTier || !freefireId.trim()) return;
    try {
      const order = await submitOrder({
        freefireId: freefireId.trim(),
        serviceType: svcType,
        tier: selectedTier.id,
        quantity: BigInt(selectedTier.quantity)
      });
      ue.success(`Order #${order.orderId} placed successfully!`, {
        description: `${selectedTier.quantity} ${meta == null ? void 0 : meta.name} delivery started.`,
        duration: 5e3
      });
      navigate({ to: "/dashboard" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to place order";
      ue.error("Order failed", { description: message });
    }
  }
  if (!svcType || !meta) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Service Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "The service you are looking for does not exist." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => navigate({ to: "/" }), children: "Back to Home" })
    ] }) });
  }
  if (svcType === ServiceType.diamond) {
    navigate({ to: "/diamonds" });
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "service.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-b border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-10",
          style: {
            backgroundImage: "radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.62 0.3 42), transparent)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-6xl mx-auto px-4 py-16 sm:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "flex flex-col items-center text-center gap-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-7xl", children: meta.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-display font-extrabold text-foreground mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-glow", children: meta.name }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground max-w-xl mx-auto", children: meta.description })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2 w-full max-w-2xl", children: SERVICE_BENEFITS[svcType].map((benefit, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2 + i * 0.08 },
                className: "flex items-center gap-2 bg-muted/50 border border-border rounded-lg px-3 py-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs", children: "✓" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-body", children: benefit })
                ]
              },
              benefit
            )) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-6xl mx-auto px-4 py-12",
        "data-ocid": "service.tier_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Select a Package" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Choose the tier that fits your goals — upgrade anytime." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: tiers == null ? void 0 : tiers.map((tier, i) => {
            const isSelected = (selectedTier == null ? void 0 : selectedTier.id) === tier.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.1 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `service.tier.${i + 1}`,
                    onClick: () => setSelectedTier(tier),
                    className: [
                      "relative w-full rounded-xl border p-5 text-left transition-smooth cursor-pointer",
                      isSelected ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                    ].join(" "),
                    children: [
                      tier.popular && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-bold gradient-fire text-primary-foreground", children: "POPULAR" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground mb-1", children: tier.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-extrabold text-primary mb-1", children: tier.quantity.toLocaleString() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3 capitalize", children: meta.name.toLowerCase().replace(" bot", "s") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-auto", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-bold font-display text-lg", children: tier.creditCost.toLocaleString() }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "CR" })
                      ] }),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground text-xs font-bold", children: "✓" }) })
                    ]
                  }
                )
              },
              tier.id
            );
          }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Place Your Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Enter your Free Fire ID to get started." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "rounded-xl border border-primary/30 bg-primary/10 p-8 text-center",
            "data-ocid": "service.login_prompt",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "🔐" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-bold text-foreground mb-2", children: "Login Required" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Sign in with Internet Identity to place an order and track your delivery." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => login(),
                  className: "gradient-fire border-0 font-bold px-8",
                  "data-ocid": "service.login_button",
                  children: "Login to Continue"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.form,
          {
            onSubmit: handleSubmit,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "space-y-5",
            "data-ocid": "service.order_form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "freefireId",
                    className: "text-foreground font-body",
                    children: [
                      "Free Fire ID",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": "true", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "freefireId",
                    placeholder: "Enter your Free Fire Player ID",
                    value: freefireId,
                    onChange: (e) => setFreefireId(e.target.value),
                    className: "bg-card border-input h-11",
                    required: true,
                    "data-ocid": "service.freefire_id_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Find your ID in-game under Settings → Basic Info" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "notes",
                    className: "text-foreground font-body",
                    children: "Notes (optional)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "notes",
                    placeholder: "Any special requests or notes for your order...",
                    value: notes,
                    onChange: (e) => setNotes(e.target.value),
                    className: "bg-card border-input resize-none",
                    rows: 3,
                    "data-ocid": "service.notes_textarea"
                  }
                )
              ] }),
              selectedTier && !canAfford && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive",
                  "data-ocid": "service.balance_error_state",
                  children: [
                    "Insufficient credits. You need ",
                    selectedTier.creditCost,
                    " ",
                    "CR but have ",
                    balanceNum,
                    " CR."
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: isSubmitting || !selectedTier || !freefireId.trim() || !canAfford,
                  className: "w-full h-12 font-display font-bold text-base gradient-fire border-0 disabled:opacity-50",
                  "data-ocid": "service.submit_button",
                  children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
                    "Processing..."
                  ] }) : "Place Order"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border sticky top-24",
            "data-ocid": "service.order_summary",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-lg text-foreground", children: "Order Summary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Service" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground text-sm", children: meta.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Package" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground text-sm", children: (selectedTier == null ? void 0 : selectedTier.label) ?? "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Quantity" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground text-sm", children: selectedTier ? `${selectedTier.quantity.toLocaleString()} units` : "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center py-3 rounded-lg bg-primary/10 px-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold font-display", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display font-extrabold text-xl", children: (selectedTier == null ? void 0 : selectedTier.creditCost.toLocaleString()) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm ml-1", children: "CR" })
                  ] })
                ] }),
                isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-xs text-muted-foreground px-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Your Balance:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: canAfford ? "text-emerald-400" : "text-destructive",
                      children: [
                        balanceNum.toLocaleString(),
                        " CR"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-6xl mx-auto px-4 py-12",
        "data-ocid": "service.orders_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Your Orders" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-8", children: [
                  "Recent orders for ",
                  meta.name,
                  "."
                ] })
              ]
            }
          ),
          !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-xl border border-border bg-card p-12 text-center",
              "data-ocid": "service.orders_empty_state",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Login to view your order history." })
            }
          ) : ordersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "service.orders_loading_state", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, n)) }) : serviceOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-border bg-card p-12 text-center",
              "data-ocid": "service.orders_empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "📭" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-1", children: "No orders yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Place your first order above to get started!" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "service.orders_list", children: serviceOrders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.06 },
              className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4",
              "data-ocid": `service.order.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: meta.icon }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-foreground text-sm", children: [
                      "Order #",
                      String(order.orderId)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      order.tier.charAt(0).toUpperCase() + order.tier.slice(1),
                      " ",
                      "· ",
                      Number(order.quantity).toLocaleString(),
                      " units · FF ID:",
                      " ",
                      order.freefireId
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 sm:shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(order.createdAt) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: [
                        "border text-xs font-bold px-2.5 py-0.5",
                        STATUS_STYLES[order.status] ?? STATUS_STYLES.pending
                      ].join(" "),
                      variant: "outline",
                      children: STATUS_LABELS[order.status] ?? order.status
                    }
                  )
                ] })
              ]
            },
            String(order.orderId)
          )) })
        ]
      }
    )
  ] });
}
export {
  ServicePage
};
