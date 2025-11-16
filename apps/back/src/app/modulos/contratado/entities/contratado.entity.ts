import { Entity, PrimaryColumn, Column } from '@nestjs/typeorm';

@Entity('contratado')
export class Contratado {

  @Column({ name: 'id', nullable: false })
  @PrimaryColumn()
  id: number;

  @Column({ name: 'idVaga', nullable: false })
  idVaga: number;

  @Column({ name: 'dataPronto', nullable: true })
  dataPronto: Date;

 
}
