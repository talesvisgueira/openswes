import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('perfil')
export class Perfil {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ name: 'sigla', length: 30, nullable: false })
    sigla: string;
  
    @Column({ name: 'nome', length: 100, nullable: false })
    nome: string;
  
    @Column({ name: 'ativo', nullable: false })
    ativo: boolean;
}
