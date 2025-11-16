import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UnidadeService } from './unidade.service';
import { UnidadeInicialDto } from './dto/unidade.inicial.dto';
import { UnidadeDto } from './dto/unidade.dto';
import { ApiTags } from '@nestjs/swagger';
import { RolesGuard } from '../../guards/role.guard';
import { AuthUserGuard } from '../../guards/ auth.guard';
 

@Controller('unidades')
@ApiTags('Unidades')
// @UseGuards(AuthUserGuard )
export class UnidadeController {
  constructor(private readonly unidadeService: UnidadeService) {}

  @Post()
  create(@Body() dto: UnidadeInicialDto) {
    return this.unidadeService.create(dto);
  }

  @Get()
  findAll() {
    // console.log('Buscando todas as unidades');
    return this.unidadeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.unidadeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UnidadeDto) {
    return this.unidadeService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.unidadeService.remove(+id);
  }
}
