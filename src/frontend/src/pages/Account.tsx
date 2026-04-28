import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Coins,
  Copy,
  User,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Transaction } from "../backend";
import { TransactionKind } from "../backend";
import { AuthGuard } from "../components/AuthGuard";
import { useCreditTransactions, useUserBalance } from "../hooks/useQueries";

function formatDate(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatReason(tx: Transaction): string {
  const r = tx.reason;
  if (r.__kind__ === "adminTopUp") return "Admin Top-Up";
  if (r.__kind__ === "orderPayment") return `Order #${r.orderPayment}`;
  if (r.__kind__ === "diamondPurchase")
    return `Diamond Purchase #${r.diamondPurchase}`;
  return "Unknown";
}

function TransactionRow({ tx, index }: { tx: Transaction; index: number }) {
  const isCredit = tx.kind === TransactionKind.credit;
  return (
    <div
      className="flex items-center gap-4 py-3"
      data-ocid={`account.transaction.item.${index + 1}`}
    >
      <div
        className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center ${
          isCredit
            ? "bg-primary/15 text-primary"
            : "bg-destructive/15 text-destructive"
        }`}
      >
        {isCredit ? (
          <ArrowDownLeft className="h-4 w-4" />
        ) : (
          <ArrowUpRight className="h-4 w-4" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-display font-medium text-foreground truncate">
          {formatReason(tx)}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDate(tx.createdAt)}
        </p>
      </div>
      <div className="text-right">
        <span
          className={`font-display font-bold text-sm ${
            isCredit ? "text-primary" : "text-destructive"
          }`}
        >
          {isCredit ? "+" : "-"}
          {Number(tx.amount).toLocaleString()} CR
        </span>
        <div className="mt-0.5">
          <Badge
            variant="outline"
            className={`text-[10px] px-1.5 py-0 ${
              isCredit
                ? "border-primary/30 text-primary"
                : "border-destructive/30 text-destructive"
            }`}
          >
            {isCredit ? "Credit" : "Debit"}
          </Badge>
        </div>
      </div>
    </div>
  );
}

function AccountContent() {
  const { identity } = useInternetIdentity();
  const { data: balance, isLoading: balanceLoading } = useUserBalance();
  const { data: transactions, isLoading: txLoading } = useCreditTransactions();
  const [copied, setCopied] = useState(false);

  const principal = identity?.getPrincipal().toText() ?? "";
  const shortPrincipal = principal
    ? `${principal.slice(0, 10)}...${principal.slice(-6)}`
    : "";

  function copyPrincipal() {
    if (!principal) return;
    navigator.clipboard.writeText(principal).then(() => {
      setCopied(true);
      toast.success("Principal ID copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const sortedTx = transactions
    ? [...transactions].sort((a, b) => Number(b.createdAt - a.createdAt))
    : [];

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-10 space-y-6"
      data-ocid="account.page"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full gradient-fire flex items-center justify-center shadow-glow">
          <User className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            My Account
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage your credits and transactions
          </p>
        </div>
      </div>

      {/* Identity card */}
      <Card className="bg-card border-border" data-ocid="account.identity.card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base flex items-center gap-2">
            <User className="h-4 w-4 text-accent" />
            User Identity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 bg-muted/60 border border-border rounded-lg px-4 py-3">
            <span className="text-muted-foreground text-xs font-mono uppercase tracking-wider">
              Principal
            </span>
            <span
              className="flex-1 font-mono text-sm text-foreground truncate"
              data-ocid="account.principal_id"
            >
              {shortPrincipal}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
              onClick={copyPrincipal}
              aria-label="Copy principal ID"
              data-ocid="account.copy_principal_button"
            >
              <Copy className={`h-3.5 w-3.5 ${copied ? "text-primary" : ""}`} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Balance card */}
      <Card
        className="bg-card border-border overflow-hidden"
        data-ocid="account.balance.card"
      >
        <div className="absolute inset-0 gradient-fire opacity-[0.04] pointer-events-none" />
        <CardContent className="pt-6 pb-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-muted-foreground text-xs uppercase tracking-widest font-display">
                Credit Balance
              </p>
              {balanceLoading ? (
                <Skeleton
                  className="h-10 w-32"
                  data-ocid="account.balance.loading_state"
                />
              ) : (
                <p
                  className="font-display font-bold text-4xl text-foreground text-glow"
                  data-ocid="account.balance.value"
                >
                  <span className="text-accent text-2xl mr-1.5">CR</span>
                  {balance !== undefined
                    ? Number(balance).toLocaleString()
                    : "0"}
                </p>
              )}
            </div>
            <div className="h-16 w-16 rounded-2xl gradient-fire flex items-center justify-center shadow-glow">
              <Coins className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <Separator className="my-4 opacity-30" />
          <Button
            variant="outline"
            className="w-full border-border text-muted-foreground font-display gap-2"
            disabled
            data-ocid="account.topup.button"
          >
            <Zap className="h-4 w-4" />
            Top Up Credits — Coming Soon
          </Button>
        </CardContent>
      </Card>

      {/* Transaction history */}
      <Card
        className="bg-card border-border"
        data-ocid="account.transactions.card"
      >
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-base flex items-center gap-2">
            <ArrowDownLeft className="h-4 w-4 text-accent" />
            Transaction History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {txLoading ? (
            <div
              className="space-y-3 py-2"
              data-ocid="account.transactions.loading_state"
            >
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable id
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-9 w-9 rounded-full" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-5 w-20" />
                </div>
              ))}
            </div>
          ) : sortedTx.length === 0 ? (
            <div
              className="flex flex-col items-center gap-3 py-12 text-center"
              data-ocid="account.transactions.empty_state"
            >
              <div className="h-14 w-14 rounded-2xl bg-muted/60 flex items-center justify-center">
                <Coins className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="font-display font-semibold text-foreground">
                No transactions yet
              </p>
              <p className="text-muted-foreground text-sm">
                Your credit activity will appear here once you make your first
                order.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/60">
              {sortedTx.map((tx, i) => (
                <TransactionRow
                  key={String(tx.transactionId)}
                  tx={tx}
                  index={i}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function AccountPage() {
  return (
    <AuthGuard>
      <AccountContent />
    </AuthGuard>
  );
}
