import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  DiamondPackage,
  DiamondPurchase,
  OrderView,
  SubmitOrderRequest,
  Transaction,
} from "../backend";
import { useActor } from "./use-backend";

export function useUserBalance() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["userBalance"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getUserBalance();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useMyOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<OrderView[]>({
    queryKey: ["myOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDiamondPackages() {
  const { actor, isFetching } = useActor();
  return useQuery<DiamondPackage[]>({
    queryKey: ["diamondPackages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDiamondPackages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDiamondPurchaseHistory() {
  const { actor, isFetching } = useActor();
  return useQuery<DiamondPurchase[]>({
    queryKey: ["diamondPurchaseHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDiamondPurchaseHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreditTransactions() {
  const { actor, isFetching } = useActor();
  return useQuery<Transaction[]>({
    queryKey: ["creditTransactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<OrderView, Error, SubmitOrderRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitOrder(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["userBalance"] });
    },
  });
}

export function usePurchaseDiamonds() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<
    DiamondPurchase,
    Error,
    { diamonds: bigint; freefireId: string }
  >({
    mutationFn: async ({ diamonds, freefireId }) => {
      if (!actor) throw new Error("Not connected");
      return actor.purchaseDiamonds(diamonds, freefireId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diamondPurchaseHistory"] });
      queryClient.invalidateQueries({ queryKey: ["userBalance"] });
    },
  });
}
