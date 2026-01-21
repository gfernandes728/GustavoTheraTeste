import { 
  Min,
  IsArray, 
  IsNumber, 
  ValidateNested 
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class CreateOrderItemDto {
  @ApiProperty({
    description: 'Identificador do produto'
  })
  @Type(() => Number)
  @IsNumber()
  productId!: number;

  @ApiProperty({
    description: 'Quantidade',
    minimum: 1
  })
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  quantidade!: number;
}

export class CreateOrderDto {
  @ApiProperty({
    description: 'Items do pedido',
    type: [CreateOrderItemDto]
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  produtos!: CreateOrderItemDto[];
}
