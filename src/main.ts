// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { storeConfig } from './app/store.config';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideQuillConfig } from 'ngx-quill/config';
bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers,
    storeConfig,
    importProvidersFrom(HttpClientModule),
  ]
}).catch(err => console.error(err));
