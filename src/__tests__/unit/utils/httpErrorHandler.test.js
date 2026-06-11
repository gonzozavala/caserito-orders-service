import httpErrorHandler from '../../../utils/httpErrorHandler.js';

describe('httpErrorHandler', () => {
  let mockRes;

  beforeEach(() => {
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  test('should send error response with correct format', () => {
    const error = new Error('Database connection failed');

    httpErrorHandler.sendError(mockRes, "Failed to create order", error);

    expect(mockRes.status).toHaveBeenCalledWith(500);

    const calledWith = mockRes.json.mock.calls[0][0];
    expect(calledWith).toEqual({
      success: false,
      message: "Failed to create order",
      error: "Database connection failed"
    });
  });

  test('should include error details only in development', () => {
    // Mock development environment
    jest.replaceProperty(process.env, 'NODE_ENV', 'development');

    const error = new Error('Specific database error');

    httpErrorHandler.sendError(mockRes, "Failed to create order", error);

    const calledWith = mockRes.json.mock.calls[0][0];
    expect(calledWith.error).toBe('Specific database error');
  });

  test('should use default message if none provided', () => {
    httpErrorHandler.sendError(mockRes);

    const calledWith = mockRes.json.mock.calls[0][0];
    expect(calledWith.message).toBe("An unexpected error occurred. Please try again.");
    expect(calledWith.success).toBe(false);
  });
});
