import validator from '../../../utils/validator.js';

describe('Validator', () => {
  describe('validateCreateOrder', () => {
    test('should pass with valid data', () => {
      const validData = {
        customerPhone: "+5493511234567",
        orderType: "TAKEAWAY",
        items: [
          {
            menuItemId: "emp_clasica_001",
            name: "Mendocina",
            quantity: 2,
            priceAtTime: 2000
          }
        ]
      };

      const result = validator.validateCreateOrder(validData);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    test('should fail without customerPhone', () => {
      const invalidData = {
        items: [{ menuItemId: "emp_clasica_001", name: "Mendocina", priceAtTime: 2000 }]
      };

      const result = validator.validateCreateOrder(invalidData);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain("customerPhone is required");
    });

    test('should fail with empty items array', () => {
      const invalidData = {
        customerPhone: "+5493511234567",
        items: []
      };

      const result = validator.validateCreateOrder(invalidData);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain("items array is required and cannot be empty");
    });

    test('should fail if item is missing required fields', () => {
      const invalidData = {
        customerPhone: "+5493511234567",
        items: [
          { name: "Mendocina" } // missing menuItemId and priceAtTime
        ]
      };

      const result = validator.validateCreateOrder(invalidData);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });
});
