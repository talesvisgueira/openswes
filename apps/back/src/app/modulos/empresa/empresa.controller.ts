
import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { EmpresaService } from './empresa.service';
import { ApiTags } from '@nestjs/swagger';
import { EmpresaDto } from './dto/empresa.dto';
import { NotFoundError } from 'rxjs';

@Controller('empresas')
@ApiTags('Empresas')
export class EmpresaController {
    constructor(private readonly service: EmpresaService) {}

    @Get()
    async findAll() {
      return this.service.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id : string) {
      return this.service.findOne(id);;
    }

    @Post()
    async create(@Body() dto: EmpresaDto) {
      return this.service.create(dto);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: EmpresaDto) {
      return this.service.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
      return this.service.delete(id);
    }
}