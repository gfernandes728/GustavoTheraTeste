import { 
  Min,
  IsNumber, 
  IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Nome'
  })
  @IsString()
  nome!: string;

  @ApiProperty({
    description: 'Categoria'
  })
  @IsString()
  categoria!: string;

  @ApiProperty({
    description: 'Descrição'
  })
  @IsString()
  descricao!: string;

  @ApiProperty({
    description: 'Preço',
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  preco!: number;

  @ApiProperty({
    description: 'Quantidade no estoque',
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  quantidade_estoque!: number;
}
