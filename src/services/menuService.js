import axios from 'axios';

import config from '../config/index.js';
import logger from '../utils/logger.js';

const menuService = {
  async getItemsByIds(menuItemIds) {
    try {
      const idsParam = menuItemIds.join(',');
      const response = await axios.get(`${config.menuServiceUrl}/menu?ids=${idsParam}`);

      return response.data.data?.menu || response.data.menu || [];
    } catch (error) {
      logger.error('-> Menu Service Error:', error.message);
      return [];
    }
  },

   async validateOrderItems(items) {
    if (!items || items.length === 0) {
      return { success: false, error: "No items provided" };
    }

    const menuItemIds = items.map(item => item.menuItemId);
    const menuItems = await this.getItemsByIds(menuItemIds);

    if (menuItems.length === 0) {
      return { success: false, error: "No items returned from Menu Service" };
    }

    const menuMap = new Map(menuItems.map(item => [item.id, item]));

    const validatedItems = [];
    let hasErrors = false;

    for (const item of items) {
      const menuItem = menuMap.get(item.menuItemId);

      if (!menuItem) {
        hasErrors = true;
        logger.warn(`-> Item not found: ${item.menuItemId}`);
        continue;
      }

      validatedItems.push({
        ...item,
        name: menuItem.name,
        price: menuItem.price,
        subTotal: (item.quantity || 1) * menuItem.price
      });
    }

    return {
      success: !hasErrors && validatedItems.length > 0,
      validatedItems,
      totalItems: items.length
    };
  }
};

export default menuService;
