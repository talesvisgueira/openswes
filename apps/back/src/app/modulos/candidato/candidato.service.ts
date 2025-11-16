import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCandidatoDto } from './dto/create-candidato.dto';
import { UpdateCandidatoDto } from './dto/update-candidato.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Candidato } from './entities/candidato.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CandidatoService {

  constructor( @InjectRepository(Candidato)
                  private readonly repository: Repository<Candidato>
             ) {}

  async create(dto: CreateCandidatoDto) {
    const entity = this.repository.create(dto);
    return await this.repository.save(entity);
  }

  findAll() {
    return this.repository.find();
  }

  async findOne(id: number) {
    const entity = await this.repository.findOne({ where: { id: id } });        
    if (!entity) throw new NotFoundException(`Registro com ID "${id}" não foi encontrado`);     
    return (entity);
  }

  async findByIdProceso(idProcesso: number) {
    const entities = await this.repository.find({ where: { idProcesso: idProcesso } });        
    if (!entities) throw new NotFoundException(`Registro com ID "${idProcesso}" não foi encontrado`);     
    return (entities);
  }

  async findCompletoByIdProceso(idProcesso: number) {
    const entities = await this.repository.find({ where: { idProcesso: idProcesso } });        
    if (!entities) throw new NotFoundException(`Registro com ID "${idProcesso}" não foi encontrado`);     
    return (entities);
  }

  async update(id: number, dto: UpdateCandidatoDto) {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return await this.repository.save(entity);
  }

  async remove(id: number) {
    const result = await this.repository.delete(id);
        if (result.affected === 0)  throw new NotFoundException(`Registro com ID "${id}" não foi encontrado`);
        return { message: 'Registro deletado com suceso' };
  }
}
