import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { SearchSchema, type SearchDto } from '../common/schemas.js';
import { EquipmentsService } from './equipments.service.js';
import {
  CreateEquipmentSchema, UpdateEquipmentSchema, QueryEquipmentsSchema,
  type CreateEquipmentDto, type UpdateEquipmentDto, type QueryEquipmentsDto,
} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryEquipmentsSchema)) q: QueryEquipmentsDto) {
    return this.service.findAll(q.type, q.status, q.page, q.limit);
  }

  @Get('search') 
  search(@Query(new ZodValidationPipe(SearchSchema)) q: SearchDto) {
    return { data: this.service.search(q.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }
}
