class User {
  constructor(data) {
    this.id = data.id || `user_${Date.now()}`;
    this.phone = data.phone;
    this.name = data.name || null;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.lastOrderAt = data.lastOrderAt || null;
  }

  toJSON() {
    return {
      id: this.id,
      phone: this.phone,
      name: this.name,
      createdAt: this.createdAt,
      lastOrderAt: this.lastOrderAt
    };
  }
}

export default User;
