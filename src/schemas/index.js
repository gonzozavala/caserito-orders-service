const OrderSchema = {
  id: "String",
  orderNumber: "String",
  restaurantId: "String",
  customerId: "String",
  customerPhone: "String",
  orderType: "TAKEAWAY | DELIVERY",
  items: "OrderItem[]",
  subTotal: "Number",
  deliveryFee: "Number",
  totalAmount: "Number",
  status: "PENDING | PREPARING | READY | COMPLETED | CANCELLED",
  statusHistory: "StatusHistoryEntry[]",
  deliveryAddress: "Object | null",
  customerNotes: "String",
  kitchenNotes: "String",
  createdAt: "ISO Date String",
  updatedAt: "ISO Date String",
  readyAt: "ISO Date String | null",
  completedAt: "ISO Date String | null",
  cancelReason: "String | null",
  cancelledAt: "ISO Date String | null"
};

const OrderItemSchema = {
  menuItemId: "String",
  name: "String",
  quantity: "Number",
  price: "Number",
  subTotal: "Number",
  notes: "String"
};

const StatusHistoryEntrySchema = {
  status: "String",
  timestamp: "ISO Date String",
  changedBy: "String",
  notes: "String"
};

const UserSchema = {
  id: "String",
  phone: "String",
  name: "String | null",
  createdAt: "ISO Date String",
  lastOrderAt: "ISO Date String | null"
};

module.exports = {
  OrderSchema,
  OrderItemSchema,
  StatusHistoryEntrySchema,
  UserSchema
};
