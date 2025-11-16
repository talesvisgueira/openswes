import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
    constructor(private configService: ConfigService) {}

    createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
        type: 'sqlite',
    //   host: this.configService.get('TYPEORM_CONNECTION'),
        database:  './data/local.db',
        // database:  '/home/tales/workspace/swes/data/local.db',
    //   username: this.configService.get('DATABASE_USERNAME'),
    //   password: this.configService.get('DATABASE_PASSWORD'),
        // entities: [__dirname + '../**/*.entity{.ts,.js}'],
        entities: [__dirname + '/../**/*.entity.{js,ts}'],
        autoLoadEntities: true,
        synchronize: true,
        };
    }
}