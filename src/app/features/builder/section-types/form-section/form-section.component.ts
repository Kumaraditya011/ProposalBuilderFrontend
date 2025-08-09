import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-section.component.html',
  styleUrl: './form-section.component.css'
})
export class FormSectionComponent  implements OnInit{
  @Input() data!: {
    fields: Array<{ label: string; type: string; value: string }>;
  };
  @Input() readOnly = false;
  fieldTypes = ['text', 'number', 'email', 'textarea', 'date', 'checkbox'];
  layoutMode: 'grid' | 'stacked' = 'grid';
  ngOnInit() {
    // Initialize data.fields if not present
    if (!this.data.fields) {
      this.data.fields = [];
    }
  }
  addField() {
    this.data.fields.push({ label: 'New Field', type: 'text', value: '' });
  }

  removeField(index: number) {
    this.data.fields.splice(index, 1);
  }

  
}
