import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { AuthService } from "../../auth.service";

@Injectable()
export class AuthGuard implements CanActivate {
    // constructor() { }
     constructor(private readonly authService: AuthService) { }

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        console.log("VERIFICANDO GUARD....");
        const { authorization } = context.switchToHttp().getRequest().headers;
        return this.authService.checkToken(authorization ?? "");
        // return true;
    }
}