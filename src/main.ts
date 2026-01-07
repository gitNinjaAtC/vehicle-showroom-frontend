/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { appConfig } from './app/app.config';
import { App } from './app/app';
import { JwtInterceptor } from './app/shared/interceptors/jwt.interceptor';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),

    // Proper interceptor registration
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true,
    },

    // Enable DI-based interceptors
    provideHttpClient(withInterceptorsFromDi()),
  ],
}).catch((err) => console.error(err));
