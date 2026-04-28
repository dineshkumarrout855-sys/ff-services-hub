import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import OrderTypes "../types/orders";
import OrderLib "../lib/orders";

mixin (
  orders : List.List<OrderTypes.Order>,
  nextOrderId : Common.Counter,
) {
  public shared ({ caller }) func submitOrder(req : OrderTypes.SubmitOrderRequest) : async OrderTypes.OrderView {
    let now = Time.now();
    let order = OrderLib.submitOrder(orders, nextOrderId, caller, req, now);
    OrderLib.toView(order);
  };

  public shared query ({ caller }) func getMyOrders() : async [OrderTypes.OrderView] {
    OrderLib.getOrdersByUser(orders, caller);
  };

  public shared query ({ caller }) func getOrderById(orderId : Common.OrderId) : async ?OrderTypes.OrderView {
    OrderLib.getOrderById(orders, orderId, caller);
  };

  public shared query ({ caller }) func getAllOrders() : async [OrderTypes.OrderView] {
    // Admin-only placeholder: returns all orders across all users.
    orders.map<OrderTypes.Order, OrderTypes.OrderView>(func(o) { OrderLib.toView(o) }).toArray();
  };

  public shared ({ caller }) func adminUpdateOrderStatus(
    orderId : Common.OrderId,
    newStatus : OrderTypes.OrderStatus,
  ) : async Bool {
    // Admin-only placeholder: any authenticated caller can update status.
    let now = Time.now();
    OrderLib.updateOrderStatus(orders, orderId, newStatus, now);
  };
};
