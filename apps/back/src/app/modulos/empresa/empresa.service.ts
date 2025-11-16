import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empresa } from './empresa.entity';
import { EmpresaDto } from './dto/empresa.dto';
import { Observable } from 'rxjs';

@Injectable()
export class EmpresaService {

    constructor(
        @InjectRepository(Empresa)
        private readonly repository: Repository<Empresa>) { }

    async findAll(): Promise<Empresa[]> {
        console.log("teste");
        return this.repository.find();
    }

    async findOne(id: string): Promise<Empresa> {
        const entity = await this.repository.findOne({ where: { id: id } });
        if (!entity) throw new NotFoundException(`Empresa com ID '${id}' não existe no cadastro.`);
        return (entity);
    }

    async create(dto: EmpresaDto): Promise<Empresa> {
        if (await this.verificaEmpresaExiste(dto.id))
            throw new ConflictException("Empresa com CNPJ '" + dto.id + "' já existe no cadastro.");
        const entity = this.repository.create(dto);
        return await this.repository.save(entity);
    }

    async update(id: string, dto: EmpresaDto): Promise<Empresa> {
        const entity = await this.findOne(id);
        Object.assign(entity, dto);
        return await this.repository.save(entity);
    }

    async delete(id: string) {
        const result = await this.repository.delete(id);
        if (result.affected === 0) throw new NotFoundException(`A menu "${id}" was not found`);
        return { message: 'Menu successfully deleted' };
    }

    public verificaEmpresaExiste(id: string): boolean {
        const emp = new Promise((Empresa) => {
            this.findOne(id);
        });


        return (emp) ? true : false;
        // if (emp)  throw new NotFoundException(`Empresa com cnpj '`+ id + ` ' já existe no cadastro de empresas`);
    }


}
