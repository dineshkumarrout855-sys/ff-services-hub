import List "mo:core/List";
import Map "mo:core/Map";
import OrderTypes "types/orders";
import CreditTypes "types/credits";
import DiamondTypes "types/diamonds";
import Common "types/common";
import OrdersApi "mixins/orders-api";
import CreditsApi "mixins/credits-api";
import DiamondsApi "mixins/diamonds-api";

actor {
  let orders = List.empty<OrderTypes.Order>();
  let nextOrderId : Common.Counter = { var value = 0 };

  let accounts = Map.empty<Common.UserId, CreditTypes.UserAccount>();
  let transactions = List.empty<CreditTypes.Transaction>();
  let nextTxId : Common.Counter = { var value = 0 };

  let purchases = List.empty<DiamondTypes.DiamondPurchase>();
  let nextPurchaseId : Common.Counter = { var value = 0 };

  include OrdersApi(orders, nextOrderId);
  include CreditsApi(accounts, transactions, nextTxId);
  include DiamondsApi(purchases, nextPurchaseId, accounts, transactions, nextTxId);
};
