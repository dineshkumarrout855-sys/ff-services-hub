import Common "common";

module {
  public type DiamondPackage = {
    diamonds : Nat;
    creditCost : Nat;
  };

  public type DiamondPurchase = {
    purchaseId : Common.PurchaseId;
    userId : Common.UserId;
    diamonds : Nat;
    creditCost : Nat;
    freefireId : Text;
    createdAt : Common.Timestamp;
  };
};
