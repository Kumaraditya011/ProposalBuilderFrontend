import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app-routing.module';  // <-- use this path
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), 
  ]
};
