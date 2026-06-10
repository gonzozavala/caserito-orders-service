import logger from '../utils/logger.js';
import storage from './storage.js';

let users = storage.loadUsers();
let orders = storage.loadOrders();

const db = {
  users,
  orders,

  save() {
    try {
      storage.saveUsers(users);
      storage.saveOrders(orders);
    } catch (error) {
      logger.error("-> Error saving data:", error);
    }
  },

  reset() {
    users.clear();
    orders.clear();
    this.save();
  }
};

process.on('SIGINT', () => {
  db.save();
  process.exit();
});

export default db;
