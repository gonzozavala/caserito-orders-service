import config from '../config/index.js';

const httpErrorHandler = {

  sendError(res, userMessage, error = null, statusCode = 500) {
    const response = {
      success: false,
      message: userMessage
    };

    if (config.nodeEnv === 'development' && error) {
      response.error = error.message;
    }

    return res.status(statusCode).json(response);
  }
};

export default httpErrorHandler;
