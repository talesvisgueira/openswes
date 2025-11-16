import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';

@Entity('empresa')
export class Empresa {

  @Column({ name: 'id', length: 15, nullable: false })
  @PrimaryColumn()
  id: string;

  @Column({ name: 'nome', nullable: false })
  nome: string;

  @Column({ name: 'representante', length: 100, nullable: false })
  representante: string;

  @Column({ name: 'emai', length: 100, nullable: false })
  email: string;

  @Column({ name: 'telefone', length: 14, nullable: false })
  telefone: string;

  @Column({ name: 'logradouro', length: 100, nullable: false })
  logradouro: string;

  @Column({ name: 'complemento', length: 60, nullable: false })
  complemento: string;

  @Column({ name: 'bairro', length: 80, nullable: false })
  bairro: string;

  @Column({ name: 'localidade', length: 100, nullable: false })
  localidade: string;

  @Column({ name: 'uf', length: 2, nullable: false })
  uf: string;

  @Column({ name: 'cep', length: 8, nullable: false })
  cep: string;

 
  
}