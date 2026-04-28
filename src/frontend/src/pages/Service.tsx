import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate, useParams } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Skeleton } from "../components/ui/skeleton";
import { Textarea } from "../components/ui/textarea";
import {
  useMyOrders,
  useSubmitOrder,
  useUserBalance,
} from "../hooks/useQueries";
import { SERVICE_META, SERVICE_TIERS, ServiceType } from "../types";
import type { ServiceTier } from "../types";

const SERVICE_BENEFITS: Record<ServiceType, string[]> = {
  likes: [
    "Instant delivery within 24 hours",
    "Real-looking engagement boosts",
    "Profile reputation increase",
    "Safe & ban-free methods",
  ],
  guild: [
    "Automated guild management",
    "Guild power level increase",
    "Active member simulation",
    "Secure & undetectable bots",
  ],
  level: [
    "Fast XP accumulation",
    "Unlock powerful equipment",
    "Battle pass tier progression",
    "24/7 automated leveling",
  ],
  visit: [
    "Increase profile visibility",
    "Boost visit & view counts",
    "Real traffic simulation",
    "Analytics-safe delivery",
  ],
  diamond: [
    "Instant diamond delivery",
    "Best credit-to-diamond ratio",
    "Official account-safe method",
    "24/7 delivery support",
  ],
};

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-accent/20 text-accent border-accent/40",
  inProgress: "bg-primary/20 text-primary border-primary/40",
  completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  failed: "bg-destructive/20 text-destructive border-destructive/40",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  inProgress: "In Progress",
  completed: "Completed",
  failed: "Failed",
};

