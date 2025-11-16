import { ProcessoDto } from './dto/processo.dto';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from '@nestjs/typeorm';
import { Processo } from './entities/processo.entity';
import { ProcessoInicialDto } from './dto/processoInicial.dto';
import { Empresa } from '../empresa/empresa.entity';
import { EmpresaService } from '../empresa/empresa.service';


@Injectable()
export class ProcessoService {
    empresaService : any = Inject(EmpresaService);

    constructor(
        @InjectRepository(Processo)
        private readonly repository: Repository<Processo>
    ) {}

    async findAll(): Promise<Processo[]> {
        return this.repository.find();
    }


    async findOne(id: number): Promise<Processo> {
        const entity = await this.repository.findOne({ where: { id: id } });
        if (!entity) throw new NotFoundException(`Processo com ID '${id}' não existe no cadastro.`);
        return (entity);
    }

    async findByIdEmpresa(idEmpresa: string): Promise<Processo[]> {
        const entities = await this.repository.find({ where: { idEmpresa: idEmpresa } });
        return (entities);
    }

    async create(dto: ProcessoInicialDto): Promise<Processo> {
        let value = this.empresaService.verificaEmpresaExiste(dto.idEmpresa);

        if (value)
            throw new NotFoundException(`Empresa com CNPJ '"${dto.idEmpresa}"' não foi cadastrada ainda`);
        const entity = this.repository.create(dto);
        entity.data = new Date();
        entity.ativo = true;
        return await this.repository.save(entity);
    }


    async update(id: number, dto: ProcessoDto): Promise<Processo> {
        const entity = await this.findOne(id);
        Object.assign(entity, dto);
        return await this.repository.save(entity);
    }

    async delete(id: number) {
        const result = await this.repository.delete(id);
        if (result.affected === 0)  throw new NotFoundException(`A menu "${id}" was not found`);
        return { message: 'Menu successfully deleted' };
    }


}
