import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { HttpErrorInterceptor } from './interceptors/http-error.interceptor';

registerLocaleData(localePt, 'pt-BR');

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
              provideZoneChangeDetection({ eventCoalescing: true }),
              provideHttpClient(withInterceptorsFromDi()),
              {
                  provide:HTTP_INTERCEPTORS,
                  useClass: HttpErrorInterceptor,
                  multi:true
              } ]
};
