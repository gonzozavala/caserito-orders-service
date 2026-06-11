class Order {
  constructor(data) {
    this.id = data.id || `ord_${Date.now()}`;
    this.orderNumber = data.orderNumber || Math.floor(1000 + Math.random() * 9000).toString();

    this.restaurantId = data.restaurantId || "rest_default";

    this.customerId = data.customerId;
    this.customerPhone = data.customerPhone;
    this.customerName = data.customerName || null;

    this.orderType = data.orderType || "TAKEAWAY";
    this.items = data.items || [];

    this.subTotal = data.subTotal || 0;
    this.deliveryFee = data.deliveryFee || 0;
    this.totalAmount = data.totalAmount || (this.subTotal + this.deliveryFee);

    this.status = data.status || "PENDING";
    this.statusHistory = data.statusHistory || [];

    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
    this.readyAt = data.readyAt || null;
    this.completedAt = data.completedAt || null;

    this.deliveryAddress = data.deliveryAddress || null;
    this.customerNotes = data.customerNotes || "";
    this.kitchenNotes = data.kitchenNotes || "";

    this.cancelReason = data.cancelReason || null;
    this.cancelledAt = data.cancelledAt || null;

    // === Auto-initialize status history if empty ===
    if (this.statusHistory.length === 0) {
      this.statusHistory.push({
        status: this.status,
        timestamp: this.createdAt,
        changedBy: "customer",
        notes: "Order created successfully"
      });
    }
  }

  toJSON() {
    return {
      id: this.id,
      orderNumber: this.orderNumber,
      restaurantId: this.restaurantId,
      customerId: this.customerId,
      customerPhone: this.customerPhone,
      customerName: this.customerName,
      orderType: this.orderType,
      items: this.items,
      subTotal: this.subTotal,
      deliveryFee: this.deliveryFee,
      totalAmount: this.totalAmount,
      status: this.status,
      statusHistory: this.statusHistory,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      readyAt: this.readyAt,
      completedAt: this.completedAt,
      deliveryAddress: this.deliveryAddress,
      customerNotes: this.customerNotes,
      kitchenNotes: this.kitchenNotes,
      cancelReason: this.cancelReason,
      cancelledAt: this.cancelledAt
    };
  }
}

export default Order;
