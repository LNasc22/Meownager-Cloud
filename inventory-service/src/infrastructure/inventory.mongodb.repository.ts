import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InventoryRepository } from 'src/domain/Repositories/Inventory.repository';
import { Inventory, InventoryItem } from 'src/domain/Entities/Inventory.entity';
import { InventoryDocument } from './inventory.schema';

@Injectable()
export class InventoryMongoRepository implements InventoryRepository {
  constructor(
    @InjectModel(InventoryDocument.name)
    private readonly inventoryModel: Model<InventoryDocument>,
  ) {}

  async save(inventory: Inventory): Promise<Inventory> {
    const updated = await this.inventoryModel
      .findOneAndUpdate(
        {},
        { items: inventory.items },
        { new: true, upsert: true },
      )
      .exec();

    return this.toEntity(updated);
  }

  async findById(id: string): Promise<Inventory | null> {
    const doc = await this.inventoryModel.findById(id).exec();
    return doc ? this.toEntity(doc) : null;
  }

  async findAll(): Promise<InventoryItem[]> {
    const doc = await this.inventoryModel.findOne().exec();
    if (!doc) return [];
    return doc.items.map(
      (i) =>
        ({
          name: i.name,
          quantity: i.quantity,
        }) as InventoryItem,
    );
  }

  async decrementItem(itemName: string, amount: number): Promise<Inventory> {
    const inventoryDoc = await this.inventoryModel.findOne().exec();
    if (!inventoryDoc) throw new Error('Inventory not found');

    const inventory = this.toEntity(inventoryDoc);
    inventory.decrementItem(itemName, amount);

    return this.save(inventory);
  }

  private toEntity(doc: InventoryDocument): Inventory {
    const inventory = new Inventory();
    inventory.id = doc._id.toString();
    inventory.items = doc.items.map(
      (i) =>
        ({
          name: i.name,
          quantity: i.quantity,
        }) as InventoryItem,
    );
    return inventory;
  }
}
