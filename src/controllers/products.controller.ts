import { 
  Get, 
  Put, 
  Post, 
  Body, 
  Param, 
  Delete,
  UseGuards,
  Controller 
} from '@nestjs/common';
import {
  ApiOperation,
  ApiBearerAuth
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../common/auth/jwt-auth.guard';
import { ProductsService } from '../services/products.service';
import { CreateProductDto } from '../dtos/create-product.dto';
import { UpdateProductDto } from '../dtos/update-product.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo produto' })
  create(@Body() dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos' })
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  @ApiOperation({ summary: 'Editar um produtos especifico' })
  update(@Param('id') id: number, @Body() dto: UpdateProductDto) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Excluir um produtos especifico' })
  remove(@Param('id') id: number) {
    return this.service.remove(Number(id));
  }
}
