import { CommonModule } from '@angular/common';
import { AfterViewInit, Component,ElementRef,Input, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './text-section.component.html',
  styleUrl: './text-section.component.css'

})
export class TextSectionComponent  implements OnInit{
  @Input() readOnly = false;
  html: string = '';
 
  @Input() data: {
    text: string;
    alignment: string;
    fontSize: string;
    fontFamily: string;
    lineHeight: string;
  } = {
    text: '',
    alignment: 'left',
    fontSize: '16px',
    fontFamily: 'Arial',
    lineHeight: '1.5',
  };

  fontSizes = [
    { label: 'Small', value: '12px' },
    { label: 'Normal', value: '16px' },
    { label: 'Large', value: '20px' },
    { label: 'Extra Large', value: '24px' },
  ];

  // fontFamilies = [
  //   { label: 'Arial', value: 'Arial' },
  //   { label: 'Times New Roman', value: '"Times New Roman", serif' },
  //   { label: 'Courier New', value: '"Courier New", monospace' },
  //   { label: 'Georgia', value: 'Georgia, serif' },
  //   { label: 'Verdana', value: 'Verdana, sans-serif' },
  // ];

 
   // @Input() data!: {
  //   text: string;
  //   alignment: string;
  //   fontSize: string;
  //   fontFamily:"'Roboto', sans-serif" 
  // };
  // fontSizes = [
  //   { label: 'Extra Small', value: '12px' },
  //   { label: 'Small', value: '14px' },
  //   { label: 'Base', value: '16px' },
  //   { label: 'Large', value: '18px' },
  //   { label: 'XL', value: '20px' },
  //   { label: '2XL', value: '24px' },
  //   { label: '3XL', value: '30px' },
  //   { label: '4XL', value: '36px' },
  //   { label: '5XL', value: '48px' },
  //   { label: '6XL', value: '60px' },
  // ];
  fontFamilies = [
    { label: 'Roboto', value: "'Roboto', sans-serif" },
    { label: 'Lato', value: "'Lato', sans-serif" },
    { label: 'Merriweather', value: "'Merriweather', serif" },
    { label: 'Montserrat', value: "'Montserrat', sans-serif" },
    { label: 'Open Sans', value: "'Open Sans', sans-serif" },
    { label: 'Arial', value: "'Arial', sans-serif" },
    { label: 'Georgia', value: "'Georgia', serif" },
    { label: 'Courier New', value: "'Courier New', monospace" },
    { label: 'Times New Roman', value: "'Times New Roman', serif" },
    { label: 'Verdana', value: "'Verdana', sans-serif" },
  ];

  ngOnInit() {
    if (!this.data.text) this.data.text = '';
    if (!this.data.alignment) this.data.alignment = 'left';
    if (!this.data.fontSize) this.data.fontSize = '16px';
    if (!this.data.fontFamily) this.data.fontFamily = "'Roboto', sans-serif";
    if (!this.data.lineHeight) this.data.lineHeight = '1.5';
  }
  get alignment() {
    return this.data?.alignment || 'left';
  }
}
