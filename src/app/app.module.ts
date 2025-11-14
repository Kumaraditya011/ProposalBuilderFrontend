import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@NgModule({
  imports: [BrowserModule, 
    AppRoutingModule, 
    AppComponent,
    DragDropModule,
    HttpClientModule,
    FormsModule,
  ],  // Import AppComponent here instead of declaring
  providers: [],
  bootstrap: [AppComponent], // You can bootstrap a standalone component directly
})
export class AppModule {}
