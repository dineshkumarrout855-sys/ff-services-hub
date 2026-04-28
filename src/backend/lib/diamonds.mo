import List "mo:core/List";
import Common "../types/common";
import DiamondTypes "../types/diamonds";

module {
  public func getPackages() : [DiamondTypes.DiamondPackage] {
    [
      { diamonds = 50; creditCost = 500 },
      { diamonds = 100; creditCost = 900 },
      { diamonds = 250; creditCost = 2000 },
      { diamonds = 500; creditCost = 3800 },
      { diamonds = 1000; creditCost = 7200 },
    ];
  };

  public func purchaseDiamonds(
    purchases : List.List<DiamondTypes.DiamondPurchase>,
    nextId : Common.Counter,
    userId : Common.UserId,
    diamonds : Nat,
    creditCost : Nat,
    freefireId : Text,
    now : Common.Timestamp,
  ) : DiamondTypes.DiamondPurchase {
    let purchase : DiamondTypes.DiamondPurchase = {
      purchaseId = nextId.value;
      userId;
      diamonds;
      creditCost;
      freefireId;
      createdAt = now;
    };
    purchases.add(purchase);
    nextId.value += 1;
    purchase;
  };

  public func getPurchaseHistory(
    purchases : List.List<DiamondTypes.DiamondPurchase>,
    userId : Common.UserId,
  ) : [DiamondTypes.DiamondPurchase] {
    purchases
      .filter(func(p : DiamondTypes.DiamondPurchase) : Bool { p.userId == userId })
      .toArray();
  };
};