function formatDate(ts: bigint) {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ServicePage() {
  const { serviceType } = useParams({ from: "/services/$serviceType" });
  const navigate = useNavigate();
  const { isAuthenticated, login } = useInternetIdentity();

  const validServiceTypes = Object.values(ServiceType) as string[];
  const isValidService = validServiceTypes.includes(serviceType);
  const svcType = isValidService ? (serviceType as ServiceType) : null;

  const meta = svcType ? SERVICE_META[svcType] : null;
  const tiers =
    svcType && svcType !== ServiceType.diamond
      ? SERVICE_TIERS[svcType as Exclude<ServiceType, "diamond">]
      : null;

  const defaultTier = tiers ? (tiers[1] ?? tiers[0]) : null;
  const [selectedTier, setSelectedTier] = useState<ServiceTier | null>(
    defaultTier,
  );
  const [freefireId, setFreefireId] = useState("");
  const [notes, setNotes] = useState("");

  const { data: balance } = useUserBalance();
  const { data: myOrders, isLoading: ordersLoading } = useMyOrders();
  const { mutateAsync: submitOrder, isPending: isSubmitting } =
    useSubmitOrder();

  const serviceOrders =
    myOrders?.filter((o) => o.serviceType === svcType) ?? [];
  const balanceNum = balance ? Number(balance) : 0;
  const canAfford = selectedTier
    ? balanceNum >= selectedTier.creditCost
    : false;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!svcType || !selectedTier || !freefireId.trim()) return;

    try {
      const order = await submitOrder({
        freefireId: freefireId.trim(),
        serviceType: svcType,
        tier: selectedTier.id,
        quantity: BigInt(selectedTier.quantity),
      });
      toast.success(`Order #${order.orderId} placed successfully!`, {
        description: `${selectedTier.quantity} ${meta?.name} delivery started.`,
        duration: 5000,
      });
      navigate({ to: "/dashboard" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to place order";
      toast.error("Order failed", { description: message });
    }
  }

  if (!svcType || !meta) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-display font-bold text-foreground mb-2">
            Service Not Found
          </p>
          <p className="text-muted-foreground mb-6">
            The service you are looking for does not exist.
          </p>
          <Button onClick={() => navigate({ to: "/" })}>Back to Home</Button>
        </div>
      </div>
    );
  }

  if (svcType === ServiceType.diamond) {
    navigate({ to: "/diamonds" });
    return null;
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="service.page">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-card">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.62 0.3 42), transparent)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center gap-6"
          >
            <div className="text-7xl">{meta.icon}</div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-foreground mb-3">
                <span className="text-primary text-glow">{meta.name}</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                {meta.description}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2 w-full max-w-2xl">
              {SERVICE_BENEFITS[svcType].map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-2 bg-muted/50 border border-border rounded-lg px-3 py-2"
                >
                  <span className="text-primary text-xs">✓</span>
                  <span className="text-xs text-foreground font-body">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tier Selection */}
      <section
        className="max-w-6xl mx-auto px-4 py-12"
        data-ocid="service.tier_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">
            Select a Package
          </h2>
          <p className="text-muted-foreground mb-8">
            Choose the tier that fits your goals — upgrade anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers?.map((tier, i) => {
            const isSelected = selectedTier?.id === tier.id;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <button
                  type="button"
                  data-ocid={`service.tier.${i + 1}`}
                  onClick={() => setSelectedTier(tier)}
                  className={[
                    "relative w-full rounded-xl border p-5 text-left transition-smooth cursor-pointer",
                    isSelected
                      ? "border-primary bg-primary/10 shadow-glow"
                      : "border-border bg-card hover:border-primary/50 hover:bg-card/80",
                  ].join(" ")}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-bold gradient-fire text-primary-foreground">
                      POPULAR
                    </span>
                  )}
                  <p className="font-display font-bold text-lg text-foreground mb-1">
                    {tier.label}
                  </p>
                  <p className="text-3xl font-display font-extrabold text-primary mb-1">
                    {tier.quantity.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mb-3 capitalize">
                    {meta.name.toLowerCase().replace(" bot", "s")}
                  </p>
                  <div className="flex items-center gap-1 mt-auto">
                    <span className="text-accent font-bold font-display text-lg">
                      {tier.creditCost.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground text-sm">CR</span>
                  </div>
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs font-bold">
                        ✓
                      </span>
                    </div>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Order Form */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              Place Your Order
            </h2>
            <p className="text-muted-foreground mb-8">
              Enter your Free Fire ID to get started.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              {!isAuthenticated ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl border border-primary/30 bg-primary/10 p-8 text-center"
                  data-ocid="service.login_prompt"
                >
                  <div className="text-4xl mb-4">🔐</div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-2">
                    Login Required
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Sign in with Internet Identity to place an order and track
                    your delivery.
                  </p>
                  <Button
                    onClick={() => login()}
                    className="gradient-fire border-0 font-bold px-8"
                    data-ocid="service.login_button"
                  >
                    Login to Continue
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                  data-ocid="service.order_form"
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor="freefireId"
                      className="text-foreground font-body"
                    >
                      Free Fire ID{" "}
                      <span className="text-destructive" aria-hidden="true">
                        *
                      </span>
                    </Label>
                    <Input
                      id="freefireId"
                      placeholder="Enter your Free Fire Player ID"
                      value={freefireId}
                      onChange={(e) => setFreefireId(e.target.value)}
                      className="bg-card border-input h-11"
                      required
                      data-ocid="service.freefire_id_input"
                    />
                    <p className="text-xs text-muted-foreground">
                      Find your ID in-game under Settings → Basic Info
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="notes"
                      className="text-foreground font-body"
                    >
                      Notes (optional)
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special requests or notes for your order..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="bg-card border-input resize-none"
                      rows={3}
                      data-ocid="service.notes_textarea"
                    />
                  </div>

                  {selectedTier && !canAfford && (
                    <div
                      className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      data-ocid="service.balance_error_state"
                    >
                      Insufficient credits. You need {selectedTier.creditCost}{" "}
                      CR but have {balanceNum} CR.
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={
                      isSubmitting ||
                      !selectedTier ||
                      !freefireId.trim() ||
                      !canAfford
                    }
                    className="w-full h-12 font-display font-bold text-base gradient-fire border-0 disabled:opacity-50"
                    data-ocid="service.submit_button"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      "Place Order"
                    )}
                  </Button>
                </motion.form>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <Card
                className="bg-card border-border sticky top-24"
                data-ocid="service.order_summary"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-lg text-foreground">
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground text-sm">
                      Service
                    </span>
                    <span className="font-bold text-foreground text-sm">
                      {meta.name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground text-sm">
                      Package
                    </span>
                    <span className="font-bold text-foreground text-sm">
                      {selectedTier?.label ?? "—"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground text-sm">
                      Quantity
                    </span>
                    <span className="font-bold text-foreground text-sm">
                      {selectedTier
                        ? `${selectedTier.quantity.toLocaleString()} units`
                        : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 rounded-lg bg-primary/10 px-3">
                    <span className="text-foreground font-bold font-display">
                      Total
                    </span>
                    <div className="text-right">
                      <span className="text-primary font-display font-extrabold text-xl">
                        {selectedTier?.creditCost.toLocaleString() ?? "—"}
                      </span>
                      <span className="text-muted-foreground text-sm ml-1">
                        CR
                      </span>
                    </div>
                  </div>
                  {isAuthenticated && (
                    <div className="flex justify-between items-center text-xs text-muted-foreground px-1">
                      <span>Your Balance:</span>
                      <span
                        className={
                          canAfford ? "text-emerald-400" : "text-destructive"
                        }
                      >
                        {balanceNum.toLocaleString()} CR
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Order History for this service */}
      <section
        className="max-w-6xl mx-auto px-4 py-12"
        data-ocid="service.orders_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">
            Your Orders
          </h2>
          <p className="text-muted-foreground mb-8">
            Recent orders for {meta.name}.
          </p>
        </motion.div>

        {!isAuthenticated ? (
          <div
            className="rounded-xl border border-border bg-card p-12 text-center"
            data-ocid="service.orders_empty_state"
          >
            <p className="text-muted-foreground">
              Login to view your order history.
            </p>
          </div>
        ) : ordersLoading ? (
          <div className="space-y-3" data-ocid="service.orders_loading_state">
            {[1, 2, 3].map((n) => (
              <Skeleton key={n} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : serviceOrders.length === 0 ? (
          <div
            className="rounded-xl border border-border bg-card p-12 text-center"
            data-ocid="service.orders_empty_state"
          >
            <div className="text-4xl mb-3">📭</div>
            <p className="font-display font-bold text-foreground mb-1">
              No orders yet
            </p>
            <p className="text-muted-foreground text-sm">
              Place your first order above to get started!
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="service.orders_list">
            {serviceOrders.map((order, i) => (
              <motion.div
                key={String(order.orderId)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4"
                data-ocid={`service.order.${i + 1}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <span className="text-xl">{meta.icon}</span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      Order #{String(order.orderId)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.tier.charAt(0).toUpperCase() + order.tier.slice(1)}{" "}
                      · {Number(order.quantity).toLocaleString()} units · FF ID:{" "}
                      {order.freefireId}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:shrink-0">
                  <span className="text-xs text-muted-foreground">
                    {formatDate(order.createdAt)}
                  </span>
                  <Badge
                    className={[
                      "border text-xs font-bold px-2.5 py-0.5",
                      STATUS_STYLES[order.status] ?? STATUS_STYLES.pending,
                    ].join(" ")}
                    variant="outline"
                  >
                    {STATUS_LABELS[order.status] ?? order.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
