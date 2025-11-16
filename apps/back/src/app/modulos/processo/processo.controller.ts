// import { Controller } from '@nestjs/common';
import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put,UseGuards } from '@nestjs/common';
import { ProcessoDto } from './dto/processo.dto';
import { ProcessoService } from './processo.service';
import { ApiTags, ApiCreatedResponse, ApiConsumes, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { ProcessoInicialDto } from './dto/processoInicial.dto';
import { AuthGuard } from './auth.guard';


@Controller('processos')
@ApiTags('Processos de contratações')
export class ProcessoController {
  constructor(private readonly service: ProcessoService
  ) {}

  @Get()
  // 
  // @ApiResponse({ status: 201, description: 'The record has been successfully created.'})
  // @ApiResponse({ status: 403, description: 'Forbidden.'})
 
  async findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation( {description:"Retorna todos os processos existentes"})
  @ApiResponse({ status: 200, description: 'The record has been successfully locate.'})
  @ApiResponse({ status: 403, description: 'Forbidden.'})
  @ApiResponse({ status: 404, description: 'Not found.'})
  async findOne(@Param('id') id : number) {
    //  let entity = this.service.findOne(id);
     return this.service.findOne(id);
  }


  @UseGuards(AuthGuard)
  @Get(':idEmpresa/lista')
  async findByIdEmpresa(@Param('idEmpresa') idEmpresa : string) {
    //  let entity = this.service.findOne(id);
     return this.service.findByIdEmpresa(idEmpresa);
  }

  @Post()
  @ApiCreatedResponse({ description: 'The record has been successfully created.'})
  async create(@Body() dto: ProcessoInicialDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() processoDto: ProcessoDto) {
    return this.service.update(id, processoDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}

