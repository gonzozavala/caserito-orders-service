import jwtUtils from '../../../utils/jwt.js';

describe('JWT Utils', () => {
  const testUser = {
    id: "user_12345",
    phone: "+5493511234567",
    name: "Juan Carlos"
  };

  test('should generate a valid JWT token', () => {
    const token = jwtUtils.generateToken(testUser);

    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
    expect(token.split('.')).toHaveLength(3); // JWT has 3 parts
  });

  test('should generate token with correct payload', () => {
    const token = jwtUtils.generateToken(testUser);
    const decoded = jwtUtils.verifyToken(token);

    expect(decoded).toBeDefined();
    expect(decoded.userId).toBe(testUser.id);
    expect(decoded.phone).toBe(testUser.phone);
    expect(decoded.name).toBe(testUser.name);
  });

  test('should return null for invalid token', () => {
    const decoded = jwtUtils.verifyToken('invalid.token.here');
    expect(decoded).toBeNull();
  });
});
