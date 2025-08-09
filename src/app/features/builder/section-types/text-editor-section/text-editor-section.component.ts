import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QuillEditorComponent, QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-text-editor-section',
  standalone: true,
  imports: [CommonModule, FormsModule, QuillModule, ReactiveFormsModule],
  templateUrl: './text-editor-section.component.html',
  styleUrl: './text-editor-section.component.css'
})
export class TextEditorSectionComponent implements AfterViewInit {
  @ViewChild('editor') quillEditorComponent!: QuillEditorComponent;
  @Input() readOnly = false;
   content = '';

  @Input() data: {
    text: string;
    alignment: string;
    fontSize: string;
    fontFamily: string;
    lineHeight: string,
  }={
    text: '',
    alignment: 'left',
    fontSize: '16px',
    fontFamily:  "'Roboto', sans-serif",
    lineHeight: '1.5',
  };

  html: string = '';
  modules = {
    'toolbar': [
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'header': 1 }, { 'header': 2 }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'align': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      [{ 'indent': '-1'}, { 'indent': '+1' }], 
    ],
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const editorElem = this.quillEditorComponent?.quillEditor;
      editorElem?.focus();
    }, 200);
  }

  onEditorContentChanged(event: any) {
    // console.log('HTML:', event.html);
    // console.log('Plain Text:', event.text);
    // console.log('Delta:', event.delta);
  }

  onSelectionChanged = (event: any) => {
    if (event.oldRange == null) {
      this.onFocus();
    }
    if (event.range == null) {
      this.onBlur();
    }
  };

  onContentChanged = (event: any) => {
    console.log('HTML:', event.html);
    this.data.text = event.html
    console.log('Plain Text:', event.text);
    console.log('Delta:', event.delta);
  };

  onFocus = () => {
    console.log("On Focus");
  };

  onBlur = () => {
    console.log("Blurred");
  };
}
