 

import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('unidade')
export class Unidade {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'idProcesso',   nullable: false })
    idProcesso: number;

    @Column({ name: 'sigla', length: 25, nullable: false })
    sigla: string;

    @Column({ name: 'nome', length: 100, nullable: false })
    nome: string;

    @Column({ name: 'vagas',  nullable: true })
    vagas: number;

    @Column({ name: 'contratados',   nullable: true })
    contratados: number;

    @Column({ name: 'svgLocalidade', length: 100, nullable: false })
    svgLocalidade: string;

     

}
