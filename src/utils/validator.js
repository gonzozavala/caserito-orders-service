const validator = {
  validateCreateOrder(data) {
    const errors = [];

    if (!data.customerPhone) {
      errors.push("customerPhone is required");
    }

    if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
      errors.push("items array is required and cannot be empty");
    } else {
      data.items.forEach((item, index) => {
        if (!item.menuItemId) errors.push(`Item ${index + 1}: menuItemId is required`);
        if (!item.name) errors.push(`Item ${index + 1}: name is required`);
        if (typeof item.priceAtTime !== 'number' || item.priceAtTime <= 0) {
          errors.push(`Item ${index + 1}: priceAtTime must be a positive number`);
        }
      });
    }

    if (data.orderType && !['TAKEAWAY', 'DELIVERY'].includes(data.orderType)) {
      errors.push("orderType must be TAKEAWAY or DELIVERY");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
};

export default validator;
