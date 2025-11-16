import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service';
import { ProcessoModule } from './modulos/processo/processo.module';
import { EmpresaModule } from './modulos/empresa/empresa.module';
import { Empresa } from './modulos/empresa/empresa.entity';
import { PerfilModule } from './modulos/perfil/perfil.module';
import { Perfil } from './modulos/perfil/entities/perfil.entity';
import { UnidadeModule } from './modulos/unidade/unidade.module';
import { CandidatosModule } from './modulos/candidato/candidato.module';
import { PessoaModule } from './modulos/pessoa/pessoa.module';
import { CargoModule } from './modulos/cargo/cargo.module';
import { ContratadoModule } from './modulos/contratado/contratado.module';
import { TypeOrmConfigService } from './servirces/TypeOrmConfigService';


@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useClass: TypeOrmConfigService,
    }),
    PerfilModule,
    // ConfigModule,
    JwtModule,
    // ProcessoModule,
    EmpresaModule,
    PerfilModule,
    UnidadeModule,
    CandidatosModule,
    PessoaModule,
    CargoModule,
    ContratadoModule,

  ],
  controllers: [AppController],
  providers: [AppService,AuthService],
})
export class AppModule {}
