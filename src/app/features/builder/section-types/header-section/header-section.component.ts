import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './header-section.component.html',
  styleUrl: './header-section.component.css',
  encapsulation: ViewEncapsulation.None

})
export class HeaderSectionComponent implements OnInit, OnChanges {
  @Input() data!: HeaderData;
  @Input() readOnly = false;
  @Output() dataChange = new EventEmitter<any>();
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
  fontSizes = [
    { label: '6xl (very large)', value: 'text-6xl' },
    { label: '5xl', value: 'text-5xl' },
    { label: '4xl', value: 'text-4xl' },
    { label: '3xl', value: 'text-3xl' },
    { label: '2xl', value: 'text-2xl' },
    { label: 'xl', value: 'text-xl' },
    { label: 'lg', value: 'text-lg' },
    { label: 'base', value: 'text-base' },
    { label: 'sm', value: 'text-sm' },
    { label: 'xs', value: 'text-xs' },
  ];
  fontSizeMap: Record<string, string> = {
    'text-6xl': '3.75rem',
    'text-5xl': '3rem',
    'text-4xl': '2.25rem',
    'text-3xl': '1.875rem',
    'text-2xl': '1.5rem',
    'text-xl': '1.25rem',
    'text-lg': '1.125rem',
    'text-base': '1rem',
    'text-sm': '0.875rem',
    'text-xs': '0.75rem',
  };
  ngOnInit() {
    if (!this.data.title) this.data.title = '';
    if (!this.data.subtitle) this.data.subtitle = '';
    if (!this.data.alignment) this.data.alignment = 'center';
    if (!this.data.fontFamily) this.data.fontFamily = "'Roboto', sans-serif";
    if (!this.data.fontSize) this.data.fontSize = 'text-2xl';

    if (!this.data.subalignment) this.data.subalignment = 'center';
    if (!this.data.subfontFamily) this.data.subfontFamily = "'Roboto', sans-serif";
    if (!this.data.subfontSize) this.data.subfontSize = 'text-2xl';
  }
  get alignmentClass() {
    return {
      'text-left': this.data.alignment === 'left',
      'text-center': this.data.alignment === 'center',
      'text-right': this.data.alignment === 'right',
    };
  }
  get subalignmentClass() {
    return {
      'text-left': this.data.subalignment === 'left',
      'text-center': this.data.subalignment === 'center',
      'text-right': this.data.subalignment === 'right',
    };
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']) {
      const current = changes['data'].currentValue;
      if (!current.title) current.title = '';
      if (!current.subtitle) current.subtitle = '';
      if (!current.alignment) current.alignment = 'center';
      if (!current.fontFamily) current.fontFamily = "'Roboto', sans-serif";
      if (!current.fontSize) current.fontSize = 'text-2xl';

      if (!current.subalignment) current.alignment = 'center';
      if (!current.subfontFamily) current.fontFamily = "'Roboto', sans-serif";
      if (!current.subfontSize) current.fontSize = 'text-2xl';
    }
  }
  emitChange() {
    this.dataChange.emit(this.data);
  }
  
}
interface HeaderData {
  title: string;
  subtitle: string;
  alignment: string;
  fontFamily: string;
  fontSize: string;
  subalignment: string;
  subfontFamily: string;
  subfontSize: string;
}