import { Inventory, InventoryItem } from '../Entities/Inventory.entity';

export interface InventoryRepository {
  save(inventory: Inventory): Promise<Inventory>;
  findById(id: string): Promise<Inventory | null>;
  findAll(): Promise<InventoryItem[]>;
  decrementItem(itemName: string, amount: number): Promise<Inventory>;
}
