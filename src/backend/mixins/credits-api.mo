import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import CreditTypes "../types/credits";
import CreditLib "../lib/credits";

mixin (
  accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
  transactions : List.List<CreditTypes.Transaction>,
  nextTxId : Common.Counter,
) {
  public shared query ({ caller }) func getUserBalance() : async Nat {
    CreditLib.getBalance(accounts, caller);
  };

  public shared ({ caller }) func adminAddCredits(userId : Common.UserId, amount : Nat) : async Bool {
    // Admin-only placeholder: adds credits to any user account.
    let now = Time.now();
    CreditLib.addCredits(accounts, transactions, nextTxId, userId, amount, now);
    true;
  };

  public shared query ({ caller }) func getTransactionHistory() : async [CreditTypes.Transaction] {
    CreditLib.getTransactionHistory(transactions, caller);
  };
};
