import { Injectable, NotFoundException } from '@nestjs/common';
import { UnidadeInicialDto } from './dto/unidade.inicial.dto';
import { UnidadeDto } from './dto/unidade.dto';
import { InjectRepository } from '@nestjs/typeorm';
 
import { Repository } from 'typeorm';
import { Unidade } from './entities/unidade.entity';

@Injectable()
export class UnidadeService {

  constructor( @InjectRepository(Unidade)
                private readonly repository: Repository<Unidade>
  ) {}

  async create(dto: UnidadeInicialDto) {
    const entity = this.repository.create(dto);
  
    return await this.repository.save(entity);
  }

  async findAll(): Promise<Unidade[]> {
    return this.repository.find();
  }

  async findOne(id: number) {
    const entity = await this.repository.findOne({ where: { id: id } });
    if (!entity) throw new NotFoundException(`Registro com ID "${id}" não foi encontrado`);
    return (entity);
 }

 async update(id: number, dto: UnidadeDto) {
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
