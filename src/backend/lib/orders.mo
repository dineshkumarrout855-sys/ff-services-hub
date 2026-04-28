import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import OrderTypes "../types/orders";

module {
  public func submitOrder(
    orders : List.List<OrderTypes.Order>,
    nextId : Common.Counter,
    caller : Common.UserId,
    req : OrderTypes.SubmitOrderRequest,
    now : Common.Timestamp,
  ) : OrderTypes.Order {
    let order : OrderTypes.Order = {
      orderId = nextId.value;
      userId = caller;
      serviceType = req.serviceType;
      freefireId = req.freefireId;
      tier = req.tier;
      quantity = req.quantity;
      var status = #pending;
      createdAt = now;
      var updatedAt = now;
    };
    orders.add(order);
    nextId.value += 1;
    order;
  };

  public func getOrdersByUser(
    orders : List.List<OrderTypes.Order>,
    userId : Common.UserId,
  ) : [OrderTypes.OrderView] {
    orders
      .filter(func(o : OrderTypes.Order) : Bool { o.userId == userId })
      .map<OrderTypes.Order, OrderTypes.OrderView>(func(o) { toView(o) })
      .toArray();
  };

  public func getOrderById(
    orders : List.List<OrderTypes.Order>,
    orderId : Common.OrderId,
    caller : Common.UserId,
  ) : ?OrderTypes.OrderView {
    switch (orders.find(func(o : OrderTypes.Order) : Bool { o.orderId == orderId })) {
      case null null;
      case (?o) {
        if (o.userId == caller) { ?toView(o) } else { null };
      };
    };
  };

  public func updateOrderStatus(
    orders : List.List<OrderTypes.Order>,
    orderId : Common.OrderId,
    newStatus : OrderTypes.OrderStatus,
    now : Common.Timestamp,
  ) : Bool {
    switch (orders.find(func(o : OrderTypes.Order) : Bool { o.orderId == orderId })) {
      case null false;
      case (?o) {
        o.status := newStatus;
        o.updatedAt := now;
        true;
      };
    };
  };

  public func toView(order : OrderTypes.Order) : OrderTypes.OrderView {
    {
      orderId = order.orderId;
      userId = order.userId;
      serviceType = order.serviceType;
      freefireId = order.freefireId;
      tier = order.tier;
      quantity = order.quantity;
      status = order.status;
      createdAt = order.createdAt;
      updatedAt = order.updatedAt;
    };
  };
};
