import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AuthGuard } from "../components/AuthGuard";
import {
  useDiamondPackages,
  useDiamondPurchaseHistory,
  usePurchaseDiamonds,
  useUserBalance,
} from "../hooks/useQueries";
import type { DiamondPackage, DiamondPurchase } from "../types";

const FALLBACK_PACKAGES: DiamondPackage[] = [
  { diamonds: BigInt(50), creditCost: BigInt(500) },
  { diamonds: BigInt(100), creditCost: BigInt(900) },
  { diamonds: BigInt(250), creditCost: BigInt(2000) },
  { diamonds: BigInt(500), creditCost: BigInt(3800) },
  { diamonds: BigInt(1000), creditCost: BigInt(7200) },
];

function formatCredits(val: bigint) {
  return Number(val).toLocaleString();
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface PackageCardProps {
  pkg: DiamondPackage;
  index: number;
  selected: boolean;
  onSelect: () => void;
  canAfford: boolean;
}

function PackageCard({
  pkg,
  index,
  selected,
  onSelect,
  canAfford,
}: PackageCardProps) {
  const isBestValue = Number(pkg.diamonds) === 500;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <button
        type="button"
        onClick={onSelect}
        data-ocid={`diamonds.package.${index + 1}`}
        className={[
          "w-full text-left rounded-xl border-2 p-5 transition-smooth cursor-pointer relative overflow-hidden",
          selected
            ? "border-primary shadow-glow bg-card"
            : "border-border bg-card hover:border-primary/50 hover:bg-muted/30",
          !canAfford && !selected ? "opacity-60" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {isBestValue && (
          <Badge className="absolute top-3 right-3 gradient-fire text-primary-foreground text-xs font-bold px-2 py-0.5 border-0">
            Best Value
          </Badge>
        )}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">💎</span>
          <span className="font-display font-bold text-2xl text-foreground">
            {formatCredits(pkg.diamonds)}
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-accent font-bold text-lg font-display">
            {formatCredits(pkg.creditCost)}
          </span>
          <span className="text-muted-foreground text-sm">CR</span>
        </div>
        {!canAfford && (
          <div className="mt-2 text-xs text-destructive font-medium">
            Insufficient credits
          </div>
        )}
      </button>
    </motion.div>
  );
}

interface CheckoutFormProps {
  pkg: DiamondPackage;
  balance: bigint;
  onSuccess: (purchase: DiamondPurchase) => void;
  onCancel: () => void;
}

function CheckoutForm({
  pkg,
  balance,
  onSuccess,
  onCancel,
}: CheckoutFormProps) {
  const [freefireId, setFreefireId] = useState("");
  const { mutate, isPending, isError, error } = usePurchaseDiamonds();
  const canAfford = balance >= pkg.creditCost;
  const remaining = balance - pkg.creditCost;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canAfford || !freefireId.trim()) return;
    mutate(
      { diamonds: pkg.diamonds, freefireId: freefireId.trim() },
      { onSuccess },
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="rounded-xl border border-primary/40 bg-card p-6 shadow-glow"
      data-ocid="diamonds.checkout.panel"
    >
      <h3 className="font-display font-bold text-lg text-foreground mb-4">
        Order Summary
      </h3>

      <div className="flex items-center justify-between rounded-lg bg-muted/40 px-4 py-3 mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">💎</span>
          <span className="font-display font-semibold text-foreground">
            {formatCredits(pkg.diamonds)} Diamonds
          </span>
        </div>
        <span className="text-accent font-bold font-display text-lg">
          {formatCredits(pkg.creditCost)} CR
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="ff-id" className="text-foreground font-medium">
            Free Fire ID
          </Label>
          <Input
            id="ff-id"
            value={freefireId}
            onChange={(e) => setFreefireId(e.target.value)}
            placeholder="Enter your Free Fire ID"
            required
            className="bg-muted/30 border-border focus:border-primary"
            data-ocid="diamonds.freefire_id.input"
          />
        </div>

        <div className="rounded-lg bg-muted/20 px-4 py-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Your Balance</span>
            <span className="text-foreground font-semibold">
              {formatCredits(balance)} CR
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cost</span>
            <span className="text-primary font-semibold">
              − {formatCredits(pkg.creditCost)} CR
            </span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="text-muted-foreground">After Purchase</span>
            <span
              className={`font-bold ${canAfford ? "text-foreground" : "text-destructive"}`}
            >
              {canAfford
                ? `${formatCredits(remaining)} CR`
                : "Not enough credits"}
            </span>
          </div>
        </div>

        {!canAfford && (
          <div
            className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm"
            data-ocid="diamonds.insufficient.error_state"
          >
            <p className="text-destructive font-medium mb-1">
              Not enough credits
            </p>
            <button
              type="button"
              disabled
              className="text-muted-foreground underline underline-offset-2 cursor-not-allowed"
              data-ocid="diamonds.topup_credits.link"
            >
              Top Up Credits (coming soon)
            </button>
          </div>
        )}

        {isError && (
          <p
            className="text-destructive text-sm"
            data-ocid="diamonds.checkout.error_state"
          >
            {error?.message ?? "Purchase failed. Please try again."}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
            data-ocid="diamonds.checkout.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={!canAfford || !freefireId.trim() || isPending}
            className="flex-1 gradient-fire border-0 text-primary-foreground font-bold hover:opacity-90 transition-smooth disabled:opacity-50"
            data-ocid="diamonds.checkout.confirm_button"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                Processing…
              </span>
            ) : (
              "Confirm Purchase"
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

interface SuccessBannerProps {
  purchase: DiamondPurchase;
  onReset: () => void;
}

function SuccessBanner({ purchase, onReset }: SuccessBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="rounded-xl border border-primary/60 bg-primary/10 px-6 py-5 shadow-glow"
      data-ocid="diamonds.success.success_state"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl">🎉</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-lg text-primary mb-1">
            Purchase Successful!
          </h3>
          <p className="text-muted-foreground text-sm mb-3">
            Your diamonds are on the way to your account.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">Diamonds</span>
              <p className="font-bold text-foreground">
                💎 {formatCredits(purchase.diamonds)}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Free Fire ID</span>
              <p className="font-bold text-foreground truncate">
                {purchase.freefireId}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Credits Paid</span>
              <p className="font-bold text-accent">
                {formatCredits(purchase.creditCost)} CR
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Order #</span>
              <p className="font-bold text-foreground">
                #{String(purchase.purchaseId)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Button
        variant="outline"
        onClick={onReset}
        className="mt-4 w-full border-primary/40 hover:border-primary text-primary"
        data-ocid="diamonds.success.close_button"
      >
        Buy More Diamonds
      </Button>
    </motion.div>
  );
}

function DiamondTopUpInner() {
  const { data: balance = BigInt(0) } = useUserBalance();
  const { data: packages, isLoading: pkgLoading } = useDiamondPackages();
  const { data: history, isLoading: histLoading } = useDiamondPurchaseHistory();
  const [selectedPkg, setSelectedPkg] = useState<DiamondPackage | null>(null);
  const [successPurchase, setSuccessPurchase] =
    useState<DiamondPurchase | null>(null);

  const displayPackages =
    packages && packages.length > 0 ? packages : FALLBACK_PACKAGES;

  function handleSelect(pkg: DiamondPackage) {
    setSuccessPurchase(null);
    setSelectedPkg(selectedPkg?.diamonds === pkg.diamonds ? null : pkg);
  }

  function handleSuccess(purchase: DiamondPurchase) {
    setSuccessPurchase(purchase);
    setSelectedPkg(null);
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">💎</span>
              <h1 className="font-display font-extrabold text-3xl text-foreground text-glow">
                Diamond Top-Up
              </h1>
            </div>
            <p className="text-muted-foreground text-base">
              Purchase diamonds instantly using your credits balance.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        <AnimatePresence>
          {successPurchase && (
            <SuccessBanner
              purchase={successPurchase}
              onReset={() => setSuccessPurchase(null)}
            />
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between rounded-xl bg-card border border-border px-6 py-4"
          data-ocid="diamonds.balance.panel"
        >
          <div>
            <p className="text-muted-foreground text-sm">
              Your Credits Balance
            </p>
            <p className="font-display font-extrabold text-2xl text-accent text-glow">
              {formatCredits(balance)}{" "}
              <span className="text-base font-semibold text-muted-foreground">
                CR
              </span>
            </p>
          </div>
          <div className="h-10 w-10 rounded-full gradient-fire flex items-center justify-center text-xl shadow-glow">
            💳
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display font-bold text-xl text-foreground">
              Choose a Package
            </h2>
            {pkgLoading ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                data-ocid="diamonds.packages.loading_state"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-28 rounded-xl" />
                ))}
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                data-ocid="diamonds.packages.list"
              >
                {displayPackages.map((pkg, i) => (
                  <PackageCard
                    key={String(pkg.diamonds)}
                    pkg={pkg}
                    index={i}
                    selected={selectedPkg?.diamonds === pkg.diamonds}
                    onSelect={() => handleSelect(pkg)}
                    canAfford={balance >= pkg.creditCost}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedPkg ? (
                <CheckoutForm
                  key="checkout"
                  pkg={selectedPkg}
                  balance={balance}
                  onSuccess={handleSuccess}
                  onCancel={() => setSelectedPkg(null)}
                />
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl border border-dashed border-border bg-card/50 p-8 flex flex-col items-center justify-center text-center min-h-[220px]"
                  data-ocid="diamonds.checkout.empty_state"
                >
                  <span className="text-5xl mb-3">💎</span>
                  <p className="text-muted-foreground text-sm">
                    Select a package to start checkout
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <section data-ocid="diamonds.history.section">
          <h2 className="font-display font-bold text-xl text-foreground mb-4">
            Purchase History
          </h2>

          {histLoading ? (
            <div
              className="space-y-2"
              data-ocid="diamonds.history.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : !history || history.length === 0 ? (
            <div
              className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-10 text-center"
              data-ocid="diamonds.history.empty_state"
            >
              <span className="text-4xl mb-3 block">📋</span>
              <p className="text-muted-foreground text-sm">
                No purchases yet. Buy your first diamond package above!
              </p>
            </div>
          ) : (
            <Card className="bg-card border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table
                  className="w-full text-sm"
                  data-ocid="diamonds.history.table"
                >
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="text-left px-4 py-3 text-muted-foreground font-semibold">
                        Date
                      </th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-semibold">
                        Diamonds
                      </th>
                      <th className="text-left px-4 py-3 text-muted-foreground font-semibold">
                        Free Fire ID
                      </th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-semibold">
                        Credits Paid
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item, i) => (
                      <motion.tr
                        key={String(item.purchaseId)}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                        data-ocid={`diamonds.history.item.${i + 1}`}
                      >
                        <td className="px-4 py-3 text-muted-foreground">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-foreground">
                          💎 {formatCredits(item.diamonds)}
                        </td>
                        <td className="px-4 py-3 text-foreground font-mono text-xs">
                          {item.freefireId}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-accent">
                          {formatCredits(item.creditCost)} CR
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}

export function DiamondsPage() {
  const { loginStatus } = useInternetIdentity();

  if (loginStatus === "initializing") {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        data-ocid="diamonds.loading_state"
      >
        <div className="h-10 w-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <AuthGuard>
      <DiamondTopUpInner />
    </AuthGuard>
  );
}
