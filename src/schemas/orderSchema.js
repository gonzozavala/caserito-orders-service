const { OrderSchema, OrderItemSchema, StatusHistoryEntrySchema } = require('./index');

module.exports = {
  Order: OrderSchema,
  OrderItem: OrderItemSchema,
  StatusHistoryEntry: StatusHistoryEntrySchema
};
