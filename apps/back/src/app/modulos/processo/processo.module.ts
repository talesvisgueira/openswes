import { Module } from '@nestjs/common';
import { ProcessoController } from './processo.controller';
import { ProcessoService } from './processo.service';
import { Processo } from './entities/processo.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../../auth.module';
import { AuthService } from '../..//auth.service';
import { JwtService } from '@nestjs/jwt';


@Module({
  // imports: [
  //   AuthModule,
  //   TypeOrmModule.forFeature([Processo])
  // ],
  imports:[TypeOrmModule.forFeature([Processo]),AuthModule],
  controllers: [ProcessoController],
  providers: [
    JwtService,
    AuthService,
    ProcessoService,
  ]
})
export class ProcessoModule {}
