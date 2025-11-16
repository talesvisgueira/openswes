import { Injectable, NotFoundException } from '@nestjs/common';
import { PerfilInicialDto } from './dto/perfilInicial.dto';
import { PerfilDto } from './dto/perfil.dto';
import { Perfil } from './entities/perfil.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PerfilService {

  constructor( @InjectRepository(Perfil)
                private readonly repository: Repository<Perfil>
            ) {}

  async create(dto: PerfilInicialDto) {
    const entity = this.repository.create(dto);

    entity.ativo = true;
    return await this.repository.save(entity);
  }

  async findAll() {
    return this.repository.find();
  }

  async findOne(id: number) {
      const entity = await this.repository.findOne({ where: { id: id } });
          if (!entity) throw new NotFoundException(`Registro com ID "${id}" não foi encontrado`);
          return (entity);
  }

  async update(id: number, dto: PerfilDto) {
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
