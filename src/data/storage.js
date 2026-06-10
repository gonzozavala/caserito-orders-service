import fs from 'fs';
import { dirname, join} from 'path';
import { fileURLToPath } from 'url';

import logger from '../utils/logger.js';

// Recreate __filename and __dirname workaround (fixed in node v20)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DATA_DIR = join(__dirname, '../../data');
const ORDERS_FILE = join(DATA_DIR, 'orders.json');
const USERS_FILE = join(DATA_DIR, 'users.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const storage = {
  saveUsers(usersMap) {
    const usersArray = Array.from(usersMap.values());
    fs.writeFileSync(USERS_FILE, JSON.stringify(usersArray, null, 2));
  },

  saveOrders(ordersMap) {
    const ordersArray = Array.from(ordersMap.values());
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(ordersArray, null, 2));
  },

  loadUsers() {
    if (fs.existsSync(USERS_FILE)) {
      try {
        const data = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
        return new Map(data.map(user => [user.phone, user]));
      } catch (error) {
        logger.error("-> Error parsing users.json", error);
      }
    }
    return new Map();
  },

  loadOrders() {
    if (fs.existsSync(ORDERS_FILE)) {
      try {
        const data = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
        return new Map(data.map(order => [order.id, order]));
      } catch (error) {
        logger.error("-> Error parsing orders.json", error);
      }
    }
    return new Map();
  }
};

export default storage;
