import { Controller, Get, Patch, Body, Inject } from '@nestjs/common';
import type { InventoryRepository } from 'src/domain/Repositories/Inventory.repository';
import { DecrementItemInventoryUseCase } from 'src/application/UseCases/decrement-item.usecase';
import { SumItemInventoryUseCase } from 'src/application/UseCases/sum-item.usecase';
import { FindAllUseCase } from 'src/application/UseCases/find-all.usecase';
import { InventoryDto } from '../dtos/inventory.dto';

@Controller('inventory-service')
export class InventoryController {
  private readonly decrementUseCase: DecrementItemInventoryUseCase;
  private readonly sumUseCase: SumItemInventoryUseCase;
  private readonly findAllUseCase: FindAllUseCase;

  constructor(
    @Inject('InventoryRepository')
    private readonly inventoryRepo: InventoryRepository,
  ) {
    this.decrementUseCase = new DecrementItemInventoryUseCase(
      this.inventoryRepo,
    );
    this.sumUseCase = new SumItemInventoryUseCase(this.inventoryRepo);
    this.findAllUseCase = new FindAllUseCase(this.inventoryRepo);
  }

  @Get()
  async list() {
    return this.findAllUseCase.execute();
  }

  @Patch('decrement')
  async decrement(@Body() dto: InventoryDto) {
    return this.decrementUseCase.execute(dto.itemName, dto.amount);
  }

  @Patch('sum')
  async sum(@Body() dto: InventoryDto) {
    return this.sumUseCase.execute(dto.itemName, dto.amount);
  }
}
