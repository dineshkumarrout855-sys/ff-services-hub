import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type TransactionReason = {
    __kind__: "diamondPurchase";
    diamondPurchase: PurchaseId;
} | {
    __kind__: "adminTopUp";
    adminTopUp: null;
} | {
    __kind__: "orderPayment";
    orderPayment: OrderId;
};
export interface SubmitOrderRequest {
    freefireId: string;
    serviceType: ServiceType;
    tier: string;
    quantity: bigint;
}
export interface Transaction {
    userId: UserId;
    kind: TransactionKind;
    createdAt: Timestamp;
    amount: bigint;
    transactionId: TransactionId;
    reason: TransactionReason;
}
export type UserId = Principal;
export type TransactionId = bigint;
export type PurchaseId = bigint;
export interface DiamondPurchase {
    creditCost: bigint;
    freefireId: string;
    diamonds: bigint;
    userId: UserId;
    createdAt: Timestamp;
    purchaseId: PurchaseId;
}
export interface DiamondPackage {
    creditCost: bigint;
    diamonds: bigint;
}
export type OrderId = bigint;
export interface OrderView {
    status: OrderStatus;
    freefireId: string;
    serviceType: ServiceType;
    userId: UserId;
    createdAt: Timestamp;
    tier: string;
    orderId: OrderId;
    updatedAt: Timestamp;
    quantity: bigint;
}
export enum OrderStatus {
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress",
    failed = "failed"
}
export enum ServiceType {
    visit = "visit",
    diamond = "diamond",
    level = "level",
    likes = "likes",
    guild = "guild"
}
export enum TransactionKind {
    credit = "credit",
    debit = "debit"
}
export interface backendInterface {
    adminAddCredits(userId: UserId, amount: bigint): Promise<boolean>;
    adminUpdateOrderStatus(orderId: OrderId, newStatus: OrderStatus): Promise<boolean>;
    getAllOrders(): Promise<Array<OrderView>>;
    getDiamondPackages(): Promise<Array<DiamondPackage>>;
    getDiamondPurchaseHistory(): Promise<Array<DiamondPurchase>>;
    getMyOrders(): Promise<Array<OrderView>>;
    getOrderById(orderId: OrderId): Promise<OrderView | null>;
    getTransactionHistory(): Promise<Array<Transaction>>;
    getUserBalance(): Promise<bigint>;
    purchaseDiamonds(diamonds: bigint, freefireId: string): Promise<DiamondPurchase>;
    submitOrder(req: SubmitOrderRequest): Promise<OrderView>;
}
