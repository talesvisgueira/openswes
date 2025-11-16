import { Controller, Get, Post, Body,UnauthorizedException, Req, Ip } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';


@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @Post('login')
  async login(@Ip() ip: string, @Body() dto: LoginDto) {
    console.log('Iniciando autenticacao:', dto.username);
    if (dto.username === 'tales' && dto.password === 'taver5cea8!') {
      const id = 1;
      const nome = "TALES A B VISGUEIRA";
      const perfil = "ADMIN";
      const token = await this.authService.create(id, dto.username,nome,perfil, ip);
      return { user: dto.username, name: nome, perfil:perfil, token: token };
    }

    throw new UnauthorizedException();
  }
}
