import List "mo:core/List";
import Map "mo:core/Map";
import Common "../types/common";
import CreditTypes "../types/credits";

module {
  public func getOrCreateAccount(
    accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
    userId : Common.UserId,
  ) : CreditTypes.UserAccount {
    switch (accounts.get(userId)) {
      case (?acc) acc;
      case null {
        let acc : CreditTypes.UserAccount = {
          userId;
          var balance = 0;
        };
        accounts.add(userId, acc);
        acc;
      };
    };
  };

  public func getBalance(
    accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
    userId : Common.UserId,
  ) : Nat {
    switch (accounts.get(userId)) {
      case (?acc) acc.balance;
      case null 0;
    };
  };

  public func addCredits(
    accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
    transactions : List.List<CreditTypes.Transaction>,
    nextTxId : Common.Counter,
    userId : Common.UserId,
    amount : Nat,
    now : Common.Timestamp,
  ) {
    let acc = getOrCreateAccount(accounts, userId);
    acc.balance += amount;
    let tx : CreditTypes.Transaction = {
      transactionId = nextTxId.value;
      userId;
      kind = #credit;
      amount;
      reason = #adminTopUp;
      createdAt = now;
    };
    transactions.add(tx);
    nextTxId.value += 1;
  };

  public func deductCredits(
    accounts : Map.Map<Common.UserId, CreditTypes.UserAccount>,
    transactions : List.List<CreditTypes.Transaction>,
    nextTxId : Common.Counter,
    userId : Common.UserId,
    amount : Nat,
    reason : CreditTypes.TransactionReason,
    now : Common.Timestamp,
  ) : Bool {
    let acc = getOrCreateAccount(accounts, userId);
    if (acc.balance < amount) {
      return false;
    };
    acc.balance -= amount;
    let tx : CreditTypes.Transaction = {
      transactionId = nextTxId.value;
      userId;
      kind = #debit;
      amount;
      reason;
      createdAt = now;
    };
    transactions.add(tx);
    nextTxId.value += 1;
    true;
  };

  public func getTransactionHistory(
    transactions : List.List<CreditTypes.Transaction>,
    userId : Common.UserId,
  ) : [CreditTypes.Transaction] {
    transactions
      .filter(func(tx : CreditTypes.Transaction) : Bool { tx.userId == userId })
      .toArray();
  };
};
