export class InventoryItem {
  name: string;
  quantity: number;
}

export class Inventory {
  id?: string;
  items: InventoryItem[] = [];

  decrementItem(itemName: string, amount: number) {
    const item = this.items.find((i) => i.name === itemName);
    if (!item) throw new Error('Item not found');
    if (amount <= 0) throw new Error('Amount must be positive');
    if (amount > item.quantity) throw new Error('Not enough stock');

    item.quantity -= amount;
  }

  sumItem(itemName: string, amount: number) {
    const item = this.items.find((i) => i.name === itemName);
    if (!item) throw new Error('Item not found');
    if (amount <= 0) throw new Error('Amount must be positive');
    if (amount > item.quantity) throw new Error('Not enough stock');

    item.quantity += amount;
  }
}
