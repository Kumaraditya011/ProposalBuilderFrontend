import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { HttpClientModule } from '@angular/common/http';
import { QuillModule } from 'ngx-quill';
import { FormsModule } from '@angular/forms';
import { EditorModule } from '@tinymce/tinymce-angular';
import Counter from './counter'
@NgModule({
  imports: [BrowserModule, 
    AppRoutingModule, 
    AppComponent,
    DragDropModule,
    HttpClientModule,
    FormsModule,
    QuillModule.forRoot({
      customModules: [{
        implementation: Counter,
        path: 'modules/counter'
      }],
      customOptions: [{
        import: 'formats/font',
        whitelist: ['mirza', 'roboto', 'aref', 'serif', 'sansserif', 'monospace']
      }]
    }),
    EditorModule
  ],  // Import AppComponent here instead of declaring
  providers: [],
  bootstrap: [AppComponent], // You can bootstrap a standalone component directly
})
export class AppModule {}
