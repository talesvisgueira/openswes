import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CandidatoService } from './candidato.service';
import { CreateCandidatoDto } from './dto/create-candidato.dto';
import { UpdateCandidatoDto } from './dto/update-candidato.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Candidatos')
@Controller('candidatos')
export class CandidatosController {
  constructor(private readonly candidatosService: CandidatoService) {}

  @Post()
  create(@Body() createCandidatoDto: CreateCandidatoDto) {
    return this.candidatosService.create(createCandidatoDto);
  }

  @Get()
  findAll() {
    return this.candidatosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.candidatosService.findOne(+id);
  }

  @Get('/processo/:idProcesso')
  findByIdProcesso(@Param('idProcesso') idProcesso: number) {
    return this.candidatosService.findByIdProceso(idProcesso);
  }

  @Get('/processo-completo/:idProcesso')
  findCompletoByIdProcesso(@Param('idProcesso') idProcesso: number) {
    return this.candidatosService.findCompletoByIdProceso(idProcesso);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCandidatoDto: UpdateCandidatoDto) {
    return this.candidatosService.update(+id, updateCandidatoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.candidatosService.remove(+id);
  }
}
