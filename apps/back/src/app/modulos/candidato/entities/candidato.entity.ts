import { Pessoa } from '../../pessoa/entities/pessoa.entity';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('candidato')
export class Candidato  {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'idProcesso',   nullable: false })
  idProcesso: number;

  @Column({ name: 'idPessoa', length: 11, nullable: false })
  idPessoa: string;

  @Column({ name: 'idEmpresa', length: 15, nullable: false })
  idEmpresa: string;

  @Column({ name: 'idSituacao', nullable: false })
  idSituacao: number;

  @Column({ name: 'idUt', nullable: false })
  idUt: number;

  @Column({ name: 'idCargo', nullable: false })
  idCargo: number;

}