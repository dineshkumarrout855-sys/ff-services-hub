import Common "common";

module {
  public type ServiceType = {
    #likes;
    #guild;
    #level;
    #visit;
    #diamond;
  };

  public type OrderStatus = {
    #pending;
    #inProgress;
    #completed;
    #failed;
  };

  public type Order = {
    orderId : Common.OrderId;
    userId : Common.UserId;
    serviceType : ServiceType;
    freefireId : Text;
    tier : Text;
    quantity : Nat;
    var status : OrderStatus;
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  public type OrderView = {
    orderId : Common.OrderId;
    userId : Common.UserId;
    serviceType : ServiceType;
    freefireId : Text;
    tier : Text;
    quantity : Nat;
    status : OrderStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type SubmitOrderRequest = {
    serviceType : ServiceType;
    freefireId : Text;
    tier : Text;
    quantity : Nat;
  };
};
