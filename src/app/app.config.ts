import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  importProvidersFrom
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { InMemoryWebApiModule } from 'angular-in-memory-web-api';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { loaderInterceptor } from './core/interceptors/loader-interceptor';
import { errorInterceptor } from './core/interceptors/error-interceptor';
import { MockBackend } from './core/mock/mock-backend';

export const appConfig: ApplicationConfig = {
  providers: [
    /* Angular core */
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),

    /* Router */
    provideRouter(routes),

    /* SSR hydration */
    provideClientHydration(withEventReplay()),

    /* HttpClient + interceptors */
    provideHttpClient(
      withInterceptors([
        authInterceptor,
        loaderInterceptor,
        errorInterceptor
      ])
    ),

    /* Mock backend (NgModule bridged into standalone) */
    importProvidersFrom(
      InMemoryWebApiModule.forRoot(MockBackend, {
        apiBase: '/api/',
        delay: 500,
        passThruUnknownUrl: true
      })
    )
  ]
};
