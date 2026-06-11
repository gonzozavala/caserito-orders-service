import config from '../config/index.js';

const httpErrorHandler = {

  sendError(res, userMessage = "An unexpected error occurred. Please try again.", error = null, statusCode = 500) {
    const response = {
      success: false,
      message: userMessage
    };

    // Only expose technical details in development or test environment.
    if ((config.nodeEnv === 'development' || config.nodeEnv === 'test') && error) {
      response.error = error.message;
    }

    return res.status(statusCode).json(response);
  }
};

export default httpErrorHandler;
