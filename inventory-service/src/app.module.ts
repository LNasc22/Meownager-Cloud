import { Module, OnModuleInit, Inject } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InventoryController } from 'src/adapters/Controllers/inventory.controller';
import { InventoryMongoRepository } from './infrastructure/inventory.mongodb.repository';
import {
  InventoryDocument,
  InventorySchema,
} from './infrastructure/inventory.schema';
import type { InventoryRepository } from 'src/domain/Repositories/Inventory.repository';
import { Inventory, InventoryItem } from 'src/domain/Entities/Inventory.entity';
import { HealthController } from './adapters/Controllers/health.controller';
import { ConsulService } from './consul.service';

@Module({
  imports: [
    MongooseModule.forRoot(`mongodb://${process.env.MONGO_HOST || 'localhost'}:27017/inventorydb`),
    MongooseModule.forFeature([
      { name: InventoryDocument.name, schema: InventorySchema },
    ]),
  ],
  controllers: [InventoryController, HealthController],
  providers: [
    {
      provide: 'InventoryRepository',
      useClass: InventoryMongoRepository,
    },
    ConsulService,
  ],
  exports: ['InventoryRepository'],
})
export class AppModule implements OnModuleInit {
  constructor(
    @Inject('InventoryRepository')
    private readonly inventoryRepo: InventoryRepository,
  ) {}

  async onModuleInit() {
    try {
      console.log('Verificando inventário inicial...');
      const all = await this.inventoryRepo.findAll();
      console.log('Inventário atual:', all);

      if (!all.length) {
        const inventory = new Inventory();
        inventory.items = [
          { name: 'ração', quantity: 30 } as InventoryItem,
          { name: 'brinquedo', quantity: 5 } as InventoryItem,
          { name: 'dinheiro', quantity: 1200 } as InventoryItem,
        ];
        const saved = await this.inventoryRepo.save(inventory);
        console.log('✅ Inventário inicial criado com itens:', saved);
      }
    } catch (err) {
      console.error('Erro ao criar inventário inicial:', err);
    }
  }
}
