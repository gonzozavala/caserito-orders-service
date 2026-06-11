import User from '../../../models/User.js';

describe('User Model', () => {
  test('should create a valid User instance', () => {
    const userData = {
      phone: "+5493511234567",
      name: "Juan Carlos"
    };

    const user = new User(userData);

    expect(user).toBeDefined();
    expect(user.id).toBeDefined();
    expect(user.phone).toBe("+5493511234567");
    expect(user.name).toBe("Juan Carlos");
    expect(user.createdAt).toBeDefined();
  });

  test('should handle user without name', () => {
    const user = new User({ phone: "+5493511234567" });

    expect(user.name).toBeNull();
  });

  test('toJSON() should return clean object', () => {
    const user = new User({
      phone: "+5493511234567",
      name: "Juan Carlos"
    });

    const json = user.toJSON();

    expect(json).toHaveProperty('id');
    expect(json).toHaveProperty('phone');
    expect(json).toHaveProperty('name');
    expect(json).toHaveProperty('createdAt');
    expect(json).toHaveProperty('lastOrderAt');
  });
});
