import { Entity, PrimaryGeneratedColumn, Unique, Column, ManyToOne } from 'typeorm';
import { Empresa } from '../../empresa/empresa.entity';

@Entity('processo')
export class Processo {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'idEmpresa', length: 15, nullable: true })
  @ManyToOne(() => Empresa, (empresa) => empresa.id)
  idEmpresa: string;

  // @Unique(['numero'])
  @Column({ name: 'numero', length: 10, nullable: false })
  numero: string;

  @Column({ name: 'data', nullable: true })
  data: Date;

  @Column({ name: 'name', length: 70, nullable: false })
  nome: string;

  @Column({ name: 'descricao', length: 180, nullable: true })
  descricao: string;

  @Column({ name: 'ativo', nullable: true })
  ativo: boolean;


}