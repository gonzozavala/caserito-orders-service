const JWT_SECRET = process.env.JWT_SECRET || 'caserito-secret-key-change-in-production';

const JWT_CONFIG = {
  JWT_SECRET,
  JWT_EXPIRES_IN: '7d'
};

export default JWT_CONFIG;
