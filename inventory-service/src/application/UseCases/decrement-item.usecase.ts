import { InventoryRepository } from 'src/domain/Repositories/Inventory.repository';
import { Inventory, InventoryItem } from 'src/domain/Entities/Inventory.entity';

export class DecrementItemInventoryUseCase {
  constructor(private readonly inventoryRepo: InventoryRepository) {}

  async execute(itemName: string, amount: number): Promise<InventoryItem[]> {
    const items = await this.inventoryRepo.findAll();
    if (!items.length) throw new Error('Inventory not found');
    const inventory = new Inventory();
    inventory.items = items;

    inventory.decrementItem(itemName, amount);

    await this.inventoryRepo.save(inventory);

    return inventory.items;
  }
}
