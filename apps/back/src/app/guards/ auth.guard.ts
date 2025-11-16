import { CanActivate, ExecutionContext, ForbiddenException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { AuthService } from "../auth.service";

@Injectable()
export class AuthUserGuard implements CanActivate {

    private authService: AuthService = new AuthService( new (require('@nestjs/jwt')).JwtService() );

    async canActivate(context: ExecutionContext): Promise<boolean>  {
        const { authorization } = context.switchToHttp().getRequest().headers;
        const hostIp = context.switchToHttp().getRequest().ip;
        console.log("Host IP:", hostIp);
        if (authorization == undefined) return false;
        if ( await this.validToken(authorization,hostIp)) {
            console.log("TOKEN VERIFICADO.....(OK)");
            return true;
        } else {
            console.log("TOKEN NÃO VERIFICADO....(FALHA)");
            return false;
        }
    }

   private async validToken( authorization : string, hostIp:string ) : Promise<boolean> {
    const result = await this.authService.check(authorization,hostIp) ;
    if (!result) return false;
    else return true;
   }

}