import { ApiProperty } from '@nestjs/swagger';

export class InventoryDto {
  @ApiProperty({ description: 'Nome do item' })
  itemName: string;

  @ApiProperty({ description: 'Quantidade a adicionar ou remover' })
  amount: number;
}
