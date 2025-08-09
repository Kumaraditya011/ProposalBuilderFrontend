import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer-section',
  standalone: true,
  imports: [CommonModule,FormsModule,],
  templateUrl: './footer-section.component.html',
  styleUrl: './footer-section.component.css'
})
export class FooterSectionComponent implements OnInit{
  // @Input() data!: {
  //   companyName: string;
  //   links: string[];
  //   contact: string;
  //   copyright: string;
  //   alignment?: 'left' | 'center' | 'right';
  //   fontFamily?: string;
  //   fontSize?: 'small' | 'medium' | 'large' | 'xlarge';
  // };
  @Input() readOnly = false;
  // fontSizeMap: Record<string, string> = {
  //   small: '0.875rem',
  //   medium: '1rem',
  //   large: '1.25rem',
  //   xlarge: '1.5rem',
  // };
  @Input() data: {
    companyName: string;
    links: string[];
    contact: string;
    copyright: string;
    alignment: 'left' | 'center' | 'right';
    fontFamily: string;
    fontSize: 'small' | 'medium' | 'large';
  } = {
    companyName: '',
    links: [],
    contact: '',
    copyright: '',
    alignment: 'center',
    fontFamily: 'Arial, sans-serif',
    fontSize: 'medium'
  };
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
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' }
  ];
  fontSizeMap: { [key: string]: string } = {
    small: '12px',
    medium: '16px',
    large: '20px'
  };
  ngOnInit() {
    if (!this.data) {
      this.data = {
        companyName: '',
        links: [],
        contact: '',
        copyright: '',
        alignment: 'center',
        fontFamily: "'Arial', sans-serif",
        fontSize: 'medium',
      };
    }

    if (!this.data.links) {
      this.data.links = [];
    }
  }

  addLink() {
    this.data.links.push('');
  }

  removeLink(index: number) {
    this.data.links.splice(index, 1);
  }
}
