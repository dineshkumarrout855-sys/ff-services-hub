import Common "common";

module {
  public type TransactionKind = {
    #credit;
    #debit;
  };

  public type TransactionReason = {
    #adminTopUp;
    #orderPayment : Common.OrderId;
    #diamondPurchase : Common.PurchaseId;
  };

  public type Transaction = {
    transactionId : Common.TransactionId;
    userId : Common.UserId;
    kind : TransactionKind;
    amount : Nat;
    reason : TransactionReason;
    createdAt : Common.Timestamp;
  };

  public type UserAccount = {
    userId : Common.UserId;
    var balance : Nat;
  };
};
