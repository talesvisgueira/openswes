import { ApiProperty, PartialType } from '@nestjs/swagger';
import { UnidadeInicialDto } from './unidade.inicial.dto';
import { Column } from 'typeorm';

export class UnidadeDto extends PartialType(UnidadeInicialDto) {
    @ApiProperty()
    @Column( {name: 'vagas' })
    readonly vagas: number;
    
    @ApiProperty()
    @Column( {name: 'contratados' })
    readonly contratados: number;
}
