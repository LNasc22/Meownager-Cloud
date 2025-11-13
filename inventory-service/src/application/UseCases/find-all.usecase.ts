import { InventoryRepository } from 'src/domain/Repositories/Inventory.repository';
import { InventoryItem } from 'src/domain/Entities/Inventory.entity';

export class FindAllUseCase {
  constructor(private readonly inventoryRepo: InventoryRepository) {}

  async execute(): Promise<InventoryItem[]> {
    return this.inventoryRepo.findAll();
  }
}
