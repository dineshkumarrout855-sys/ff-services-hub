import { Skeleton } from "@/components/ui/skeleton";
import { Coins } from "lucide-react";
import { useUserBalance } from "../hooks/useQueries";

export function CreditsDisplay() {
  const { data: balance, isLoading } = useUserBalance();

  const formatted =
    balance !== undefined ? Number(balance).toLocaleString() : "0";

  return (
    <div
      className="flex items-center gap-2 bg-muted/60 border border-border rounded-lg px-3 py-1.5"
      data-ocid="credits.display"
    >
      <Coins className="h-4 w-4 text-accent shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-display">
          Credits
        </span>
        {isLoading ? (
          <Skeleton
            className="h-4 w-16 mt-0.5"
            data-ocid="credits.loading_state"
          />
        ) : (
          <span
            className="text-foreground font-display font-bold text-sm"
            data-ocid="credits.balance"
          >
            <span className="text-accent text-xs mr-0.5">CR</span>
            {formatted}
          </span>
        )}
      </div>
    </div>
  );
}
