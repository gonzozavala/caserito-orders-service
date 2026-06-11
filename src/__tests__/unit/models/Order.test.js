import Order from '../../../models/Order.js';

describe('Order Model', () => {
  let orderData;

  beforeEach(() => {
    orderData = {
      customerId: "user_123",
      customerPhone: "+5493511234567",
      orderType: "TAKEAWAY",
      items: [
        {
          menuItemId: "emp_clasica_001",
          name: "Mendocina",
          quantity: 2,
          price: 2000,
          subTotal: 4000
        }
      ],
      subTotal: 4000,
      deliveryFee: 0,
      customerNotes: "Sin cebolla"
    };
  });

  test('should create a valid Order instance', () => {
    const order = new Order(orderData);

    expect(order).toBeDefined();
    expect(order.id).toBeDefined();
    expect(order.orderNumber).toBeDefined();
    expect(order.customerId).toBe("user_123");
    expect(order.orderType).toBe("TAKEAWAY");
    expect(order.totalAmount).toBe(4000);
    expect(order.status).toBe("PENDING");
  });

  test('should calculate totals correctly', () => {
    const order = new Order(orderData);
    expect(order.subTotal).toBe(4000);
    expect(order.deliveryFee).toBe(0);
    expect(order.totalAmount).toBe(4000);
  });

  test('should add initial status history on creation', () => {
    const order = new Order(orderData);

    expect(order.statusHistory).toHaveLength(1);
    expect(order.statusHistory[0].status).toBe("PENDING");
    expect(order.statusHistory[0].changedBy).toBe("customer");
  });

  test('should handle DELIVERY order type correctly', () => {
    const deliveryOrder = new Order({
      ...orderData,
      orderType: "DELIVERY",
      deliveryFee: 1500
    });

    expect(deliveryOrder.orderType).toBe("DELIVERY");
    expect(deliveryOrder.deliveryFee).toBe(1500);
    expect(deliveryOrder.totalAmount).toBe(5500);
  });

  test('toJSON() should return plain object', () => {
    const order = new Order(orderData);
    const json = order.toJSON();

    expect(json).toHaveProperty('id');
    expect(json).toHaveProperty('orderNumber');
    expect(json).toHaveProperty('status');
    expect(json).toHaveProperty('items');
    expect(Array.isArray(json.items)).toBe(true);
  });
});
