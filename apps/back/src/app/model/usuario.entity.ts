import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('usuario')
export class Usuario {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'login', length: 40, nullable: false })
  login: string;

  @Column({ name: 'nome', length: 100, nullable: false })
  nome: string;

  @Column({ name: 'ativo', nullable: false })
  ativo: boolean;


}