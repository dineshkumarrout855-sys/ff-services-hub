import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import DiamondTypes "../types/diamonds";
import CreditTypes "../types/credits";
import DiamondLib "../lib/diamonds";
import CreditLib "../lib/credits";

mixin (
  purchases : List.List<DiamondTypes.DiamondPurchase>,
  nextPurchaseId : Common.Counter,
  accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
  transactions : List.List<CreditTypes.Transaction>,
  nextTxId : Common.Counter,
) {
  public query func getDiamondPackages() : async [DiamondTypes.DiamondPackage] {
    DiamondLib.getPackages();
  };

  public shared ({ caller }) func purchaseDiamonds(diamonds : Nat, freefireId : Text) : async DiamondTypes.DiamondPurchase {
    let packages = DiamondLib.getPackages();
    let pkgList = packages.find(func(p : DiamondTypes.DiamondPackage) : Bool { p.diamonds == diamonds });
    let pkg = switch pkgList {
      case null Runtime.trap("Invalid diamond package");
      case (?p) p;
    };
    let now = Time.now();
    let success = CreditLib.deductCredits(
      accounts,
      transactions,
      nextTxId,
      caller,
      pkg.creditCost,
      #diamondPurchase(nextPurchaseId.value),
      now,
    );
    if (not success) Runtime.trap("Insufficient credits");
    DiamondLib.purchaseDiamonds(
      purchases,
      nextPurchaseId,
      caller,
      diamonds,
      pkg.creditCost,
      freefireId,
      now,
    );
  };

  public shared query ({ caller }) func getDiamondPurchaseHistory() : async [DiamondTypes.DiamondPurchase] {
    DiamondLib.getPurchaseHistory(purchases, caller);
  };
};
