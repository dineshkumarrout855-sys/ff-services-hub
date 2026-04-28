import type {
  DiamondPackage,
  DiamondPurchase,
  OrderView,
  ServiceType,
  Transaction,
  TransactionKind,
  TransactionReason,
} from "./backend";

export type {
  DiamondPackage,
  DiamondPurchase,
  OrderView,
  Transaction,
  TransactionKind,
  TransactionReason,
};

export { ServiceType } from "./backend";
export { OrderStatus } from "./backend";

export interface ServiceMeta {
  name: string;
  icon: string;
  description: string;
  accentClass: string;
}

export const SERVICE_META: Record<ServiceType, ServiceMeta> = {
  likes: {
    name: "Likes Bot",
    icon: "👍",
    description:
      "Boost your profile likes to increase your social standing and reputation in Free Fire.",
    accentClass: "text-primary",
  },
  guild: {
    name: "Guild Bot",
    icon: "🚩",
    description:
      "Manage and grow your guild power — automated guild management for maximum dominance.",
    accentClass: "text-accent",
  },
  level: {
    name: "Level Bot",
    icon: "⬆️",
    description:
      "Efficiently level up your Free Fire account to unlock powerful abilities and equipment.",
    accentClass: "text-primary",
  },
  visit: {
    name: "Visit Bot",
    icon: "👁️",
    description:
      "Increase profile visits and views to boost your profile visibility and popularity.",
    accentClass: "text-accent",
  },
  diamond: {
    name: "Diamond Top-Up",
    icon: "💎",
    description:
      "Securely purchase game diamonds using credits to unlock exclusive in-game items.",
    accentClass: "text-primary",
  },
};

export interface ServiceTier {
  id: string;
  label: string;
  quantity: number;
  creditCost: number;
  popular?: boolean;
}

export const SERVICE_TIERS: Record<
  Exclude<ServiceType, "diamond">,
  ServiceTier[]
> = {
  likes: [
    { id: "starter", label: "Starter", quantity: 100, creditCost: 50 },
    {
      id: "boost",
      label: "Boost",
      quantity: 500,
      creditCost: 200,
      popular: true,
    },
    { id: "pro", label: "Pro", quantity: 1000, creditCost: 350 },
    { id: "elite", label: "Elite", quantity: 5000, creditCost: 1500 },
  ],
  guild: [
    { id: "basic", label: "Basic", quantity: 50, creditCost: 80 },
    {
      id: "advanced",
      label: "Advanced",
      quantity: 200,
      creditCost: 280,
      popular: true,
    },
    { id: "master", label: "Master", quantity: 500, creditCost: 600 },
    { id: "supreme", label: "Supreme", quantity: 1000, creditCost: 1100 },
  ],
  level: [
    { id: "bronze", label: "Bronze", quantity: 5, creditCost: 120 },
    {
      id: "silver",
      label: "Silver",
      quantity: 15,
      creditCost: 320,
      popular: true,
    },
    { id: "gold", label: "Gold", quantity: 30, creditCost: 580 },
    { id: "diamond", label: "Diamond", quantity: 60, creditCost: 1000 },
  ],
  visit: [
    { id: "basic", label: "Basic", quantity: 200, creditCost: 40 },
    {
      id: "popular",
      label: "Popular",
      quantity: 1000,
      creditCost: 160,
      popular: true,
    },
    { id: "viral", label: "Viral", quantity: 5000, creditCost: 700 },
    { id: "trending", label: "Trending", quantity: 10000, creditCost: 1200 },
  ],
};
