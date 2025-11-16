import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('pessoa')
export class Pessoa {

 
  @Column({ name: 'id', length: 11, nullable: false })
  @PrimaryColumn()
  id: string;

  @Column({ name: 'nome', nullable: false })
  nome: string;

  @Column({ name: 'email', nullable: false })
  email: string;

}