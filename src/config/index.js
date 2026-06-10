const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  appName: 'Caserito Orders Service',
  version: '1.0',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  menuServiceUrl: process.env.MENU_SERVICE_URL || 'http://localhost:3000',
  defaultDeliveryFee: parseInt(process.env.DEFAULT_DELIVERY_FEE) || 1500,
};

export default config;
