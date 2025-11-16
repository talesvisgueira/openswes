import { Entity, PrimaryGeneratedColumn, Column } from '@nestjs/typeorm';

@Entity('cargo')
export class Cargo {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'sigla', length: 25, nullable: false })
  sigla: string;

  @Column({ name: 'nome', length: 100, nullable: false })
  nome: string;

  @Column({ name: 'ativo', nullable: false })
  ativo: boolean;

 

}